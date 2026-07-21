import { NextResponse } from 'next/server';
import { getUser } from '@/lib/auth';

const subscribers: Map<string, { email: string; userId: string; active: boolean; timestamp: Date }> = new Map();

export async function POST(request: Request) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { email, action } = await request.json();

  if (action === 'subscribe') {
    if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });
    subscribers.set(user.id, { email, userId: user.id, active: true, timestamp: new Date() });
    return NextResponse.json({ success: true, message: 'Subscribed to job alerts' });
  }

  if (action === 'unsubscribe') {
    subscribers.delete(user.id);
    return NextResponse.json({ success: true, message: 'Unsubscribed from job alerts' });
  }

  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}

export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const sub = subscribers.get(user.id);
  return NextResponse.json({ subscribed: !!sub?.active, email: sub?.email || null });
}
