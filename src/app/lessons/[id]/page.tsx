'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, BookOpen, Volume2, VolumeX, Type, ExternalLink } from 'lucide-react';
import { SUBJECTS } from '@/lib/subjects-data';
import { LEARNING_RESOURCES } from '@/lib/resources-data';

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const [completed, setCompleted] = useState(false);
  const [lang, setLang] = useState('en');
  const [speaking, setSpeaking] = useState(false);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');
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
    return () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };
  }, [router]);

  if (!lesson || !subject) return <div className="min-h-screen flex items-center justify-center dark:bg-gray-950">Lesson not found</div>;

  const content = lang === 'hi' ? lesson.contentHi : lang === 'pa' ? lesson.contentPa : lesson.content;

  async function markComplete() {
    await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: lesson.id, score: 100 }),
    });
    setCompleted(true);
  }

  const toggleSpeech = useCallback(() => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const clean = content.replace(/[#*\-\n]/g, ' ').replace(/\s+/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US';
    utterance.rate = 0.85;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [content, lang, speaking]);

  function renderContent(raw: string) {
    return raw.split('\n').map((line: string, i: number) => {
      if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold mb-4 mt-6">{line.slice(2)}</h1>;
      if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-semibold mb-3 mt-5">{line.slice(3)}</h2>;
      if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-semibold mb-2 mt-4">{line.slice(4)}</h3>;
      if (line.startsWith('- ')) return <li key={i} className="ml-4 mb-1 list-disc text-gray-700 dark:text-gray-300">{line.slice(2)}</li>;
      if (line.trim() === '') return <br key={i} />;
      const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm">$1</code>');
      return <p key={i} className="mb-2 text-gray-700 dark:text-gray-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: formatted }} />;
    });
  }

  const fontSizeMap = { sm: 'text-sm', base: 'text-base', lg: 'text-lg' };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href={`/subjects/${subject.id}`} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">{lang === 'hi' ? subject.nameHi : lang === 'pa' ? subject.namePa : subject.name}</span>
          </Link>
          <div className="flex items-center gap-2">
            <button onClick={() => setFontSize(f => f === 'sm' ? 'base' : f === 'base' ? 'lg' : 'sm')} className="p-2 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" title="Change font size" aria-label="Change font size">
              <Type className="w-4 h-4" />
            </button>
            <button onClick={toggleSpeech} className={`p-2 rounded-lg transition ${speaking ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`} title={speaking ? 'Stop reading' : 'Read aloud'} aria-label="Text to speech">
              {speaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1"><BookOpen className="w-4 h-4" /> {lesson.duration} min</span>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8 md:p-10 transition-colors">
          <div className={fontSizeMap[fontSize]}>
            {renderContent(content)}
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          {!completed ? (
            <button onClick={markComplete} className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition flex items-center justify-center gap-2 shadow-sm">
              <CheckCircle className="w-5 h-5" /> Mark as Complete (+{lesson.xpReward} XP)
            </button>
          ) : (
            <div className="flex-1 py-3 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-semibold rounded-xl text-center flex items-center justify-center gap-2 animate-scale-in">
              <CheckCircle className="w-5 h-5" /> Completed! +{lesson.xpReward} XP earned
            </div>
          )}
          <Link href={`/quiz/${lesson.id}`} className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition text-center shadow-sm">
            Take Quiz →
          </Link>
        </div>

        {(() => {
          const relatedResources = LEARNING_RESOURCES.filter(r => r.subject === subject.id).slice(0, 3);
          if (relatedResources.length === 0) return null;
          return (
            <div className="mt-8 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 transition-colors">
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                {lang === 'hi' ? 'संबंधित संसाधन' : lang === 'pa' ? 'ਸੰਬੰਧਿਤ ਸਰੋਤ' : 'Related Free Resources'}
              </h3>
              <div className="space-y-3">
                {relatedResources.map(resource => (
                  <a key={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition group">
                    <div>
                      <p className="font-medium text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">{lang === 'hi' ? resource.titleHi : lang === 'pa' ? resource.titlePa : resource.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{resource.platform} • {resource.free ? 'Free' : 'Paid'}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition flex-shrink-0" />
                  </a>
                ))}
              </div>
              <Link href="/resources" className="mt-3 block text-center text-sm text-blue-600 dark:text-blue-400 hover:underline">
                {lang === 'hi' ? 'सभी संसाधन देखें →' : lang === 'pa' ? 'ਸਾਰੇ ਸਰੋਤ ਵੇਖੋ →' : 'View all resources →'}
              </Link>
            </div>
          );
        })()}
      </main>
    </div>
  );
}
