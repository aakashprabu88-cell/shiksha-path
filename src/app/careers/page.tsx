'use client';
import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Briefcase, MapPin, Clock, IndianRupee, ExternalLink, Bell, BellOff, CheckCircle, Filter, Calendar } from 'lucide-react';
import { JOB_LISTINGS, TYPE_LABELS, type JobListing } from '@/lib/resources-data';

const TYPE_COLORS: Record<string, string> = { internship: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400', scholarship: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400', competition: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400', 'full-time': 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400', 'part-time': 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' };

const LANG: Record<string, Record<string, string>> = {
  en: { title: 'Opportunities Hub', subtitle: 'Scholarships, internships, competitions & jobs for students', subscribe: 'Get Email Alerts', subscribed: 'Alerts Active', unsubscribed: 'Subscribe to get notified about new opportunities', emailPlaceholder: 'your@email.com', filterAll: 'All', deadline: 'Deadline', stipend: 'Stipend/Prize', apply: 'Apply Now', daysLeft: 'days left', expired: 'Expired', openSoon: 'Opening Soon', type: 'Type', subjects: 'Skills Needed', requirements: 'Requirements' },
  hi: { title: 'अवसर केंद्र', subtitle: 'छात्रों के लिए छात्रवृत्ति, इंटर्नशिप, प्रतियोगिताएं और नौकरियां', subscribe: 'ईमेल अलर्ट पाएं', subscribed: 'अलर्ट सक्रिय', unsubscribed: 'नए अवसरों की सूचना के लिए सदस्यता लें', emailPlaceholder: 'आपका@email.com', filterAll: 'सभी', deadline: 'अंतिम तिथि', stipend: 'वेतन/पुरस्कार', apply: 'अभी आवेदन करें', daysLeft: 'दिन शेष', expired: 'समाप्त', openSoon: 'जल्द खुलेगा', type: 'प्रकार', subjects: 'आवश्यक कौशल', requirements: 'आवश्यकताएं' },
  pa: { title: 'ਮੌਕੇ ਕੇਂਦਰ', subtitle: 'ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਛਾਤਰਵ੃ਤੀਆਂ, ਇੰਟਰਨਸ਼ਿਪਾਂ, ਮੁਕਾਬਲੇ ਅਤੇ ਨੌਕਰੀਆਂ', subscribe: 'ਈਮੇਲ ਅਲਰਟ ਪ੍ਰਾਪਤ ਕਰੋ', subscribed: 'ਅਲਰਟ ਸਰਗਰਮ', unsubscribed: 'ਨਵੇਂ ਮੌਕਿਆਂ ਦੀ ਜਾਣਕਾਰੀ ਲਈ ਸਬਸਕ੍ਰਾਈਬ ਕਰੋ', emailPlaceholder: 'ਤੁਹਾਡਾ@email.com', filterAll: 'ਸਾਰੇ', deadline: 'ਅੰਤਿਮ ਤਾਰੀਖ', stipend: 'ਤਨਖ਼ਾਹ/ਇਨਾਮ', apply: 'ਹੁਣੇ ਅਰਜ਼ੀ ਕਰੋ', daysLeft: 'ਦਿਨ ਬਾਕੀ', expired: 'ਸਮਾਪਤ', openSoon: 'ਜਲਦ ਖੁੱਲੇਗਾ', type: 'ਕਿਸਮ', subjects: 'ਲੋੜੀਂਦੇ ਹੁਨਰ', requirements: 'ਲੋੜਾਂ' },
};

export default function CareersPage() {
  const [user, setUser] = useState<any>(null);
  const [lang, setLang] = useState('en');
  const [typeFilter, setTypeFilter] = useState('all');
  const [subscribed, setSubscribed] = useState(false);
  const [subEmail, setSubEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');
  const router = useRouter();
  const t = LANG[lang] || LANG.en;

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setUser(d.user);
      setLang(d.user.language || 'en');
      setSubEmail(d.user.email || '');
    });
    const saved = localStorage.getItem('aakash_job_alert');
    if (saved) { setSubscribed(true); setSubscribedEmail(saved); }
  }, [router]);

  const now = new Date();

  const filtered = useMemo(() => {
    return JOB_LISTINGS.filter(j => {
      if (typeFilter !== 'all' && j.type !== typeFilter) return false;
      return true;
    }).sort((a, b) => a.deadlineDate.getTime() - b.deadlineDate.getTime());
  }, [typeFilter]);

  function subscribe() {
    if (!subEmail) return;
    localStorage.setItem('aakash_job_alert', subEmail);
    setSubscribed(true);
    setSubscribedEmail(subEmail);
  }

  function unsubscribe() {
    localStorage.removeItem('aakash_job_alert');
    setSubscribed(false);
    setSubscribedEmail('');
  }

  if (!user) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const types = ['all', 'scholarship', 'internship', 'competition', 'full-time'];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <span className="font-bold text-lg">💼 {t.title}</span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{t.title}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{t.subtitle}</p>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                {subscribed ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
                {subscribed ? t.subscribed : t.subscribe}
              </h3>
              <p className="text-blue-100 text-sm">{t.unsubscribed}</p>
              {subscribed && <p className="text-sm mt-1 text-blue-200">Sending alerts to: {subscribedEmail}</p>}
            </div>
            {subscribed ? (
              <button onClick={unsubscribe} className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-medium transition">
                Unsubscribe
              </button>
            ) : (
              <div className="flex gap-2 w-full md:w-auto">
                <input value={subEmail} onChange={e => setSubEmail(e.target.value)} type="email" placeholder={t.emailPlaceholder} className="flex-1 md:w-60 px-4 py-2 rounded-xl text-gray-900 text-sm outline-none" />
                <button onClick={subscribe} className="px-4 py-2 bg-white text-blue-600 font-semibold rounded-xl text-sm hover:bg-blue-50 transition">
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {types.map(tp => (
            <button key={tp} onClick={() => setTypeFilter(tp)} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition ${typeFilter === tp ? 'bg-blue-600 text-white' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-blue-300'}`}>
              {tp === 'all' ? t.filterAll : TYPE_LABELS[lang]?.[tp] || tp}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((job, i) => {
            const daysLeft = Math.ceil((job.deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
            const isExpired = daysLeft < 0;
            const isUrgent = daysLeft >= 0 && daysLeft <= 14;

            return (
              <div key={job.id} className={`bg-white dark:bg-gray-900 p-6 rounded-2xl border transition-colors ${isExpired ? 'border-gray-200 dark:border-gray-800 opacity-60' : isUrgent ? 'border-orange-200 dark:border-orange-800' : 'border-gray-100 dark:border-gray-800'} card-hover`} style={{ animationDelay: `${i * 50}ms` }}>
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${TYPE_COLORS[job.type] || 'bg-gray-100 text-gray-600'}`}>
                        {TYPE_LABELS[lang]?.[job.type] || job.type}
                      </span>
                      {isExpired ? (
                        <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2.5 py-0.5 rounded-full">{t.expired}</span>
                      ) : isUrgent ? (
                        <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {daysLeft} {t.daysLeft}
                        </span>
                      ) : (
                        <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {daysLeft} {t.daysLeft}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold mb-1">{job.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{job.company} • <MapPin className="inline w-3 h-3" /> {job.location}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{job.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {job.requirements.map((req, ri) => (
                        <span key={ri} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">✓ {req}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1"><IndianRupee className="w-3.5 h-3.5" /> {job.stipend}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {t.deadline}: {job.deadline}</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <a href={job.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition ${isExpired ? 'bg-gray-200 dark:bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'}`}>
                      {t.apply} <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-white text-center">
          <h3 className="text-xl font-bold mb-2">🎯 More opportunities coming soon!</h3>
          <p className="text-green-100 text-sm mb-4">We regularly update this page with new scholarships, internships, and competitions for Indian students.</p>
          <p className="text-green-100 text-sm">Subscribe to email alerts so you never miss a deadline.</p>
        </div>
      </main>
    </div>
  );
}
