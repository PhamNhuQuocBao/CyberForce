import { randomBytes, randomUUID } from 'node:crypto';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';
import { redis } from '../../lib/redis.js';
import { AuthError } from '../auth/auth.service.js';
import { getRoom } from './rooms.service.js';
import { syncVpnAccess } from '../vpn/vpn.access.js';
import {
  createDynamicFlag,
  requirePlatformMasterKey,
} from '../submissions/flag-validator.service.js';

const activeStatuses = ['provisioning', 'running', 'terminating'] as const;
const localToken = 'cyberforce_local_orchestrator_token_2026';
const releaseLockScript = `if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end`;

export async function withUserLock<T>(userId: string, action: () => Promise<T>) {
  const key = `lab:lock:${userId}`;
  const token = randomUUID();
  const acquired = await redis.set(key, token, 'PX', 30000, 'NX');
  if (acquired !== 'OK')
    throw new AuthError(
      409,
      'Một thao tác với máy lab của bạn đang chạy.',
      'LAB_OPERATION_IN_PROGRESS',
    );
  try {
    return await action();
  } finally {
    try {
      await redis.eval(releaseLockScript, 1, key, token);
    } catch (error) {
      console.error('Lab lock release failed:', error);
    }
  }
}

function orchestratorConfig() {
  if (env.NODE_ENV === 'production' && env.ORCHESTRATOR_TOKEN === localToken)
    throw new AuthError(503, 'Dịch vụ lab chưa được cấu hình.', 'LAB_UNAVAILABLE');
  return env.ORCHESTRATOR_URL.replace(/\/$/, '');
}

export async function orchestratorRequest(
  path: string,
  method: 'GET' | 'POST' | 'DELETE',
  body?: object,
) {
  const url = `${orchestratorConfig()}${path}`;
  try {
    const response = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${env.ORCHESTRATOR_TOKEN}`,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(path === '/v1/exams' ? 65000 : 12000),
    });
    if (!response.ok) throw new Error(`orchestrator returned ${response.status}`);
    return response;
  } catch (error) {
    console.error('Lab orchestrator request failed:', error);
    throw new AuthError(503, 'Máy lab chưa sẵn sàng. Vui lòng thử lại sau.', 'LAB_UNAVAILABLE');
  }
}

async function stopInOrchestrator(id: string) {
  await orchestratorRequest(`/v1/instances/${id}`, 'DELETE');
}

export async function spawnLab(slug: string, userId: string) {
  const room = await getRoom(slug, userId);
  return withUserLock(userId, async () => {
    const existing = await prisma.labInstance.findFirst({
      where: { userId, status: { in: [...activeStatuses] } },
      select: { room: { select: { title: true } } },
    });
    if (existing)
      throw new AuthError(
        409,
        `Bạn đã có máy lab đang chạy trong "${existing.room.title}".`,
        'LAB_ALREADY_ACTIVE',
      );

    const template = await prisma.room.findUniqueOrThrow({
      where: { id: room.id },
      select: { targetTemplateSpec: true },
    });
    const spec = template.targetTemplateSpec;
    const image =
      spec && typeof spec === 'object' && !Array.isArray(spec) && 'image' in spec
        ? spec.image
        : null;
    const specObject = spec && typeof spec === 'object' && !Array.isArray(spec) ? spec : {};
    const cpuMillicores =
      typeof specObject.cpuMillicores === 'number' ? specObject.cpuMillicores : 2000;
    const memoryMb = typeof specObject.memoryMb === 'number' ? specObject.memoryMb : 2048;
    const ports = Array.isArray(specObject.ports)
      ? specObject.ports.filter((port): port is number => typeof port === 'number')
      : typeof specObject.port === 'number'
        ? [specObject.port]
        : [];
    if (
      typeof image !== 'string' ||
      !/^cyberforce\/[a-z0-9][a-z0-9._/-]*:[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(image)
    )
      throw new AuthError(409, 'Phòng này chưa có Docker image hợp lệ.', 'LAB_IMAGE_UNAVAILABLE');

    const hasDynamicQuestion =
      (await prisma.question.count({
        where: { task: { roomId: room.id }, flagType: 'dynamic_hmac' },
      })) > 0;
    const id = randomUUID();
    const dynamicSalt = randomBytes(16).toString('hex');
    let dynamicFlag: string | undefined;
    if (hasDynamicQuestion) {
      try {
        dynamicFlag = createDynamicFlag({
          userId,
          roomId: room.id,
          instanceSalt: dynamicSalt,
          masterKey: requirePlatformMasterKey(env.PLATFORM_MASTER_KEY),
        });
      } catch {
        throw new AuthError(503, 'Cấu hình cờ động chưa sẵn sàng.', 'DYNAMIC_FLAG_UNAVAILABLE');
      }
    }
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    await prisma.labInstance.create({
      data: {
        id,
        userId,
        roomId: room.id,
        ipAddress: '0.0.0.0',
        dynamicSalt,
        expiresAt,
      },
    });
    try {
      const response = await orchestratorRequest('/v1/instances', 'POST', {
        instanceId: id,
        image,
        cpuMillicores,
        memoryMb,
        ports,
        ...(dynamicFlag ? { dynamicFlag } : {}),
      });
      const data = (await response.json()) as {
        instanceId?: string;
        containerId?: string;
        targetIp?: string;
      };
      if (
        data.instanceId !== id ||
        !data.containerId ||
        !/^100\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\.\d{1,3}\.\d{1,3}$/.test(data.targetIp ?? '')
      )
        throw new Error('invalid orchestrator response');
      await prisma.labInstance.update({
        where: { id },
        data: { status: 'running', ipAddress: data.targetIp!, containerId: data.containerId },
      });
      await syncVpnAccess(userId);
      return {
        instanceId: id,
        roomId: room.id,
        targetIp: data.targetIp,
        status: 'running',
        allocatedAt: new Date().toISOString(),
        expiresAt: expiresAt.toISOString(),
        remainingSeconds: 3600,
        extensionCount: 0,
        maxExtensions: 3,
      };
    } catch (error) {
      try {
        await stopInOrchestrator(id);
        await prisma.labInstance.update({ where: { id }, data: { status: 'terminated' } });
      } catch (cleanupError) {
        console.error('Lab cleanup failed:', cleanupError);
        try {
          await prisma.labInstance.update({ where: { id }, data: { status: 'terminating' } });
        } catch (markError) {
          console.error('Lab cleanup retry marker failed:', markError);
        }
      }
      if (error instanceof AuthError) throw error;
      console.error('Lab spawn failed:', error);
      throw new AuthError(503, 'Máy lab chưa sẵn sàng. Vui lòng thử lại sau.', 'LAB_UNAVAILABLE');
    }
  });
}

export async function stopLab(slug: string, userId: string) {
  return withUserLock(userId, async () => {
    const instance = await prisma.labInstance.findFirst({
      where: { userId, room: { slug }, status: { in: [...activeStatuses] } },
      orderBy: { createdAt: 'desc' },
      select: { id: true },
    });
    if (!instance)
      throw new AuthError(404, 'Bạn không có máy lab đang chạy trong phòng này.', 'LAB_NOT_FOUND');
    const activeKoth = await prisma.kothMatch.findFirst({
      where: {
        instanceId: instance.id,
        OR: [
          { status: 'waiting', startsAt: { gt: new Date() } },
          { status: { in: ['scheduled', 'live'] }, endsAt: { gt: new Date() } },
        ],
      },
      select: { id: true },
    });
    if (activeKoth)
      throw new AuthError(409, 'Không thể dừng máy khi phòng KotH còn mở.', 'KOTH_MATCH_ACTIVE');
    await prisma.labInstance.update({
      where: { id: instance.id },
      data: { status: 'terminating' },
    });
    await stopInOrchestrator(instance.id);
    await prisma.labInstance.update({ where: { id: instance.id }, data: { status: 'terminated' } });
    return { instanceId: instance.id, status: 'terminated' };
  });
}

export async function extendLab(slug: string, userId: string) {
  return withUserLock(userId, async () => {
    const updated = await prisma.$queryRaw<
      { id: string; expiresAt: Date; extensionCount: number }[]
    >`
      UPDATE lab_instances AS li
      SET expires_at = li.expires_at + INTERVAL '1 hour',
          extension_count = li.extension_count + 1
      FROM rooms AS r
      WHERE li.room_id = r.id
        AND r.slug = ${slug}
        AND li.user_id = ${userId}::uuid
        AND li.id = (
          SELECT newest.id
          FROM lab_instances AS newest
          JOIN rooms AS room ON room.id = newest.room_id
          WHERE newest.user_id = ${userId}::uuid
            AND room.slug = ${slug}
            AND newest.status IN ('running'::instance_status, 'terminating'::instance_status)
          ORDER BY newest.created_at DESC
          LIMIT 1
        )
        AND li.status = 'running'::instance_status
        AND li.expires_at + INTERVAL '3 minutes' > NOW()
        AND li.extension_count < 3
      RETURNING li.id, li.expires_at AS "expiresAt", li.extension_count AS "extensionCount"
    `;
    const instance = updated[0];
    if (instance) {
      try {
        await syncVpnAccess(userId);
      } catch (error) {
        console.error('VPN extension sync failed:', error);
      }
      return {
        instanceId: instance.id,
        status: 'running',
        expiresAt: instance.expiresAt.toISOString(),
        remainingSeconds: Math.max(
          0,
          Math.ceil((instance.expiresAt.getTime() - Date.now()) / 1000),
        ),
        extensionCount: instance.extensionCount,
        maxExtensions: 3,
      };
    }
    const current = await prisma.labInstance.findFirst({
      where: { userId, room: { slug }, status: { in: [...activeStatuses] } },
      orderBy: { createdAt: 'desc' },
      select: { status: true, expiresAt: true, extensionCount: true },
    });
    if (!current)
      throw new AuthError(404, 'Bạn không có máy lab đang chạy trong phòng này.', 'LAB_NOT_FOUND');
    if (current.extensionCount >= 3)
      throw new AuthError(409, 'Bạn đã dùng hết 3 lần gia hạn.', 'LAB_EXTENSION_LIMIT');
    if (current.status !== 'running' || current.expiresAt.getTime() + 180000 <= Date.now())
      throw new AuthError(409, 'Phiên lab đã hết hạn hoặc đang được dọn dẹp.', 'LAB_LEASE_EXPIRED');
    throw new AuthError(
      409,
      'Không thể gia hạn phiên lab. Vui lòng thử lại.',
      'LAB_EXTENSION_CONFLICT',
    );
  });
}
