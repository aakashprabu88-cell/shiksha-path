import { NextResponse } from 'next/server';
import { getUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { JOB_LISTINGS } from '@/lib/resources-data';

export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const progress = await prisma.userProgress.findMany({
    where: { userId: user.id },
    select: { lesson: { select: { subjectId: true } } },
  });

  const completedSubjects = [...new Set(progress.map(p => p.lesson?.subjectId).filter(Boolean))] as string[];

  const now = new Date();

  const matched = JOB_LISTINGS.map(job => {
    let score = 0;
    for (const s of job.subjects) {
      if (completedSubjects.includes(s)) score += 10;
    }
    if (score === 0) score = 1;
    const daysLeft = Math.ceil((job.deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return { ...job, matchScore: score, daysLeft, isExpired: daysLeft < 0 };
  });

  matched.sort((a, b) => b.matchScore - a.matchScore);

  const openJobs = matched.filter(j => !j.isExpired);
  const closedJobs = matched.filter(j => j.isExpired);

  return NextResponse.json({ matched: openJobs, expired: closedJobs, completedSubjects });
}
