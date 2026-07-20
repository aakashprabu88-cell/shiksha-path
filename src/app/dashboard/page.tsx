'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, Calculator, FlaskConical, Languages, Globe, Trophy, Flame, Star, Award, LogOut, MessageCircle } from 'lucide-react';

const ICONS: Record<string, any> = { Calculator, FlaskConical, BookOpen, Languages, Globe };

const LANG_LABELS: Record<string, Record<string, string>> = {
  en: { dashboard: 'Dashboard', subjects: 'Subjects', lessons: 'Lessons', xp: 'XP', level: 'Level', streak: 'Day Streak', logout: 'Logout', chat: 'AI Tutor', leaderboard: 'Leaderboard', welcome: 'Welcome back' },
  hi: { dashboard: 'डैशबोर्ड', subjects: 'विषय', lessons: 'पाठ', xp: 'XP', level: 'स्तर', streak: 'दिन की लकीर', logout: 'लॉगआउट', chat: 'AI शिक्षक', leaderboard: 'लीडरबोर्ड', welcome: 'वापस स्वागत है' },
  pa: { dashboard: 'ਡੈਸ਼ਬੋਰਡ', subjects: 'ਵਿਸ਼ੇ', lessons: 'ਪਾਠ', xp: 'XP', level: 'ਪੱਧਰ', streak: 'ਦਿਨ ਦੀ ਲਕੀਰ', logout: 'ਲੌਗਆਊਟ', chat: 'AI ਅਧਿਆਪਕ', leaderboard: 'ਲੀਡਰਬੋਰਡ', welcome: 'ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ' },
};

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [progress, setProgress] = useState<any[]>([]);
  const [lang, setLang] = useState('en');
  const router = useRouter();
  const t = LANG_LABELS[lang] || LANG_LABELS.en;

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setUser(d.user);
      setLang(d.user.language || 'en');
    });
    fetch('/api/progress').then(r => r.json()).then(d => {
      setProgress(d.progress || []);
    });
  }, [router]);

  if (!user) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const completedLessons = progress.filter(p => p.completed).length;
  const totalXp = user.xp || 0;

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-xl">📚</span>
            <span className="font-bold text-blue-700">ShikshaPath</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/chat" className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 transition">
              <MessageCircle className="w-4 h-4" /> {t.chat}
            </Link>
            <Link href="/leaderboard" className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 transition">
              <Trophy className="w-4 h-4" /> {t.leaderboard}
            </Link>
            <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-red-600 transition">
              <LogOut className="w-4 h-4" /> {t.logout}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{t.welcome}, {user.name}! 👋</h1>
          <p className="text-gray-500 mt-1">Continue your learning journey today.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 text-blue-600 mb-2"><Star className="w-5 h-5" /><span className="text-sm font-medium">{t.xp}</span></div>
            <div className="text-3xl font-bold">{totalXp}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 text-purple-600 mb-2"><Award className="w-5 h-5" /><span className="text-sm font-medium">{t.level}</span></div>
            <div className="text-3xl font-bold">{user.level}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 text-orange-600 mb-2"><Flame className="w-5 h-5" /><span className="text-sm font-medium">{t.streak}</span></div>
            <div className="text-3xl font-bold">{user.streak}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-2 text-green-600 mb-2"><BookOpen className="w-5 h-5" /><span className="text-sm font-medium">{t.lessons}</span></div>
            <div className="text-3xl font-bold">{completedLessons}</div>
          </div>
        </div>

        <h2 className="text-lg font-semibold mb-4">{t.subjects}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: 'mathematics', name: 'Mathematics', nameHi: 'गणित', namePa: 'ਗਣਿਤ', icon: 'Calculator', color: 'blue' },
            { id: 'science', name: 'Science', nameHi: 'विज्ञान', namePa: 'ਵਿਗਿਆਨ', icon: 'FlaskConical', color: 'green' },
            { id: 'english', name: 'English', nameHi: 'अंग्रेज़ी', namePa: 'ਅੰਗਰੇਜ਼ੀ', icon: 'BookOpen', color: 'purple' },
            { id: 'hindi', name: 'Hindi', nameHi: 'हिंदी', namePa: 'ਹਿੰਦੀ', icon: 'Languages', color: 'amber' },
            { id: 'social-studies', name: 'Social Studies', nameHi: 'सामाजिक विज्ञान', namePa: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ', icon: 'Globe', color: 'red' },
          ].map(s => {
            const Icon = ICONS[s.icon] || BookOpen;
            const colorMap: Record<string, string> = { blue: 'bg-blue-50 text-blue-600', green: 'bg-green-50 text-green-600', purple: 'bg-purple-50 text-purple-600', amber: 'bg-amber-50 text-amber-600', red: 'bg-red-50 text-red-600' };
            const subjectProgress = progress.filter(p => p.lesson?.subjectId === s.id && p.completed).length;
            return (
              <Link key={s.id} href={`/subjects/${s.id}`} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-md transition group">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorMap[s.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg">{lang === 'hi' ? s.nameHi : lang === 'pa' ? s.namePa : s.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{subjectProgress} lessons completed</p>
                <div className="mt-3 w-full bg-gray-100 rounded-full h-2">
                  <div className={`h-2 rounded-full bg-${s.color}-500 transition-all`} style={{ width: `${Math.min(100, (subjectProgress / 3) * 100)}%` }} />
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
