'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Flame, Trophy, Zap, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { SUBJECTS } from '@/lib/subjects-data';

const LANG: Record<string, Record<string, string>> = {
  en: { title: 'Daily Challenge', subtitle: 'Test your knowledge across all subjects', streak: 'Day Streak', score: 'Score', question: 'Question', of: 'of', next: 'Next', finish: 'View Results', tryAgain: 'Try Again', correct: 'Correct!', wrong: 'Wrong!', explanation: 'Explanation', bonus: 'Streak Bonus!', points: 'points earned', allDone: 'Challenge Complete!', totalScore: 'Total Score', back: 'Back to Dashboard', timeBonus: 'Time Bonus', perfect: 'Perfect Score!', greatJob: 'Great job!', keepGoing: 'Keep going!', goodStart: 'Good start!' },
  hi: { title: 'दैनिक चुनौती', subtitle: 'सभी विषयों में अपना ज्ञान परखें', streak: 'दिन की लकीर', score: 'स्कोर', question: 'सवाल', of: '/', next: 'अगला', finish: 'परिणाम देखें', tryAgain: 'फिर से कोशिश करें', correct: 'सही!', wrong: 'गलत!', explanation: 'व्याख्या', bonus: 'स्ट्रीक बोनस!', points: 'अंक अर्जित', allDone: 'चुनौती पूर्ण!', totalScore: 'कुल स्कोर', back: 'डैशबोर्ड पर वापस', timeBonus: 'समय बोनस', perfect: 'पूर्ण स्कोर!', greatJob: 'बहुत बढ़िया!', keepGoing: 'जारी रखें!', goodStart: 'अच्छी शुरुआत!' },
  pa: { title: 'ਰੋਜ਼ਾਨਾ ਚੁਣੌਤੀ', subtitle: 'ਸਾਰੇ ਵਿਸ਼ਿਆਂ ਵਿੱਚ ਆਪਣਾ ਗਿਆਨ ਪਰਖੋ', streak: 'ਦਿਨ ਦੀ ਲਕੀਰ', score: 'ਸਕੋਰ', question: 'ਸਵਾਲ', of: '/', next: 'ਅਗਲਾ', finish: 'ਨਤੀਜੇ ਵੇਖੋ', tryAgain: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼', correct: 'ਸਹੀ!', wrong: 'ਗਲਤ!', explanation: 'ਵਿਆਖਿਆ', bonus: 'ਸਟ੍ਰੀਕ ਬੋਨਸ!', points: 'ਪੁਆਇੰਟ ਕਮਾਏ', allDone: 'ਚੁਣੌਤੀ ਪੂਰੀ!', totalScore: 'ਕੁੱਲ ਸਕੋਰ', back: 'ਡੈਸ਼ਬੋਰਡ ਤੇ ਵਾਪਸ', timeBonus: 'ਸਮਾਂ ਬੋਨਸ', perfect: 'ਸੰਪੂਰਨ ਸਕੋਰ!', greatJob: 'ਬਹੁਤ ਵਧੀਆ!', keepGoing: 'ਜਾਰੀ ਰੱਖੋ!', goodStart: 'ਵਧੀਆ ਸ਼ੁਰੂਆਤ!' },
};

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function DailyChallengePage() {
  const [user, setUser] = useState<any>(null);
  const [lang, setLang] = useState('en');
  const [dark, setDark] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [streakBonus, setStreakBonus] = useState(0);
  const [finished, setFinished] = useState(false);
  const router = useRouter();
  const t = LANG[lang] || LANG.en;

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setUser(d.user);
      setLang(d.user.language || 'en');
    });

    const allQuizzes: any[] = [];
    for (const sub of SUBJECTS) {
      for (const quiz of sub.quizzes) {
        allQuizzes.push({ ...quiz, subjectName: sub.name, subjectId: sub.id });
      }
    }
    setQuestions(shuffleArray(allQuizzes).slice(0, 10));
  }, [router]);

  if (!user || questions.length === 0) return <div className="min-h-screen flex items-center justify-center dark:bg-gray-950"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const q = questions[currentIdx];
  const options: string[] = JSON.parse(q.options);
  const total = questions.length;
  const progress = ((currentIdx + 1) / total) * 100;

  function handleSelect(idx: number) {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === q.correctAnswer) setCorrectCount(c => c + 1);
  }

  function handleNext() {
    if (currentIdx + 1 >= total) {
      const correctRate = (correctCount + (selected === q.correctAnswer ? 1 : 0)) / total;
      if (correctRate >= 0.8) setStreakBonus(50);
      else if (correctRate >= 0.6) setStreakBonus(25);
      setFinished(true);
      return;
    }
    setCurrentIdx(i => i + 1);
    setSelected(null);
    setShowResult(false);
  }

  function restart() {
    const allQuizzes: any[] = [];
    for (const sub of SUBJECTS) {
      for (const quiz of sub.quizzes) {
        allQuizzes.push({ ...quiz, subjectName: sub.name, subjectId: sub.id });
      }
    }
    setQuestions(shuffleArray(allQuizzes).slice(0, 10));
    setCurrentIdx(0);
    setSelected(null);
    setShowResult(false);
    setCorrectCount(0);
    setStreakBonus(0);
    setFinished(false);
  }

  if (finished) {
    const finalCorrect = correctCount;
    const totalScore = finalCorrect * 10 + streakBonus;
    const pct = Math.round((finalCorrect / total) * 100);

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
        <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
          <div className="max-w-3xl mx-auto flex items-center gap-4">
            <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <ArrowLeft className="w-5 h-5" /> <span className="text-sm">{t.back}</span>
            </Link>
            <span className="font-bold text-lg">🏆 {t.allDone}</span>
          </div>
        </nav>
        <main className="max-w-3xl mx-auto px-4 py-12 animate-fade-in">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8 text-center transition-colors">
            <div className="text-6xl mb-4">{pct >= 80 ? '🏆' : pct >= 60 ? '🎉' : pct >= 40 ? '💪' : '📖'}</div>
            <h2 className="text-2xl font-bold mb-2">{t.allDone}</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              {pct >= 80 ? t.perfect : pct >= 60 ? t.greatJob : pct >= 40 ? t.keepGoing : t.goodStart}
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{finalCorrect}/{total}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.score}</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">{pct}%</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Accuracy</div>
              </div>
              <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4">
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">+{totalScore}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total XP</div>
              </div>
            </div>
            {streakBonus > 0 && (
              <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl p-3 mb-6 text-sm font-medium animate-scale-in">
                🔥 {t.bonus} +{streakBonus} XP
              </div>
            )}
            <div className="flex gap-3 justify-center">
              <button onClick={restart} className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition flex items-center gap-2">
                <RotateCcw className="w-4 h-4" /> {t.tryAgain}
              </button>
              <Link href="/dashboard" className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition">
                {t.back}
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold"><Zap className="w-4 h-4" /> {correctCount * 10} XP</span>
            <span className="flex items-center gap-1 text-orange-500"><Flame className="w-4 h-4" /> {currentIdx + 1}/{total}</span>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
            <span>{t.question} {currentIdx + 1} {t.of} {total}</span>
            <span>{q.subjectName}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
            <div className="h-2 rounded-full bg-blue-600 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 md:p-8 transition-colors">
          <h2 className="text-lg font-semibold mb-6">
            {lang === 'hi' ? q.questionHi : lang === 'pa' ? q.questionPa : q.question}
          </h2>

          <div className="space-y-3">
            {options.map((opt, i) => {
              let classes = 'border-2 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 bg-white dark:bg-gray-800';
              if (showResult && i === q.correctAnswer) classes = 'border-2 border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400';
              else if (showResult && i === selected && i !== q.correctAnswer) classes = 'border-2 border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400';
              else if (selected === i) classes = 'border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/30';

              return (
                <button key={i} onClick={() => handleSelect(i)} disabled={showResult}
                  className={`w-full text-left p-4 rounded-xl transition font-medium flex items-center gap-3 ${classes}`}>
                  <span className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm flex-shrink-0">
                    {showResult && i === q.correctAnswer ? <CheckCircle className="w-5 h-5 text-green-500" /> :
                     showResult && i === selected ? <XCircle className="w-5 h-5 text-red-500" /> :
                     String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {showResult && (
            <div className="mt-6 animate-slide-up">
              <div className={`p-4 rounded-xl mb-4 ${selected === q.correctAnswer ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'}`}>
                <p className="font-semibold mb-1">{selected === q.correctAnswer ? `✅ ${t.correct} +10 XP` : `❌ ${t.wrong}`}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {lang === 'hi' ? q.explanationHi : lang === 'pa' ? q.explanationPa : q.explanation}
                </p>
              </div>
              <button onClick={handleNext} className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition">
                {currentIdx + 1 >= total ? t.finish : t.next}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
