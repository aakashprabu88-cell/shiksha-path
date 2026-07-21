'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Award, Star, BookOpen, Trophy, Download, Share2 } from 'lucide-react';

const LANG: Record<string, Record<string, string>> = {
  en: { title: 'Learning Certificate', subtitle: 'Your learning journey summary', name: 'Student', xp: 'Total XP', level: 'Level', lessons: 'Lessons Completed', badges: 'Badges Earned', streak: 'Best Streak', download: 'Download Certificate', share: 'Share Progress', back: 'Dashboard', issuedBy: 'Issued by aakash.app', date: 'Date', verified: 'Verified ✓', rank: 'Leaderboard Rank' },
  hi: { title: 'सीखने का प्रमाणपत्र', subtitle: 'आपकी सीखने की यात्रा का सारांश', name: 'छात्र', xp: 'कुल XP', level: 'स्तर', lessons: 'पाठ पूरे', badges: 'बैज अर्जित', streak: 'सर्वश्रेष्ठ स्ट्रीक', download: 'प्रमाणपत्र डाउनलोड करें', share: 'प्रगति साझा करें', back: 'डैशबोर्ड', issuedBy: 'aakash.app द्वारा जारी', date: 'तिथि', verified: 'सत्यापित ✓', rank: 'लीडरबोर्ड रैंक' },
  pa: { title: 'ਸਿੱਖਣ ਦਾ ਸਰਟੀਫਿਕੇਟ', subtitle: 'ਤੁਹਾਡੀ ਸਿੱਖਣ ਦੀ ਯਾਤਰਾ ਦਾ ਸਾਰ', name: 'ਵਿਦਿਆਰਥੀ', xp: 'ਕੁੱਲ XP', level: 'ਪੱਧਰ', lessons: 'ਪਾਠ ਪੂਰੇ', badges: 'ਬੈਜ ਕਮਾਏ', streak: 'ਸਭ ਤੋਂ ਵਧੀਆ ਸਟ੍ਰੀਕ', download: 'ਸਰਟੀਫਿਕੇਟ ਡਾਊਨਲੋਡ ਕਰੋ', share: 'ਪ੍ਰਗਤੀ ਸਾਂਝੀ ਕਰੋ', back: 'ਡੈਸ਼ਬੋਰਡ', issuedBy: 'aakash.app ਦੁਆਰਾ ਜਾਰੀ', date: 'ਮਿਤੀ', verified: 'ਤਸਦੀਕ ਸ਼ੁਦਾ ✓', rank: 'ਲੀਡਰਬੋਰਡ ਰੈਂਕ' },
};

export default function CertificatePage() {
  const [user, setUser] = useState<any>(null);
  const [progress, setProgress] = useState<any[]>([]);
  const [badges, setBadges] = useState<any[]>([]);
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

  const completedLessons = progress.filter(p => p.completed).length;
  const totalBadges = user.badges?.length || 0;
  const today = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

  function shareProgress() {
    const text = `🎓 I'm learning on aakash.app!\n\n⭐ ${user.xp} XP | 📚 ${completedLessons} Lessons | 🔥 ${user.streak} Day Streak | 🏆 Level ${user.level}\n\nJoin me: https://shiksha-path.vercel.app`;
    if (navigator.share) {
      navigator.share({ title: 'My aakash.app Progress', text });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      alert('Progress copied to clipboard!');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">{t.back}</span>
          </Link>
          <span className="font-bold text-lg">🏅 {t.title}</span>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
        <div className="bg-white dark:bg-gray-900 rounded-3xl border-2 border-blue-200 dark:border-blue-800 overflow-hidden shadow-lg transition-colors">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center text-white">
            <div className="text-5xl mb-3">🎓</div>
            <h1 className="text-2xl font-bold">aakash.app</h1>
            <p className="text-blue-100 text-sm mt-1">Certificate of Learning Achievement</p>
          </div>

          <div className="p-8 text-center">
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">{t.issuedBy}</p>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">{user.name}</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{t.date}: {today}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: Star, value: user.xp, label: t.xp, color: 'text-blue-600 dark:text-blue-400' },
                { icon: Trophy, value: user.level, label: t.level, color: 'text-purple-600 dark:text-purple-400' },
                { icon: BookOpen, value: completedLessons, label: t.lessons, color: 'text-green-600 dark:text-green-400' },
                { icon: Award, value: totalBadges, label: t.badges, color: 'text-amber-600 dark:text-amber-400' },
              ].map((s, i) => (
                <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                  <s.icon className={`w-6 h-6 mx-auto mb-2 ${s.color}`} />
                  <div className="text-2xl font-bold">{s.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 mb-6 border border-green-200 dark:border-green-800">
              <p className="text-green-700 dark:text-green-400 font-semibold text-sm">{t.verified}</p>
              <p className="text-green-600 dark:text-green-500 text-xs mt-1">ID: {user.id.slice(0, 8).toUpperCase()}</p>
            </div>

            <div className="flex gap-3 justify-center">
              <button onClick={shareProgress} className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition flex items-center gap-2">
                <Share2 className="w-4 h-4" /> {t.share}
              </button>
              <Link href="/leaderboard" className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center gap-2">
                <Trophy className="w-4 h-4" /> {t.rank}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
