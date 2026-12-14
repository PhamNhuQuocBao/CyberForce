import { z } from 'zod';
import { prisma } from '../../lib/prisma.js';

export const roomCatalogQuerySchema = z.object({
  search: z.string().trim().max(100).optional(),
  difficulty: z.string().trim().max(20).optional(),
  type: z.enum(['walkthrough', 'challenge']).optional(),
  hasLab: z.enum(['true', 'false']).optional(),
  free: z.enum(['true', 'false']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(48).default(12),
});

export async function listRooms(query: z.infer<typeof roomCatalogQuerySchema>) {
  const now = new Date();
  const rooms = await prisma.room.findMany({
    where: {
      status: 'published',
      publishedAt: { lte: now },
      roomType: query.type ?? { in: ['walkthrough', 'challenge'] },
      ...(query.search && {
        OR: [
          { title: { contains: query.search, mode: 'insensitive' } },
          { description: { contains: query.search, mode: 'insensitive' } },
        ],
      }),
      ...(query.difficulty && { difficulty: { equals: query.difficulty, mode: 'insensitive' } }),
      ...(query.free && { isFree: query.free === 'true' }),
      AND: [
        { OR: [{ moduleId: null }, { module: { status: 'published' } }] },
        {
          OR: [{ pathId: null }, { learningPath: { isPublished: true, status: 'published' } }],
        },
      ],
    },
    orderBy: [{ publishedAt: 'desc' }, { id: 'asc' }],
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      difficulty: true,
      roomType: true,
      estimatedMinutes: true,
      pointsReward: true,
      isFree: true,
      targetTemplateSpec: true,
      learningPath: { select: { slug: true, title: true } },
    },
  });
  const filtered = rooms
    .map(({ targetTemplateSpec, learningPath, ...room }) => ({
      ...room,
      hasLab: Boolean(
        targetTemplateSpec &&
        typeof targetTemplateSpec === 'object' &&
        !Array.isArray(targetTemplateSpec) &&
        Object.keys(targetTemplateSpec).length,
      ),
      path: learningPath,
    }))
    .filter((room) => query.hasLab === undefined || room.hasLab === (query.hasLab === 'true'));
  const total = filtered.length;
  const start = (query.page - 1) * query.pageSize;
  return {
    items: filtered.slice(start, start + query.pageSize),
    page: query.page,
    pageSize: query.pageSize,
    total,
  };
}
