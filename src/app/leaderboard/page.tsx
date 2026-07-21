'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Trophy, Flame, Star, Award, TrendingUp, Calendar } from 'lucide-react';

const LANG: Record<string, Record<string, string>> = {
  en: { title: 'Leaderboard', subtitle: 'Students who earn the most XP rise to the top!', you: 'You', xp: 'XP', streak: 'day streak', badges: 'badges', weekly: 'This Week', allTime: 'All Time', rank: 'Rank' },
  hi: { title: 'लीडरबोर्ड', subtitle: 'जो सबसे ज्यादा XP कमाते हैं वे शीर्ष पर पहुंचते हैं!', you: 'आप', xp: 'XP', streak: 'दिन की लकीर', badges: 'बैज', weekly: 'इस सप्ताह', allTime: 'सभी समय', rank: 'रैंक' },
  pa: { title: 'ਲੀਡਰਬੋਰਡ', subtitle: 'ਜੋ ਸਭ ਤੋਂ ਵੱਧ XP ਕਮਾਉਂਦੇ ਹਨ ਉਹ ਸਿਖਰ ਤੇ ਪਹੁੰਚਦੇ ਹਨ!', you: 'ਤੁਸੀਂ', xp: 'XP', streak: 'ਦਿਨ ਦੀ ਲਕੀਰ', badges: 'ਬੈਜ', weekly: 'ਇਸ ਹਫ਼ਤੇ', allTime: 'ਸਾਰਾ ਸਮਾਂ', rank: 'ਰੈਂਕ' },
};

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [lang, setLang] = useState('en');
  const [tab, setTab] = useState<'allTime' | 'weekly'>('allTime');
  const router = useRouter();
  const t = LANG[lang] || LANG.en;

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setCurrentUser(d.user);
      setLang(d.user.language || 'en');
    });
    fetch('/api/leaderboard').then(r => r.json()).then(d => setLeaderboard(d.leaderboard || []));
  }, [router]);

  const medals = ['🥇', '🥈', '🥉'];
  const rankColors = ['bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800', 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700', 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800'];

  const sorted = [...leaderboard].sort((a, b) => tab === 'weekly' ? (b.xp - b._prevXp || b.xp) - (a.xp - a._prevXp || a.xp) : b.xp - a.xp);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <span className="font-bold text-lg flex items-center gap-2"><Trophy className="w-5 h-5 text-yellow-500" /> {t.title}</span>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 text-white mb-6">
          <h2 className="text-xl font-bold mb-1">🏆 {t.title}</h2>
          <p className="text-yellow-100 text-sm">{t.subtitle}</p>
        </div>

        <div className="flex gap-2 mb-6">
          <button onClick={() => setTab('allTime')} className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-1.5 ${tab === 'allTime' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'}`}>
            <Trophy className="w-4 h-4" /> {t.allTime}
          </button>
          <button onClick={() => setTab('weekly')} className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-1.5 ${tab === 'weekly' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'}`}>
            <Calendar className="w-4 h-4" /> {t.weekly}
          </button>
        </div>

        <div className="space-y-3">
          {sorted.map((entry, idx) => (
            <div key={entry.id} className={`flex items-center gap-4 p-4 rounded-2xl border transition animate-slide-up ${idx < 3 ? rankColors[idx] : 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800'} ${entry.id === currentUser?.id ? 'ring-2 ring-blue-500 dark:ring-blue-400' : ''}`} style={{ animationDelay: `${idx * 50}ms` }}>
              <div className="w-10 text-center text-xl font-bold">
                {idx < 3 ? medals[idx] : <span className="text-gray-500 dark:text-gray-400 text-sm">#{idx + 1}</span>}
              </div>
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center font-bold text-blue-600 dark:text-blue-400">
                {entry.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="font-semibold">
                  {entry.name}
                  {entry.id === currentUser?.id && <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full ml-2">{t.you}</span>}
                </div>
                <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><Star className="w-3 h-3" /> Lv.{entry.level}</span>
                  <span className="flex items-center gap-1"><Flame className="w-3 h-3" /> {entry.streak}d</span>
                  {entry.badgeCount !== undefined && <span className="flex items-center gap-1"><Award className="w-3 h-3" /> {entry.badgeCount}</span>}
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{entry.xp}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{t.xp}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
