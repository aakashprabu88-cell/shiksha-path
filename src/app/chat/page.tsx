'use client';
import { useEffect, useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Send, Bot, User, Globe, Mic, MicOff, Volume2, Trash2 } from 'lucide-react';

export default function ChatPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState('en');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [speaking, setSpeaking] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) return router.push('/login');
      setLang(d.user.language || 'en');
    });
    fetch('/api/chat').then(r => r.json()).then(d => setMessages(d.messages || []));

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US';
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => prev ? prev + ' ' + transcript : transcript);
        setIsRecording(false);
      };
      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);
      recognitionRef.current = recognition;
    }
  }, [router]);

  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US';
    }
  }, [lang]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const toggleRecording = useCallback(() => {
    if (!recognitionRef.current) return;
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      recognitionRef.current.start();
      setIsRecording(true);
    }
  }, [isRecording]);

  const speakText = useCallback((text: string, index: number) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (speaking === index) { setSpeaking(null); return; }
    const clean = text.replace(/[*#\-\n]/g, ' ').replace(/\s+/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'pa' ? 'pa-IN' : 'en-US';
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(null);
    setSpeaking(index);
    window.speechSynthesis.speak(utterance);
  }, [lang, speaking]);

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

  async function clearChat() {
    if (!confirm('Clear all chat messages?')) return;
    await fetch('/api/chat', { method: 'DELETE' });
    setMessages([]);
  }

  function renderMd(text: string) {
    return text.split('\n').map((line: string, i: number) => {
      if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-bold mt-2">{line.slice(2, -2)}</p>;
      if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc">{line.slice(2)}</li>;
      if (line.trim() === '') return <br key={i} />;
      const fmt = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code class="bg-gray-200 dark:bg-gray-700 px-1 rounded text-sm">$1</code>');
      return <p key={i} className="mb-1" dangerouslySetInnerHTML={{ __html: fmt }} />;
    });
  }

  const langLabels: Record<string, string> = { en: 'English', hi: 'हिंदी', pa: 'ਪੰਜਾਬੀ' };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col transition-colors">
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition">
            <ArrowLeft className="w-5 h-5" /> <span className="text-sm">Dashboard</span>
          </Link>
          <div className="flex items-center gap-3">
            {messages.length > 0 && (
              <button onClick={clearChat} className="text-gray-400 hover:text-red-500 transition p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" title="Clear chat">
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <div className="relative">
              <button onClick={() => setShowLangMenu(!showLangMenu)} className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <Globe className="w-4 h-4" /> {langLabels[lang]}
              </button>
              {showLangMenu && (
                <div className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg py-1 z-50">
                  {Object.entries(langLabels).map(([code, label]) => (
                    <button key={code} onClick={() => { setLang(code); setShowLangMenu(false); }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-blue-50 dark:hover:bg-gray-700 ${lang === code ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-700 dark:text-gray-300'}`}>{label}</button>
                  ))}
                </div>
              )}
            </div>
            <span className="font-bold text-blue-700 dark:text-blue-400 flex items-center gap-1.5"><Bot className="w-5 h-5" /> AakashBot</span>
          </div>
        </div>
      </nav>

      <div className="flex-1 overflow-y-auto max-w-3xl mx-auto w-full px-4 py-6">
        {messages.length === 0 && (
          <div className="text-center py-12 animate-fade-in">
            <div className="text-5xl mb-4 animate-pulse-soft">🤖</div>
            <h2 className="text-xl font-bold mb-2">Hello! I am AakashBot</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Ask me anything about Mathematics, Science, English, Hindi or Social Studies!</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {['What is photosynthesis?', 'Tell me about prime numbers', 'Explain Newton\'s laws', 'What are tenses?'].map(q => (
                <button key={q} onClick={() => setInput(q)} className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-xl text-sm hover:bg-blue-100 dark:hover:bg-blue-900/50 transition">{q}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 mb-4 animate-slide-up ${msg.role === 'user' ? 'justify-end' : ''}`} style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}>
            {msg.role === 'assistant' && <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0"><Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" /></div>}
            <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-md' : 'bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-bl-md'}`}>
              <div className={`text-sm leading-relaxed ${msg.role === 'user' ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                {msg.role === 'assistant' ? renderMd(msg.content) : msg.content}
              </div>
              {msg.role === 'assistant' && (
                <button onClick={() => speakText(msg.content, i)} className="mt-2 flex items-center gap-1 text-xs text-gray-400 hover:text-blue-500 transition" title="Read aloud">
                  <Volume2 className={`w-3.5 h-3.5 ${speaking === i ? 'text-blue-500 animate-pulse' : ''}`} />
                  {speaking === i ? 'Stop' : 'Listen'}
                </button>
              )}
            </div>
            {msg.role === 'user' && <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0"><User className="w-4 h-4 text-gray-600 dark:text-gray-400" /></div>}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 mb-4 animate-fade-in">
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center flex-shrink-0"><Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" /></div>
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-2xl rounded-bl-md">
              <div className="flex gap-1"><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'0ms'}} /><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'150ms'}} /><div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay:'300ms'}} /></div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-3 transition-colors">
        <div className="max-w-3xl mx-auto flex gap-2 items-end">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Ask a question..." className="flex-1 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm bg-gray-50 dark:bg-gray-800 dark:text-gray-100 transition-colors" aria-label="Chat input" />
          {speechSupported && (
            <button onClick={toggleRecording} className={`px-3 py-3 rounded-xl transition ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`} title={isRecording ? 'Stop recording' : 'Voice input'} aria-label="Voice input">
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
          )}
          <button onClick={sendMessage} disabled={loading || !input.trim()} className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:opacity-50" aria-label="Send message">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
