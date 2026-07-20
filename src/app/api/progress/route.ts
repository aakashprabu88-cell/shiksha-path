import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const progress = await prisma.userProgress.findMany({
    where: { userId: user.id },
    include: { lesson: { include: { subject: true } } },
  });
  
  const quizAttempts = await prisma.quizAttempt.findMany({
    where: { userId: user.id },
    include: { quiz: { include: { lesson: true } } },
  });
  
  return NextResponse.json({ progress, quizAttempts });
}

export async function POST(request: NextRequest) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const { lessonId, score } = await request.json();
  
  const existing = await prisma.userProgress.findUnique({
    where: { userId_lessonId: { userId: user.id, lessonId } },
  });
  
  if (existing) {
    await prisma.userProgress.update({
      where: { id: existing.id },
      data: { completed: true, score: Math.max(existing.score, score), completedAt: new Date() },
    });
  } else {
    await prisma.userProgress.create({
      data: { userId: user.id, lessonId, completed: true, score, completedAt: new Date() },
    });
  }
  
  return NextResponse.json({ success: true });
}
