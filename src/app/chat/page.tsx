'use client';
import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Send, Bot, User, Globe } from 'lucide-react';

export default function ChatPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState('en');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setLang(d.user.language || 'en');
    });
    fetch('/api/chat').then(r => r.json()).then(d => setMessages(d.messages || []));
  }, [router]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: msg }]);
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, language: lang }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch { }
    setLoading(false);
  }

  function renderMd(text: string) {
    return text.split('\n').map((line: string, i: number) => {
      if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-bold mt-2">{line.slice(2, -2)}</p>;
      if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc">{line.slice(2)}</li>;
      if (line.trim() === '') return <br key={i} />;
      const fmt = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code class="bg-gray-200 px-1 rounded text-sm">$1</code>');
      return <p key={i} className="mb-1" dangerouslySetInnerHTML={{ __html: fmt }} />;
    });
  }

  const langLabels: Record<string, string> = { en: 'English', hi: 'हिंदी', pa: 'ਪੰਜਾਬੀ' };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button onClick={() => setShowLangMenu(!showLangMenu)} className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 transition px-3 py-1.5 rounded-lg hover:bg-gray-100">
                <Globe className="w-4 h-4" /> {langLabels[lang]}
              </button>
              {showLangMenu && (
                <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50">
                  {Object.entries(langLabels).map(([code, label]) => (
                    <button key={code} onClick={() => { setLang(code); setShowLangMenu(false); }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-blue-50 ${lang === code ? 'text-blue-600 font-medium' : 'text-gray-700'}`}>{label}</button>
                  ))}
                </div>
              )}
            </div>
            <span className="font-bold text-blue-700 flex items-center gap-1.5"><Bot className="w-5 h-5" /> ShikshaBot</span>
          </div>
        </div>
      </nav>

      <div className="flex-1 overflow-y-auto max-w-3xl mx-auto w-full px-4 py-6">
        {messages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🤖</div>
            <h2 className="text-xl font-bold mb-2">Hello! I am ShikshaBot</h2>
            <p className="text-gray-500 mb-6">Ask me anything about Mathematics, Science, English, Hindi or Social Studies!</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {['What is photosynthesis?', 'Tell me about prime numbers', 'Explain Newton\'s laws', 'What are tenses?'].map(q => (
                <button key={q} onClick={() => setInput(q)} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-sm hover:bg-blue-100 transition">{q}</button>
              ))}
            </div>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 mb-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'assistant' && <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0"><Bot className="w-4 h-4 text-blue-600" /></div>}
            <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-md' : 'bg-white border border-gray-100 rounded-bl-md'}`}>
              <div className={`text-sm leading-relaxed ${msg.role === 'user' ? 'text-white' : 'text-gray-700'}`}>
                {msg.role === 'assistant' ? renderMd(msg.content) : msg.content}
              </div>
            </div>
            {msg.role === 'user' && <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0"><User className="w-4 h-4 text-gray-600" /></div>}
          </div>
        ))}
        
        {loading && (
          <div className="flex gap-3 mb-4">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0"><Bot className="w-4 h-4 text-blue-600" /></div>
            <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-bl-md">
              <div className="flex gap-1"><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'0ms'}} /><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'150ms'}} /><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'300ms'}} /></div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-gray-100 bg-white px-4 py-3">
        <div className="max-w-3xl mx-auto flex gap-2">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Ask a question..." className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm" />
          <button onClick={sendMessage} disabled={loading || !input.trim()} className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:opacity-50">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
