'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Users, BookOpen, Trophy, TrendingUp, LogOut, AlertTriangle, Moon, Sun, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

export default function TeacherDashboard() {
  const [user, setUser] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [progress, setProgress] = useState<any[]>([]);
  const [dark, setDark] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user || d.user.role !== 'TEACHER') return router.push('/login');
      setUser(d.user);
    });
    fetch('/api/leaderboard').then(r => r.json()).then(d => setStudents(d.leaderboard || []));
    fetch('/api/progress').then(r => r.json()).then(d => setProgress(d.progress || []));
  }, [router]);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  }

  if (!user) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const totalStudents = students.length;
  const avgXp = totalStudents > 0 ? Math.round(students.reduce((s: number, st: any) => s + st.xp, 0) / totalStudents) : 0;
  const avgStreak = totalStudents > 0 ? Math.round(students.reduce((s: number, st: any) => s + st.streak, 0) / totalStudents) : 0;
  const totalLessonsDone = progress.filter((p: any) => p.completed).length;
  const atRiskStudents = students.filter((s: any) => s.streak === 0 && s.xp < avgXp);

  const chartData = students.slice(0, 8).map((s: any) => ({ name: s.name.split(' ')[0], xp: s.xp, streak: s.streak }));

  const levelDistribution = [
    { name: 'Level 1-3', value: students.filter((s: any) => s.level <= 3).length, color: '#3B82F6' },
    { name: 'Level 4-6', value: students.filter((s: any) => s.level >= 4 && s.level <= 6).length, color: '#10B981' },
    { name: 'Level 7+', value: students.filter((s: any) => s.level >= 7).length, color: '#F59E0B' },
  ].filter(d => d.value > 0);

  const weeklyClassActivity = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const lessonsDone = progress.filter((p: any) => p.completedAt && new Date(p.completedAt).toISOString().split('T')[0] === dateStr).length;
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return { day: dayNames[d.getDay()], lessons: lessonsDone };
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl">📚</span>
              <span className="font-bold text-blue-700 dark:text-blue-400">aakash.app</span>
            </Link>
            <span className="text-sm text-gray-400">|</span>
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Teacher Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleDark} className="p-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Toggle dark mode">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <span className="text-sm text-gray-600 dark:text-gray-400">👩‍🏫 {user.name}</span>
            <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
        <h1 className="text-2xl font-bold mb-6">Welcome, {user.name}! 👩‍🏫</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Users, label: 'Students', value: totalStudents, color: 'text-blue-600 dark:text-blue-400' },
            { icon: TrendingUp, label: 'Avg XP', value: avgXp, color: 'text-green-600 dark:text-green-400' },
            { icon: Trophy, label: 'Avg Streak', value: `${avgStreak}d`, color: 'text-orange-600 dark:text-orange-400' },
            { icon: BookOpen, label: 'Lessons Done', value: totalLessonsDone, color: 'text-purple-600 dark:text-purple-400' },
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

        {atRiskStudents.length > 0 && (
          <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl p-5 mb-8 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <h3 className="font-semibold text-orange-800 dark:text-orange-300">At-Risk Students ({atRiskStudents.length})</h3>
            </div>
            <p className="text-sm text-orange-700 dark:text-orange-400 mb-3">These students have no recent activity and below-average XP.</p>
            <div className="flex flex-wrap gap-2">
              {atRiskStudents.map((s: any) => (
                <div key={s.id} className="flex items-center gap-2 bg-white dark:bg-gray-900 px-3 py-2 rounded-xl border border-orange-200 dark:border-orange-700">
                  <div className="w-7 h-7 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center text-sm font-bold text-orange-600">{s.name.charAt(0)}</div>
                  <span className="text-sm">{s.name}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{s.xp} XP</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
            <h3 className="font-semibold mb-4">Student XP Comparison</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="xp" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
            <h3 className="font-semibold mb-4">Level Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={levelDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {levelDistribution.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 mb-8 transition-colors">
          <h3 className="font-semibold mb-4">Weekly Class Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyClassActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="lessons" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} name="Lessons Completed" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors">
          <div className="p-6 border-b border-gray-100 dark:border-gray-800">
            <h3 className="font-semibold">Student Rankings</h3>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {students.map((s: any, idx: number) => (
              <div key={s.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                <span className={`w-8 text-center font-bold ${idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-gray-400' : idx === 2 ? 'text-amber-600' : 'text-gray-400'}`}>
                  {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                </span>
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center font-bold text-blue-600 dark:text-blue-400">{s.name.charAt(0)}</div>
                <div className="flex-1">
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Level {s.level} • {s.streak} day streak</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-blue-600 dark:text-blue-400">{s.xp} XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
