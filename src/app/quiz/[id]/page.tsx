'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, XCircle, Trophy, Star, ChevronRight } from 'lucide-react';
import { SUBJECTS } from '@/lib/subjects-data';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;
  const [lang, setLang] = useState('en');
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<any>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [totalXp, setTotalXp] = useState(0);

  let quizzes: any[] = [];
  let subjectName = '';
  for (const s of SUBJECTS) {
    const lessonQuizzes = s.quizzes.filter(q => q.lessonId === lessonId);
    if (lessonQuizzes.length > 0) { quizzes = lessonQuizzes; subjectName = s.name; break; }
  }

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setLang(d.user.language || 'en');
    });
  }, [router]);

  if (quizzes.length === 0) return <div className="min-h-screen flex items-center justify-center">No quizzes available for this lesson</div>;

  const quiz = quizzes[currentQ];
  const question = lang === 'hi' ? quiz.questionHi : lang === 'pa' ? quiz.questionPa : quiz.question;
  const options = JSON.parse(quiz.options);

  async function submitAnswer() {
    if (selected === null) return;
    const res = await fetch('/api/quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quizId: quiz.id, selectedAnswer: selected }),
    });
    const data = await res.json();
    setResult(data);
    setTotalScore(prev => prev + (data.correct ? 1 : 0));
    setTotalXp(prev => prev + data.xpEarned);
  }

  function nextQuestion() {
    setResult(null);
    setSelected(null);
    if (currentQ + 1 < quizzes.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setFinished(true);
    }
  }

  if (finished) {
    const percentage = Math.round((totalScore / quizzes.length) * 100);
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center max-w-md w-full">
          <div className="text-6xl mb-4">{percentage >= 80 ? '🏆' : percentage >= 50 ? '⭐' : '📚'}</div>
          <h2 className="text-2xl font-bold mb-2">Quiz Complete!</h2>
          <p className="text-gray-500 mb-6">You answered {totalScore} out of {quizzes.length} correctly</p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-blue-50 p-4 rounded-xl">
              <div className="text-2xl font-bold text-blue-600">{percentage}%</div>
              <div className="text-sm text-blue-500">Score</div>
            </div>
            <div className="bg-green-50 p-4 rounded-xl">
              <div className="text-2xl font-bold text-green-600">{totalXp}</div>
              <div className="text-sm text-green-500">XP Earned</div>
            </div>
          </div>
          <Link href="/dashboard" className="block py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Exit Quiz</span>
          </Link>
          <span className="text-sm font-medium text-gray-500">{currentQ + 1} / {quizzes.length}</span>
        </div>
      </nav>
      
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
          <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${((currentQ + 1) / quizzes.length) * 100}%` }} />
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-100 p-8">
          <h2 className="text-xl font-semibold mb-6">{question}</h2>
          
          <div className="space-y-3">
            {options.map((opt: string, idx: number) => {
              let style = 'border-gray-200 hover:border-blue-300 hover:bg-blue-50';
              if (result) {
                if (idx === result.correctAnswer) style = 'border-green-500 bg-green-50';
                else if (idx === selected && !result.correct) style = 'border-red-500 bg-red-50';
              } else if (selected === idx) {
                style = 'border-blue-500 bg-blue-50';
              }
              return (
                <button key={idx} onClick={() => !result && setSelected(idx)} disabled={!!result}
                  className={`w-full text-left p-4 rounded-xl border-2 transition font-medium ${style}`}>
                  <span className="inline-flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {opt}
                    {result && idx === result.correctAnswer && <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />}
                    {result && idx === selected && !result.correct && <XCircle className="w-5 h-5 text-red-600 ml-auto" />}
                  </span>
                </button>
              );
            })}
          </div>
          
          {result && (
            <div className={`mt-6 p-4 rounded-xl ${result.correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-semibold ${result.correct ? 'text-green-700' : 'text-red-700'}`}>
                {result.correct ? '✅ Correct!' : '❌ Incorrect'} +{result.xpEarned} XP
              </p>
              <p className="text-sm text-gray-600 mt-1">{lang === 'hi' ? result.explanationHi : lang === 'pa' ? result.explanationPa : result.explanation}</p>
            </div>
          )}
          
          <div className="mt-6">
            {!result ? (
              <button onClick={submitAnswer} disabled={selected === null}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition disabled:opacity-50">
                Submit Answer
              </button>
            ) : (
              <button onClick={nextQuestion}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2">
                {currentQ + 1 < quizzes.length ? 'Next Question' : 'See Results'} <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
