'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, Target, Flame, BookOpen, Award, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { SUBJECTS } from '@/lib/subjects-data';

const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444'];
const LANG: Record<string, Record<string, string>> = {
  en: { title: 'Learning Analytics', subtitle: 'Track your progress and achievements', weeklyActivity: 'Weekly Activity', subjectBreakdown: 'Subject Progress', recentQuizScores: 'Recent Quiz Scores', performanceTrends: 'Performance Trends', lessonsCompleted: 'Lessons Completed', avgQuizScore: 'Avg Quiz Score', totalXp: 'Total XP', currentStreak: 'Current Streak', weakAreas: 'Areas to Improve', strongAreas: 'Strong Areas', studyTime: 'Study Sessions' },
  hi: { title: 'सीखने का विश्लेषण', subtitle: 'अपनी प्रगति और उपलब्धियों को ट्रैक करें', weeklyActivity: 'साप्ताहिक गतिविधि', subjectBreakdown: 'विषय प्रगति', recentQuizScores: 'हाल के क्विज़ स्कोर', performanceTrends: 'प्रदर्शन रुझान', lessonsCompleted: 'पूर्ण पाठ', avgQuizScore: 'औसत क्विज़ स्कोर', totalXp: 'कुल XP', currentStreak: 'वर्तमान लकीर', weakAreas: 'सुधार के क्षेत्र', strongAreas: 'मजबूत क्षेत्र', studyTime: 'अध्ययन सत्र' },
  pa: { title: 'ਸਿੱਖਣ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ', subtitle: 'ਆਪਣੀ ਤਰੱਕੀ ਅਤੇ ਪ੍ਰਾਪਤੀਆਂ ਟਰੈਕ ਕਰੋ', weeklyActivity: 'ਹਫ਼ਤਾਵਾਰ ਗਤੀਵਿਧੀ', subjectBreakdown: 'ਵਿਸ਼ੇ ਦੀ ਤਰੱਕੀ', recentQuizScores: 'ਹਾਲੀਆ ਕੁਇਜ਼ ਸਕੋਰ', performanceTrends: 'ਪ੍ਰਦਰਸ਼ਨ ਰੁਝਾਨ', lessonsCompleted: 'ਪੂਰੇ ਪਾਠ', avgQuizScore: 'ਔਸਤ ਕੁਇਜ਼ ਸਕੋਰ', totalXp: 'ਕੁੱਲ XP', currentStreak: 'ਮੌਜੂਦਾ ਲਕੀਰ', weakAreas: 'ਸੁਧਾਰ ਦੇ ਖੇਤਰ', strongAreas: 'ਮਜ਼ਬੂਤ ਖੇਤਰ', studyTime: 'ਅਧਿਐਨ ਸੈਸ਼ਨ' },
};

export default function AnalyticsPage() {
  const [user, setUser] = useState<any>(null);
  const [progress, setProgress] = useState<any[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<any[]>([]);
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
    fetch('/api/quiz?action=history').then(r => r.json()).then(d => setQuizAttempts(d.attempts || [])).catch(() => {});
  }, [router]);

  if (!user) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const completedLessons = progress.filter(p => p.completed).length;
  const totalQuizzes = quizAttempts.length;
  const correctQuizzes = quizAttempts.filter((a: any) => a.correct).length;
  const avgScore = totalQuizzes > 0 ? Math.round((correctQuizzes / totalQuizzes) * 100) : 0;

  const subjectProgress = SUBJECTS.map((s, i) => {
    const completed = progress.filter(p => p.lesson?.subjectId === s.id && p.completed).length;
    const total = s.lessons.length;
    return { name: lang === 'hi' ? s.nameHi : lang === 'pa' ? s.namePa : s.name, completed, total, percentage: total > 0 ? Math.round((completed / total) * 100) : 0, color: COLORS[i % COLORS.length] };
  });

  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayLessons = progress.filter(p => p.completedAt && new Date(p.completedAt).toISOString().split('T')[0] === dateStr).length;
    const dayQuizzes = quizAttempts.filter((a: any) => a.attemptedAt && new Date(a.attemptedAt).toISOString().split('T')[0] === dateStr).length;
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return { day: dayNames[d.getDay()], lessons: dayLessons, quizzes: dayQuizzes, xp: dayLessons * 50 + dayQuizzes * 20 };
  });

  const quizScores = quizAttempts.slice(-10).map((a: any, i: number) => ({
    attempt: i + 1,
    score: a.correct ? 100 : 0,
    xp: a.xpEarned || 0,
  }));

  const subjectPieData = subjectProgress.filter(s => s.completed > 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <span className="font-bold text-blue-700 dark:text-blue-400">📊 {t.title}</span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{t.title}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: BookOpen, label: t.lessonsCompleted, value: completedLessons, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/30' },
            { icon: Target, label: t.avgQuizScore, value: `${avgScore}%`, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/30' },
            { icon: Award, label: t.totalXp, value: user.xp || 0, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/30' },
            { icon: Flame, label: t.currentStreak, value: `${user.streak || 0}d`, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/30' },
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 card-hover transition-colors">
              <div className={`flex items-center gap-2 ${stat.color} mb-2`}>
                <stat.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{stat.label}</span>
              </div>
              <div className="text-3xl font-bold">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
            <h3 className="font-semibold mb-4">{t.weeklyActivity}</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="lessons" fill="#3B82F6" name="Lessons" radius={[4, 4, 0, 0]} />
                <Bar dataKey="quizzes" fill="#10B981" name="Quizzes" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
            <h3 className="font-semibold mb-4">{t.subjectBreakdown}</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={subjectProgress} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={100} />
                <Tooltip />
                <Bar dataKey="completed" fill="#3B82F6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {quizScores.length > 0 && (
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 mb-8 transition-colors">
            <h3 className="font-semibold mb-4">{t.recentQuizScores}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={quizScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="attempt" label={{ value: 'Attempt', position: 'bottom', offset: -5 }} tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} name="Score %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {subjectPieData.length > 0 && (
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 mb-8 transition-colors">
            <h3 className="font-semibold mb-4">{t.subjectBreakdown} — Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={subjectPieData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={5} dataKey="completed" nameKey="name" label={({ name, completed }: any) => `${name}: ${completed}`}>
                  {subjectPieData.map((entry: any, idx: number) => <Cell key={idx} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
            <h3 className="font-semibold mb-4 text-green-600 dark:text-green-400">💪 {t.strongAreas}</h3>
            {subjectProgress.filter(s => s.percentage >= 66).length > 0 ? (
              <div className="space-y-3">
                {subjectProgress.filter(s => s.percentage >= 66).map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm">{s.name}</span>
                    <span className="ml-auto text-sm font-medium text-green-600">{s.percentage}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">Complete more lessons to see your strong areas!</p>
            )}
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
            <h3 className="font-semibold mb-4 text-orange-600 dark:text-orange-400">🎯 {t.weakAreas}</h3>
            {subjectProgress.filter(s => s.percentage < 66 && s.completed > 0).length > 0 ? (
              <div className="space-y-3">
                {subjectProgress.filter(s => s.percentage < 66 && s.completed > 0).map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span className="text-sm">{s.name}</span>
                    <span className="ml-auto text-sm font-medium text-orange-600">{s.percentage}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">Start learning to see areas to improve!</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
