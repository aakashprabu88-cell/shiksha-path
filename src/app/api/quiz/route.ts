import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  if (action === 'history') {
    const attempts = await prisma.quizAttempt.findMany({
      where: { userId: user.id },
      orderBy: { attemptedAt: 'desc' },
      take: 50,
    });
    return NextResponse.json({ attempts });
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
}

export async function POST(request: NextRequest) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const { quizId, selectedAnswer } = await request.json();
  
  const quiz = await prisma.quiz.findUnique({ where: { id: quizId } });
  if (!quiz) return NextResponse.json({ error: 'Quiz not found' }, { status: 404 });
  
  const correct = quiz.correctAnswer === selectedAnswer;
  const xpEarned = correct ? 20 : 5;
  
  await prisma.quizAttempt.create({
    data: { userId: user.id, quizId, selectedAnswer, correct, xpEarned },
  });
  
  await prisma.user.update({
    where: { id: user.id },
    data: { xp: { increment: xpEarned } },
  });
  
  return NextResponse.json({ correct, xpEarned, correctAnswer: quiz.correctAnswer, explanation: quiz.explanation, explanationHi: quiz.explanationHi, explanationPa: quiz.explanationPa });
}
