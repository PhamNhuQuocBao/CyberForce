import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { randomBytes } from 'node:crypto';
import { buildApp } from '../../app.js';
import { prisma } from '../../lib/prisma.js';
import { generateTokens } from '../../lib/security.js';

const suffix = `koth-lobby-${Date.now()}`;

describe('KotH lobby player flow', () => {
  const app = buildApp();
  let users: { id: string; token: string }[] = [];
  let roomId = '';
  let instanceId = '';
  let matchId = '';

  beforeAll(async () => {
    await app.ready();
    const created = await Promise.all(
      Array.from({ length: 12 }, (_, i) =>
        prisma.user.create({
          data: {
            email: `${suffix}-${i}@test.invalid`,
            username: `${suffix}-${i}`,
            role: i === 0 ? 'org_admin' : 'student',
          },
        }),
      ),
    );
    users = created.map((user) => ({ id: user.id, token: generateTokens(user).accessToken }));
    const room = await prisma.room.create({
      data: {
        title: suffix,
        slug: suffix,
        roomType: 'koth',
        publishedAt: new Date(),
        targetTemplateSpec: { image: 'cyberforce/test:v1' },
      },
    });
    roomId = room.id;
    const instance = await prisma.labInstance.create({
      data: {
        userId: users[0].id,
        roomId,
        ipAddress: '100.64.0.2',
        dynamicSalt: 'test',
        status: 'running',
        expiresAt: new Date(Date.now() + 3_600_000),
      },
    });
    instanceId = instance.id;
  });

  afterAll(async () => {
    if (matchId) await prisma.kothMatch.delete({ where: { id: matchId } });
    if (instanceId) await prisma.labInstance.delete({ where: { id: instanceId } });
    if (roomId) await prisma.room.delete({ where: { id: roomId } });
    if (users.length)
      await prisma.user.deleteMany({ where: { id: { in: users.map((user) => user.id) } } });
    await app.close();
  });

  it('opens a lobby, starts countdown at four players, and limits access', async () => {
    const body = { roomId, instanceId };
    expect(
      (
        await app.inject({
          method: 'POST',
          url: '/api/v1/koth/lobbies',
          payload: body,
          headers: { authorization: `Bearer ${users[1].token}` },
        })
      ).statusCode,
    ).toBe(403);
    const opened = await app.inject({
      method: 'POST',
      url: '/api/v1/koth/lobbies',
      payload: body,
      headers: { authorization: `Bearer ${users[0].token}` },
    });
    expect(opened.statusCode).toBe(201);
    matchId = opened.json().data.id;
    const list = await app.inject({
      method: 'GET',
      url: '/api/v1/koth/matches',
      headers: { authorization: `Bearer ${users[1].token}` },
    });
    expect(list.json().data.some((match: { id: string }) => match.id === matchId)).toBe(true);
    for (let i = 1; i <= 4; i++) {
      const joined = await app.inject({
        method: 'POST',
        url: `/api/v1/koth/matches/${matchId}/join`,
        headers: { authorization: `Bearer ${users[i].token}` },
      });
      expect(joined.statusCode).toBe(200);
      expect(joined.json().data.participants).toHaveLength(i);
      expect(joined.json().data.status).toBe(i < 4 ? 'waiting' : 'scheduled');
    }
    await prisma.vpnPeer.create({
      data: {
        userId: users[1].id,
        publicKey: randomBytes(32).toString('base64'),
        ipAddress: `100.127.254.${2 + (Date.now() % 200)}`,
      },
    });
    const gatewayFetch = vi.spyOn(globalThis, 'fetch');
    const countdown = await app.inject({
      method: 'GET',
      url: `/api/v1/koth/matches/${matchId}`,
      headers: { authorization: `Bearer ${users[1].token}` },
    });
    expect(countdown.json().data.vpnReady).toBe(false);
    expect(countdown.json().data.targetIp).toBeNull();
    expect(gatewayFetch).not.toHaveBeenCalled();
    gatewayFetch.mockRestore();
    const outsider = await app.inject({
      method: 'GET',
      url: `/api/v1/koth/matches/${matchId}`,
      headers: { authorization: `Bearer ${users[11].token}` },
    });
    expect(outsider.json().data.targetIp).toBeNull();
    expect(
      (
        await app.inject({
          method: 'GET',
          url: `/api/v1/koth/matches/${matchId}/scoreboard`,
          headers: { authorization: `Bearer ${users[11].token}` },
        })
      ).statusCode,
    ).toBe(403);
    for (let i = 5; i <= 10; i++) {
      expect(
        (
          await app.inject({
            method: 'POST',
            url: `/api/v1/koth/matches/${matchId}/join`,
            headers: { authorization: `Bearer ${users[i].token}` },
          })
        ).statusCode,
      ).toBe(200);
    }
    expect(
      (
        await app.inject({
          method: 'POST',
          url: `/api/v1/koth/matches/${matchId}/join`,
          headers: { authorization: `Bearer ${users[11].token}` },
        })
      ).statusCode,
    ).toBe(409);
    await prisma.kothMatch.update({
      where: { id: matchId },
      data: {
        startsAt: new Date(Date.now() - 1_000),
        endsAt: new Date(Date.now() + 44 * 60_000),
      },
    });
    const liveFetch = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 204 }));
    const live = await app.inject({
      method: 'GET',
      url: `/api/v1/koth/matches/${matchId}`,
      headers: { authorization: `Bearer ${users[1].token}` },
    });
    expect(live.json().data.vpnReady).toBe(true);
    expect(live.json().data.targetIp).toBe('100.64.0.2');
    expect(liveFetch).toHaveBeenCalledTimes(2);
    expect(String(liveFetch.mock.calls[1][0])).toContain(
      `/v1/access/${instanceId}/participants/${users[1].id}`,
    );
    liveFetch.mockRestore();
  });
});
