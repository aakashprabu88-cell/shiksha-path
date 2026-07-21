import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  const users = await prisma.user.findMany({
    where: { role: 'STUDENT' },
    select: {
      id: true, name: true, xp: true, level: true, streak: true,
      badges: { select: { badgeId: true } },
    },
    orderBy: { xp: 'desc' },
    take: 20,
  });

  const leaderboard = users.map(u => ({
    id: u.id,
    name: u.name,
    xp: u.xp,
    level: u.level,
    streak: u.streak,
    badgeCount: u.badges.length,
  }));

  return NextResponse.json({ leaderboard });
}
