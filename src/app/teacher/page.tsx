'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Users, BookOpen, Trophy, TrendingUp, LogOut } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function TeacherDashboard() {
  const [user, setUser] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [progress, setProgress] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user || d.user.role !== 'TEACHER') return router.push('/login');
      setUser(d.user);
    });
    fetch('/api/leaderboard').then(r => r.json()).then(d => setStudents(d.leaderboard || []));
    fetch('/api/progress').then(r => r.json()).then(d => setProgress(d.progress || []));
  }, [router]);

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  }

  if (!user) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const totalStudents = students.length;
  const avgXp = totalStudents > 0 ? Math.round(students.reduce((s: number, st: any) => s + st.xp, 0) / totalStudents) : 0;
  const avgStreak = totalStudents > 0 ? Math.round(students.reduce((s: number, st: any) => s + st.streak, 0) / totalStudents) : 0;

  const chartData = students.slice(0, 8).map((s: any) => ({ name: s.name.split(' ')[0], xp: s.xp, streak: s.streak }));

  const levelDistribution = [
    { name: 'Level 1-3', value: students.filter((s: any) => s.level <= 3).length, color: '#3B82F6' },
    { name: 'Level 4-6', value: students.filter((s: any) => s.level >= 4 && s.level <= 6).length, color: '#10B981' },
    { name: 'Level 7+', value: students.filter((s: any) => s.level >= 7).length, color: '#F59E0B' },
  ].filter(d => d.value > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl">📚</span>
              <span className="font-bold text-blue-700">ShikshaPath</span>
            </Link>
            <span className="text-sm text-gray-400">|</span>
            <span className="text-sm font-medium text-gray-600">Teacher Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">👩‍🏫 {user.name}</span>
            <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-red-600 transition">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Welcome, {user.name}! 👩‍🏫</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 text-blue-600 mb-2"><Users className="w-5 h-5" /><span className="text-sm font-medium">Students</span></div>
            <div className="text-3xl font-bold">{totalStudents}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 text-green-600 mb-2"><TrendingUp className="w-5 h-5" /><span className="text-sm font-medium">Avg XP</span></div>
            <div className="text-3xl font-bold">{avgXp}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 text-orange-600 mb-2"><Trophy className="w-5 h-5" /><span className="text-sm font-medium">Avg Streak</span></div>
            <div className="text-3xl font-bold">{avgStreak}d</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 text-purple-600 mb-2"><BookOpen className="w-5 h-5" /><span className="text-sm font-medium">Lessons Done</span></div>
            <div className="text-3xl font-bold">{progress.filter((p: any) => p.completed).length}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100">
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
          <div className="bg-white p-6 rounded-2xl border border-gray-100">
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

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold">Student Rankings</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {students.map((s: any, idx: number) => (
              <div key={s.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition">
                <span className="w-8 text-center font-bold text-gray-400">#{idx + 1}</span>
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">{s.name.charAt(0)}</div>
                <div className="flex-1">
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-gray-500">Level {s.level} • {s.streak} day streak</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-blue-600">{s.xp} XP</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
