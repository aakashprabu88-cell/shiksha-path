'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BookOpen, CheckCircle, ArrowRight, Target, Clock, Star } from 'lucide-react';
import { SUBJECTS } from '@/lib/subjects-data';

const LANG: Record<string, Record<string, string>> = {
  en: { title: 'Study Plan', subtitle: 'Your personalized learning path based on progress', nextUp: 'Next Up', recommended: 'Recommended for you', completed: 'Completed', allDone: 'All lessons completed!', greatJob: 'Great job finishing all lessons. Try the Daily Challenge or explore Resources!', continueLesson: 'Continue', takeQuiz: 'Take Quiz', startLesson: 'Start Lesson', min: 'min', xp: 'XP', progress: 'Progress', noProgress: 'No progress yet. Start your first lesson!' },
  hi: { title: 'अध्ययन योजना', subtitle: 'आपकी प्रगति के आधार पर व्यक्तिगत सीखने का मार्ग', nextUp: 'अगला', recommended: 'आपके लिए अनुशंसित', completed: 'पूर्ण', allDone: 'सभी पाठ पूरे!', greatJob: 'सभी पाठ पूरे करने के लिए बधाई। दैनिक चुनौती आज़माएं या संसाधन देखें!', continueLesson: 'जारी रखें', takeQuiz: 'क्विज़ लें', startLesson: 'पाठ शुरू करें', min: 'मिनट', xp: 'XP', progress: 'प्रगति', noProgress: 'अभी तक कोई प्रगति नहीं। अपना पहला पाठ शुरू करें!' },
  pa: { title: 'ਪੜ੍ਹਾਈ ਦੀ ਯੋਜਨਾ', subtitle: 'ਤੁਹਾਡੀ ਤਰੱਕੀ ਦੇ ਅਧਾਰ ਤੇ ਤੁਹਾਡਾ ਨਿੱਜੀ ਸਿੱਖਣ ਦਾ ਮਾਰਗ', nextUp: 'ਅਗਲਾ', recommended: 'ਤੁਹਾਲਈ ਸਿਫ਼ਾਰਸ਼', completed: 'ਪੂਰਾ', allDone: 'ਸਾਰੇ ਪਾਠ ਪੂਰੇ!', greatJob: 'ਸਾਰੇ ਪਾਠ ਪੂਰੇ ਕਰਨ ਲਈ ਵਧਾਈ। ਰੋਜ਼ਾਨਾ ਚੁਣੌਤੀ ਕਰੋ ਜਾਂ ਸਰੋਤ ਵੇਖੋ!', continueLesson: 'ਜਾਰੀ ਰੱਖੋ', takeQuiz: 'ਕੁਇਜ਼ ਦਿਓ', startLesson: 'ਪਾਠ ਸ਼ੁਰੂ ਕਰੋ', min: 'ਮਿੰਟ', xp: 'XP', progress: 'ਤਰੱਕੀ', noProgress: 'ਅਜੇ ਤੱਕ ਕੋਈ ਤਰੱਕੀ ਨਹੀਂ। ਆਪਣਾ ਪਹਿਲਾ ਪਾਠ ਸ਼ੁਰੂ ਕਰੋ!' },
};

export default function StudyPlanPage() {
  const [user, setUser] = useState<any>(null);
  const [progress, setProgress] = useState<any[]>([]);
  const [lang, setLang] = useState('en');
  const router = useRouter();
  const t = LANG[lang] || LANG.en;

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setUser(d.user);
      setLang(d.user.language || 'en');
    });
    fetch('/api/progress').then(r => r.json()).then(d => setProgress(d.progress || []));
  }, [router]);

  if (!user) return <div className="min-h-screen flex items-center justify-center dark:bg-gray-950"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const completedLessonIds = new Set(progress.filter(p => p.completed).map(p => p.lessonId));

  const allLessons: { lesson: any; subject: any; completed: boolean; order: number }[] = [];
  for (const sub of SUBJECTS) {
    for (const lesson of sub.lessons) {
      allLessons.push({
        lesson,
        subject: sub,
        completed: completedLessonIds.has(lesson.id),
        order: sub.order * 100 + lesson.order,
      });
    }
  }
  allLessons.sort((a, b) => a.order - b.order);

  const nextUp = allLessons.filter(l => !l.completed).slice(0, 3);
  const completedLessons = allLessons.filter(l => l.completed);
  const totalDone = completedLessons.length;
  const totalAll = allLessons.length;

  const subjectProgress = SUBJECTS.map(sub => {
    const subLessons = allLessons.filter(l => l.subject.id === sub.id);
    const done = subLessons.filter(l => l.completed).length;
    return { subject: sub, done, total: subLessons.length, pct: subLessons.length > 0 ? Math.round((done / subLessons.length) * 100) : 0 };
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <span className="font-bold text-lg flex items-center gap-2"><Target className="w-5 h-5 text-blue-500" /> {t.title}</span>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white mb-8">
          <h2 className="text-xl font-bold mb-1">{t.title}</h2>
          <p className="text-blue-100 text-sm mb-3">{t.subtitle}</p>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold">{totalDone}/{totalAll}</div>
              <div className="text-xs text-blue-200">Lessons</div>
            </div>
            <div className="flex-1">
              <div className="w-full bg-white/20 rounded-full h-3">
                <div className="h-3 rounded-full bg-white transition-all" style={{ width: `${totalAll > 0 ? (totalDone / totalAll) * 100 : 0}%` }} />
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{totalAll > 0 ? Math.round((totalDone / totalAll) * 100) : 0}%</div>
              <div className="text-xs text-blue-200">Complete</div>
            </div>
          </div>
        </div>

        {nextUp.length > 0 && (
          <div className="mb-8">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <ArrowRight className="w-5 h-5 text-blue-500" /> {t.nextUp}
            </h3>
            <div className="space-y-3">
              {nextUp.map((item, i) => (
                <div key={item.lesson.id} className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 card-hover transition-colors flex items-center gap-4" style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white" style={{ backgroundColor: item.subject.color }}>
                    {item.lesson.order}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{lang === 'hi' ? item.subject.nameHi : lang === 'pa' ? item.subject.namePa : item.subject.name}</p>
                    <h4 className="font-semibold">{lang === 'hi' ? item.lesson.titleHi : lang === 'pa' ? item.lesson.titlePa : item.lesson.title}</h4>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.lesson.duration} {t.min}</span>
                      <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {item.lesson.xpReward} {t.xp}</span>
                    </div>
                  </div>
                  <Link href={`/lessons/${item.lesson.id}`} className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition flex items-center gap-1">
                    {t.startLesson} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mb-8">
          <h3 className="font-semibold text-lg mb-4">{t.progress}</h3>
          <div className="space-y-3">
            {subjectProgress.map(sp => (
              <div key={sp.subject.id} className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{lang === 'hi' ? sp.subject.nameHi : lang === 'pa' ? sp.subject.namePa : sp.subject.name}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{sp.done}/{sp.total}</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                  <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${sp.pct}%`, backgroundColor: sp.subject.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {completedLessons.length > 0 && (
          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" /> {t.completed} ({completedLessons.length})
            </h3>
            <div className="space-y-2">
              {completedLessons.map(item => (
                <div key={item.lesson.id} className="bg-green-50 dark:bg-green-900/20 p-3 rounded-xl border border-green-200 dark:border-green-800 flex items-center gap-3 transition-colors">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <div className="flex-1">
                    <span className="text-sm font-medium">{lang === 'hi' ? item.lesson.titleHi : lang === 'pa' ? item.lesson.titlePa : item.lesson.title}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">({lang === 'hi' ? item.subject.nameHi : lang === 'pa' ? item.subject.namePa : item.subject.name})</span>
                  </div>
                  <Link href={`/quiz/${item.lesson.id}`} className="text-xs text-blue-600 dark:text-blue-400 hover:underline">{t.takeQuiz}</Link>
                </div>
              ))}
            </div>
          </div>
        )}

        {allLessons.length > 0 && nextUp.length === 0 && (
          <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
            <div className="text-5xl mb-3">🎉</div>
            <h3 className="text-xl font-bold mb-2">{t.allDone}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{t.greatJob}</p>
            <div className="flex gap-3 justify-center">
              <Link href="/daily-challenge" className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition text-sm">Daily Challenge</Link>
              <Link href="/resources" className="px-5 py-2.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition text-sm">Resources</Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
