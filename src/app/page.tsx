import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📚</span>
          <span className="text-xl font-bold text-blue-700">ShikshaPath</span>
        </div>
        <div className="flex gap-3">
          <Link href="/login" className="px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 rounded-lg transition">Login</Link>
          <Link href="/register" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition">Get Started</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-16 pb-24">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
            Built for Rural India 🇮🇳
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Quality Education for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">
              Every Student
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            ShikshaPath brings AI-powered tutoring, gamified learning, and multilingual support 
            to rural schools. Works on low-end devices, supports Hindi, Punjabi, and English.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 text-lg">
              Start Learning Free
            </Link>
            <Link href="/login" className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border border-gray-200 hover:border-gray-300 transition text-lg">
              I am a Teacher
            </Link>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl mb-4">🤖</div>
            <h3 className="text-lg font-semibold mb-2">AI Tutor</h3>
            <p className="text-gray-600">Ask questions in Hindi, Punjabi or English and get instant explanations from our AI tutor.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl mb-4">🎮</div>
            <h3 className="text-lg font-semibold mb-2">Gamified Learning</h3>
            <p className="text-gray-600">Earn XP, unlock badges, and compete on leaderboards. Learning has never been this fun!</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-2xl mb-4">📱</div>
            <h3 className="text-lg font-semibold mb-2">Works Offline</h3>
            <p className="text-gray-600">Designed for low-bandwidth areas. Content loads fast on 2G networks and basic smartphones.</p>
          </div>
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

        <div className="mt-16 text-center text-gray-500 text-sm">
          <p>Smart India Hackathon 2025 — PS SIH25019</p>
          <p className="mt-1">Government of Punjab — Digital Learning Platform for Rural School Students</p>
        </div>
      </main>
    </div>
  );
}
