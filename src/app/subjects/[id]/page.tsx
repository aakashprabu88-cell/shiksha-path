'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, CheckCircle, PlayCircle } from 'lucide-react';
import { SUBJECTS } from '@/lib/subjects-data';

export default function SubjectPage() {
  const params = useParams();
  const router = useRouter();
  const [progress, setProgress] = useState<any[]>([]);
  const [lang, setLang] = useState('en');
  const subjectId = params.id as string;
  
  const subject = SUBJECTS.find(s => s.id === subjectId);
  
  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setLang(d.user.language || 'en');
    });
    fetch('/api/progress').then(r => r.json()).then(d => setProgress(d.progress || []));
  }, [router]);

  if (!subject) return <div className="min-h-screen flex items-center justify-center dark:bg-gray-950 dark:text-gray-100">Subject not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Back</span>
          </Link>
          <span className="font-bold text-lg">{lang === 'hi' ? subject.nameHi : lang === 'pa' ? subject.namePa : subject.name}</span>
        </div>
      </nav>
      
      <main className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">{lang === 'hi' ? subject.nameHi : lang === 'pa' ? subject.namePa : subject.name}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">{subject.lessons.length} lessons available</p>
        </div>
        
        <div className="space-y-4">
          {subject.lessons.map((lesson, idx) => {
            const isCompleted = progress.some(p => p.lessonId === lesson.id && p.completed);
            return (
              <Link key={lesson.id} href={`/lessons/${lesson.id}`} className="flex items-center gap-4 bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 card-hover group transition-colors">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${isCompleted ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'}`}>
                  {isCompleted ? <CheckCircle className="w-6 h-6" /> : <span className="font-bold text-lg">{idx + 1}</span>}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">{lang === 'hi' ? lesson.titleHi : lang === 'pa' ? lesson.titlePa : lesson.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {lesson.duration} min</span>
                    <span>🎯 {lesson.xpReward} XP</span>
                  </div>
                </div>
                <PlayCircle className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition" />
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
