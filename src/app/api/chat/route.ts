import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { getAIResponse } from '@/lib/chat-knowledge';

export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const messages = await prisma.chatMessage.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'asc' },
    take: 50,
  });
  
  return NextResponse.json({ messages });
}

export async function POST(request: NextRequest) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  
  const { message, language = 'en' } = await request.json();
  if (!message) return NextResponse.json({ error: 'Message required' }, { status: 400 });
  
  await prisma.chatMessage.create({
    data: { userId: user.id, role: 'user', content: message, language },
  });
  
  const response = getAIResponse(message, language);
  
  await prisma.chatMessage.create({
    data: { userId: user.id, role: 'assistant', content: response, language },
  });
  
  return NextResponse.json({ response });
}

export async function DELETE() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await prisma.chatMessage.deleteMany({ where: { userId: user.id } });
  return NextResponse.json({ ok: true });
}
