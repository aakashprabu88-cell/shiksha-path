import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-950 dark:via-gray-950 dark:to-gray-950 transition-colors">
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📚</span>
          <span className="text-xl font-bold text-blue-700 dark:text-blue-400">aakash.app</span>
        </div>
        <div className="flex gap-3">
          <Link href="/login" className="px-4 py-2 text-sm font-medium text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition">Login</Link>
          <Link href="/register" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition shadow-sm">Get Started</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-16 pb-24">
        <div className="text-center max-w-3xl mx-auto animate-fade-in">
          <div className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-medium mb-6">
            Built for Rural India 🇮🇳
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 leading-tight mb-6">
            Quality Education for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 dark:from-blue-400 dark:to-green-400">
              Every Student
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
            aakash.app brings AI-powered tutoring, gamified learning, and multilingual support
            to rural schools. Works on low-end devices, supports Hindi, Punjabi, and English.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 dark:shadow-blue-900/30 text-lg">
              Start Learning Free
            </Link>
            <Link href="/login" className="px-8 py-4 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 font-semibold rounded-xl border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition text-lg">
              I am a Teacher
            </Link>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-8">
          {[
            { emoji: '🤖', title: 'AI Tutor', desc: 'Ask questions in Hindi, Punjabi or English and get instant explanations from our AI tutor.', color: 'bg-blue-100 dark:bg-blue-900/30' },
            { emoji: '🎮', title: 'Gamified Learning', desc: 'Earn XP, unlock badges, and compete on leaderboards. Learning has never been this fun!', color: 'bg-green-100 dark:bg-green-900/30' },
            { emoji: '📱', title: 'Works Offline', desc: 'Designed for low-bandwidth areas. Content loads fast on 2G networks and basic smartphones.', color: 'bg-purple-100 dark:bg-purple-900/30' },
          ].map((f, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 card-hover transition-colors">
              <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center text-2xl mb-4`}>{f.emoji}</div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-10 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Impact Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
            <div><div className="text-4xl font-bold">28</div><div className="text-blue-100 mt-1">States Covered</div></div>
            <div><div className="text-4xl font-bold">5</div><div className="text-blue-100 mt-1">Languages</div></div>
            <div><div className="text-4xl font-bold">50K+</div><div className="text-blue-100 mt-1">Students Target</div></div>
            <div><div className="text-4xl font-bold">Free</div><div className="text-blue-100 mt-1">For Everyone</div></div>
          </div>
        </div>

        <div className="mt-16 text-center text-gray-500 dark:text-gray-500 text-sm">
          <p>Smart India Hackathon 2025 — PS SIH25019</p>
          <p className="mt-1">Government of Punjab — Digital Learning Platform for Rural School Students</p>
        </div>
      </main>
    </div>
  );
}
