'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, Calculator, FlaskConical, Languages, Globe, Trophy, Flame, Star, Award, LogOut, MessageCircle, BarChart3, Moon, Sun, Library, Briefcase, Zap, Medal, Target } from 'lucide-react';

const ICONS: Record<string, any> = { Calculator, FlaskConical, BookOpen, Languages, Globe };

const LANG_LABELS: Record<string, Record<string, string>> = {
  en: { dashboard: 'Dashboard', subjects: 'Subjects', lessons: 'Lessons', xp: 'XP', level: 'Level', streak: 'Day Streak', logout: 'Logout', chat: 'AI Tutor', leaderboard: 'Leaderboard', analytics: 'Analytics', resources: 'Resources', careers: 'Careers', dailyChallenge: 'Daily Quiz', certificate: 'Certificate', badges: 'Badges', studyPlan: 'Study Plan', welcome: 'Welcome back', darkMode: 'Dark Mode' },
  hi: { dashboard: 'डैशबोर्ड', subjects: 'विषय', lessons: 'पाठ', xp: 'XP', level: 'स्तर', streak: 'दिन की लकीर', logout: 'लॉगआउट', chat: 'AI शिक्षक', leaderboard: 'लीडरबोर्ड', analytics: 'विश्लेषण', resources: 'संसाधन', careers: 'अवसर', dailyChallenge: 'दैनिक क्विज़', certificate: 'प्रमाणपत्र', badges: 'बैज', studyPlan: 'अध्ययन योजना', welcome: 'वापस स्वागत है', darkMode: 'डार्क मोड' },
  pa: { dashboard: 'ਡੈਸ਼ਬੋਰਡ', subjects: 'ਵਿਸ਼ੇ', lessons: 'ਪਾਠ', xp: 'XP', level: 'ਪੱਧਰ', streak: 'ਦਿਨ ਦੀ ਲਕੀਰ', logout: 'ਲੌਗਆਊਟ', chat: 'AI ਅਧਿਆਪਕ', leaderboard: 'ਲੀਡਰਬੋਰਡ', analytics: 'ਵਿਸ਼ਲੇਸ਼ਣ', resources: 'ਸਰੋਤ', careers: 'ਮੌਕੇ', dailyChallenge: 'ਰੋਜ਼ਾਨਾ ਕੁਇਜ਼', certificate: 'ਸਰਟੀਫਿਕੇਟ', badges: 'ਬੈਜ', studyPlan: 'ਪੜ੍ਹਾਈ ਯੋਜਨਾ', welcome: 'ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ', darkMode: 'ਡਾਰਕ ਮੋਡ' },
};

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [progress, setProgress] = useState<any[]>([]);
  const [lang, setLang] = useState('en');
  const [dark, setDark] = useState(false);
  const router = useRouter();
  const t = LANG_LABELS[lang] || LANG_LABELS.en;

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-xl">📚</span>
            <span className="font-bold text-blue-700 dark:text-blue-400">aakash.app</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/chat" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <MessageCircle className="w-4 h-4" /> <span className="hidden sm:inline">{t.chat}</span>
            </Link>
            <Link href="/analytics" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <BarChart3 className="w-4 h-4" /> <span className="hidden sm:inline">{t.analytics}</span>
            </Link>
            <Link href="/resources" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <Library className="w-4 h-4" /> <span className="hidden sm:inline">{t.resources}</span>
            </Link>
            <Link href="/careers" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <Briefcase className="w-4 h-4" /> <span className="hidden sm:inline">{t.careers}</span>
            </Link>
            <Link href="/daily-challenge" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <Zap className="w-4 h-4" /> <span className="hidden sm:inline">{t.dailyChallenge}</span>
            </Link>
            <Link href="/leaderboard" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <Trophy className="w-4 h-4" /> <span className="hidden sm:inline">{t.leaderboard}</span>
            </Link>
            <Link href="/certificate" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <Medal className="w-4 h-4" /> <span className="hidden sm:inline">{t.certificate}</span>
            </Link>
            <Link href="/badges" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <Award className="w-4 h-4" /> <span className="hidden sm:inline">{t.badges}</span>
            </Link>
            <Link href="/study-plan" className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
              <Target className="w-4 h-4" /> <span className="hidden sm:inline">{t.studyPlan}</span>
            </Link>
            <button onClick={toggleDark} className="p-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" title={t.darkMode} aria-label="Toggle dark mode">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={logout} className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{t.welcome}, {user.name}! 👋</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Continue your learning journey today.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Star, label: t.xp, value: totalXp, color: 'text-blue-600 dark:text-blue-400' },
            { icon: Award, label: t.level, value: user.level, color: 'text-purple-600 dark:text-purple-400' },
            { icon: Flame, label: t.streak, value: user.streak, color: 'text-orange-600 dark:text-orange-400' },
            { icon: BookOpen, label: t.lessons, value: completedLessons, color: 'text-green-600 dark:text-green-400' },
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
            const colorMap: Record<string, string> = { blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400', green: 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400', purple: 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400', amber: 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400', red: 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400' };
            const subjectProgress = progress.filter(p => p.lesson?.subjectId === s.id && p.completed).length;
            return (
              <Link key={s.id} href={`/subjects/${s.id}`} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 card-hover group transition-colors">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorMap[s.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg">{lang === 'hi' ? s.nameHi : lang === 'pa' ? s.namePa : s.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subjectProgress} lessons completed</p>
                <div className="mt-3 w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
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
