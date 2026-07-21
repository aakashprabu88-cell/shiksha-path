import { NextResponse } from 'next/server';
import { getUser } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const allBadges = await prisma.badge.findMany({ orderBy: { id: 'asc' } });

  const userBadges = await prisma.userBadge.findMany({
    where: { userId: user.id },
    select: { badgeId: true, earnedAt: true },
  });

  const earnedMap = new Map(userBadges.map(ub => [ub.badgeId, ub.earnedAt]));

  const badges = allBadges.map(badge => ({
    ...badge,
    earned: earnedMap.has(badge.id),
    earnedAt: earnedMap.get(badge.id) || null,
  }));

  return NextResponse.json({ badges });
}
