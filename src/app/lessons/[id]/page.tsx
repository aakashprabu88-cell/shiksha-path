'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, BookOpen } from 'lucide-react';
import { SUBJECTS } from '@/lib/subjects-data';

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const [completed, setCompleted] = useState(false);
  const [lang, setLang] = useState('en');
  const lessonId = params.id as string;
  
  let lesson: any = null;
  let subject: any = null;
  for (const s of SUBJECTS) {
    const found = s.lessons.find(l => l.id === lessonId);
    if (found) { lesson = found; subject = s; break; }
  }
  
  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setLang(d.user.language || 'en');
    });
  }, [router]);

  if (!lesson || !subject) return <div className="min-h-screen flex items-center justify-center">Lesson not found</div>;

  const content = lang === 'hi' ? lesson.contentHi : lang === 'pa' ? lesson.contentPa : lesson.content;

  async function markComplete() {
    await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: lesson.id, score: 100 }),
    });
    setCompleted(true);
  }

  function renderContent(raw: string) {
    return raw.split('\n').map((line: string, i: number) => {
      if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold mb-4 mt-6">{line.slice(2)}</h1>;
      if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-semibold mb-3 mt-5">{line.slice(3)}</h2>;
      if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-semibold mb-2 mt-4">{line.slice(4)}</h3>;
      if (line.startsWith('- ')) return <li key={i} className="ml-4 mb-1 list-disc text-gray-700">{line.slice(2)}</li>;
      if (line.trim() === '') return <br key={i} />;
      const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1.5 py-0.5 rounded text-sm">$1</code>');
      return <p key={i} className="mb-2 text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: formatted }} />;
    });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href={`/subjects/${subject.id}`} className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">{lang === 'hi' ? subject.nameHi : lang === 'pa' ? subject.namePa : subject.name}</span>
          </Link>
          <span className="text-sm text-gray-500 flex items-center gap-1"><BookOpen className="w-4 h-4" /> {lesson.duration} min read</span>
        </div>
      </nav>
      
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-10">
          {renderContent(content)}
        </div>
        
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          {!completed ? (
            <button onClick={markComplete} className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" /> Mark as Complete (+{lesson.xpReward} XP)
            </button>
          ) : (
            <div className="flex-1 py-3 bg-green-50 text-green-700 font-semibold rounded-xl text-center flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5" /> Completed! +{lesson.xpReward} XP earned
            </div>
          )}
          <Link href={`/quiz/${lesson.id}`} className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition text-center">
            Take Quiz →
          </Link>
        </div>
      </main>
    </div>
  );
}
