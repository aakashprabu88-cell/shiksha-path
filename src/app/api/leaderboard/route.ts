import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  const users = await prisma.user.findMany({
    where: { role: 'STUDENT' },
    select: { id: true, name: true, xp: true, level: true, streak: true },
    orderBy: { xp: 'desc' },
    take: 20,
  });
  
  return NextResponse.json({ leaderboard: users });
}
