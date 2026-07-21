'use client';
import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Search, Filter, BookOpen, Video, FileText, Wrench, PenTool, GraduationCap, Globe } from 'lucide-react';
import { LEARNING_RESOURCES, TYPE_LABELS, PLATFORM_ICONS, type LearningResource } from '@/lib/resources-data';

const TYPE_ICONS: Record<string, any> = { video: Video, course: GraduationCap, textbook: FileText, practice: PenTool, article: BookOpen, tool: Wrench };
const LANG: Record<string, Record<string, string>> = {
  en: { title: 'Free Learning Resources', subtitle: 'Direct links to the best free educational content online', filterAll: 'All', filterSubject: 'Subject', filterType: 'Type', filterDifficulty: 'Level', beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', openResource: 'Open Resource', free: 'FREE', resources: 'resources found' },
  hi: { title: 'मुफ्त शिक्षण संसाधन', subtitle: 'ऑनलाइन सबसे अच्छी मुफ्त शैक्षिक सामग्री के सीधे लिंक', filterAll: 'सभी', filterSubject: 'विषय', filterType: 'प्रकार', filterDifficulty: 'स्तर', beginner: 'शुरुआती', intermediate: 'मध्यम', advanced: 'उन्नत', openResource: 'संसाधन खोलें', free: 'मुफ्त', resources: 'संसाधन मिले' },
  pa: { title: 'ਮੁਫ਼ਤ ਸਿੱਖਣ ਦੇ ਸਰੋਤ', subtitle: 'ਔਨਲਾਈਨ ਸਭ ਤੋਂ ਵਧੀਆ ਮੁਫ਼ਤ ਸਿੱਖਿਆ ਸਮੱਗਰੀ ਦੇ ਸਿੱਧੇ ਲਿੰਕ', filterAll: 'ਸਾਰੇ', filterSubject: 'ਵਿਸ਼ਾ', filterType: 'ਕਿਸਮ', filterDifficulty: 'ਪੱਧਰ', beginner: 'ਸ਼ੁਰੂਆਤੀ', intermediate: 'ਦਰਮਿਆਨਾ', advanced: 'ਉੱਨਤ', openResource: 'ਸਰੋਤ ਖੋਲ੍ਹੋ', free: 'ਮੁਫ਼ਤ', resources: 'ਸਰੋਤ ਮਿਲੇ' },
};
const SUBJECTS = ['all', 'mathematics', 'science', 'english', 'hindi', 'social-studies', 'coding'];
const SUBJECT_LABELS: Record<string, Record<string, string>> = {
  en: { all: 'All', mathematics: 'Mathematics', science: 'Science', english: 'English', hindi: 'Hindi', 'social-studies': 'Social Studies', coding: 'Digital Skills' },
  hi: { all: 'सभी', mathematics: 'गणित', science: 'विज्ञान', english: 'अंग्रेज़ी', hindi: 'हिंदी', 'social-studies': 'सामाजिक विज्ञान', coding: 'डिजिटल कौशल' },
  pa: { all: 'ਸਾਰੇ', mathematics: 'ਗਣਿਤ', science: 'ਵਿਗਿਆਨ', english: 'ਅੰਗਰੇਜ਼ੀ', hindi: 'ਹਿੰਦੀ', 'social-studies': 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ', coding: 'ਡਿਜੀਟਲ ਹੁਨਰ' },
};

export default function ResourcesPage() {
  const [user, setUser] = useState<any>(null);
  const [lang, setLang] = useState('en');
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const router = useRouter();
  const t = LANG[lang] || LANG.en;

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setUser(d.user);
      setLang(d.user.language || 'en');
    });
  }, [router]);

  const filtered = useMemo(() => {
    return LEARNING_RESOURCES.filter(r => {
      if (subjectFilter !== 'all' && r.subject !== subjectFilter) return false;
      if (typeFilter !== 'all' && r.type !== typeFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.platform.toLowerCase().includes(q);
      }
      return true;
    });
  }, [subjectFilter, typeFilter, search]);

  if (!user) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <span className="font-bold text-lg">📚 {t.title}</span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{t.title}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{t.subtitle}</p>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search resources..." className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 dark:text-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select value={subjectFilter} onChange={e => setSubjectFilter(e.target.value)} className="px-3 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 dark:text-gray-100 text-sm outline-none" aria-label="Filter by subject">
              {SUBJECTS.map(s => <option key={s} value={s}>{SUBJECT_LABELS[lang]?.[s] || s}</option>)}
            </select>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="px-3 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 dark:text-gray-100 text-sm outline-none" aria-label="Filter by type">
              <option value="all">{t.filterAll}</option>
              {Object.keys(TYPE_LABELS.en).map(tp => <option key={tp} value={tp}>{TYPE_LABELS[lang]?.[tp] || tp}</option>)}
            </select>
          </div>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{filtered.length} {t.resources}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((resource, i) => {
            const Icon = TYPE_ICONS[resource.type] || BookOpen;
            return (
              <a key={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer" className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 card-hover group transition-colors block" style={{ animationDelay: `${i * 30}ms` }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{PLATFORM_ICONS[resource.platform] || '🌐'}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{resource.platform}</span>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${resource.free ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>{t.free}</span>
                </div>
                <h3 className="font-semibold mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">{lang === 'hi' ? resource.titleHi : lang === 'pa' ? resource.titlePa : resource.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{lang === 'hi' ? resource.descriptionHi : lang === 'pa' ? resource.descriptionPa : resource.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full">{TYPE_LABELS[lang]?.[resource.type] || resource.type}</span>
                    <span className="text-xs bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 px-2 py-0.5 rounded-full">{SUBJECT_LABELS[lang]?.[resource.subject] || resource.subject}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition" />
                </div>
              </a>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500 dark:text-gray-400">
            <div className="text-4xl mb-3">🔍</div>
            <p>No resources found. Try adjusting your filters.</p>
          </div>
        )}
      </main>
    </div>
  );
}
