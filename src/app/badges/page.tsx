'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Award, Lock, CheckCircle, Sparkles } from 'lucide-react';

const LANG: Record<string, Record<string, string>> = {
  en: { title: 'My Badges', subtitle: 'Collect them all by learning and completing challenges', earned: 'Earned', locked: 'Locked', progress: 'Progress', of: 'of', badges: 'badges earned', keepLearning: 'Keep learning to unlock more!', allEarned: 'All badges earned!', congrats: 'Congratulations!' },
  hi: { title: 'मेरे बैज', subtitle: 'सीखकर और चुनौतियां पूरी करके सभी इकट्ठा करें', earned: 'अर्जित', locked: 'बंद', progress: 'प्रगति', of: '/', badges: 'बैज अर्जित', keepLearning: 'और अनलॉक करने के लिए सीखते रहें!', allEarned: 'सभी बैज अर्जित!', congrats: 'बधाई हो!' },
  pa: { title: 'ਮੇਰੇ ਬੈਜ', subtitle: 'ਸਿੱਖ ਕੇ ਅਤੇ ਚੁਣੌਤੀਆਂ ਪੂਰੀ ਕਰ ਕੇ ਸਾਰੇ ਇਕੱਠੇ ਕਰੋ', earned: 'ਕਮਾਏ', locked: 'ਬੰਦ', progress: 'ਤਰੱਕੀ', of: '/', badges: 'ਬੈਜ ਕਮਾਏ', keepLearning: 'ਹੋਰ ਅਨਲੌਕ ਕਰਨ ਲਈ ਸਿੱਖਦੇ ਰਹੋ!', allEarned: 'ਸਾਰੇ ਬੈਜ ਕਮਾਏ!', congrats: 'ਵਧਾਈਆਂ!' },
};

export default function BadgesPage() {
  const [user, setUser] = useState<any>(null);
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
    fetch('/api/badges').then(r => r.json()).then(d => setBadges(d.badges || []));
  }, [router]);

  if (!user) return <div className="min-h-screen flex items-center justify-center dark:bg-gray-950"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const earned = badges.filter(b => b.earned);
  const locked = badges.filter(b => !b.earned);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <span className="font-bold text-lg flex items-center gap-2"><Award className="w-5 h-5 text-amber-500" /> {t.title}</span>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-6 text-white mb-8">
          <h2 className="text-xl font-bold mb-1 flex items-center gap-2"><Sparkles className="w-5 h-5" /> {t.title}</h2>
          <p className="text-amber-100 text-sm">{t.subtitle}</p>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-3xl font-bold">{earned.length}</span>
            <span className="text-amber-100 text-sm">{t.of} {badges.length} {t.badges}</span>
          </div>
          <div className="mt-2 w-full bg-white/20 rounded-full h-2">
            <div className="h-2 rounded-full bg-white transition-all duration-500" style={{ width: `${badges.length > 0 ? (earned.length / badges.length) * 100 : 0}%` }} />
          </div>
        </div>

        {earned.length > 0 && (
          <div className="mb-8">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" /> {t.earned} ({earned.length})
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {earned.map((badge, i) => (
                <div key={badge.id} className="bg-white dark:bg-gray-900 p-5 rounded-2xl border-2 border-green-200 dark:border-green-800 text-center card-hover transition-colors animate-scale-in" style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <h4 className="font-semibold text-sm">{lang === 'hi' ? badge.nameHi : lang === 'pa' ? badge.namePa : badge.name}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{lang === 'hi' ? badge.description : badge.description}</p>
                  <div className="mt-2 text-xs text-green-600 dark:text-green-400 font-medium">✓ {t.earned}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {locked.length > 0 && (
          <div>
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-gray-400" /> {t.locked} ({locked.length})
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {locked.map((badge, i) => (
                <div key={badge.id} className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 text-center opacity-60 transition-colors" style={{ animationDelay: `${i * 50}ms` }}>
                  <div className="text-4xl mb-2 grayscale">{badge.icon}</div>
                  <h4 className="font-semibold text-sm">{lang === 'hi' ? badge.nameHi : lang === 'pa' ? badge.namePa : badge.name}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{badge.description}</p>
                  <div className="mt-2 text-xs text-gray-400 font-medium flex items-center justify-center gap-1"><Lock className="w-3 h-3" /> {t.locked}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {badges.length === 0 && (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400">
            <div className="text-4xl mb-3">🏅</div>
            <p>Loading badges...</p>
          </div>
        )}
      </main>
    </div>
  );
}
