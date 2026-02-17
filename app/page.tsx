'use client';

import { useChat } from '@ai-sdk/react';
import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

export default function Chat() {
  const { messages, sendMessage, status, error } = useChat();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const isLoading = status === 'submitted' || status === 'streaming';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmitCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <main className="relative flex flex-col min-h-screen bg-transparent text-slate-900 overflow-hidden">
      <div className="wave-bg">
        <div className="wave-grid"></div>
        <div className="wave-orb wave-orb-1"></div>
        <div className="wave-orb wave-orb-2"></div>
        <div className="wave-band wave-band-1"></div>
        <div className="wave-band wave-band-2"></div>
      </div>
      {/* Header - Sticky */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 px-4 py-4 md:px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-400/30 glow-ring pulse-soft">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"></path>
                <path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"></path>
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg md:text-xl leading-none text-slate-900">Chatbot Gelombang Cahaya</h1>
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium mt-1 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-soft"></span> Asisten Fisika • Gelombang Cahaya
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 py-6 md:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-[50vh] sm:h-[60vh] text-center space-y-4 px-4 sm:px-6">
              <div className="w-16 h-16 bg-white/70 rounded-2xl flex items-center justify-center text-sky-600 mb-2 border border-sky-100 float-soft shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Halo, Penjelajah Cahaya!</h2>
              <p className="text-slate-600 max-w-sm">
                Tanyakan apa saja tentang gelombang cahaya, mulai dari indeks bias sampai interferensi.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-md mt-4">
                <button 
                  type="button"
                  onClick={() => {
                    setInput('Apa itu indeks bias?');
                  }} 
                  className="p-3 text-sm text-left border border-slate-200 rounded-xl bg-white/80 hover:bg-white hover:border-sky-400/60 transition-all text-slate-700 shadow-sm"
                >
                  Apa itu indeks bias?
                </button>
                <button 
                  type="button"
                  onClick={() => {
                    setInput('Jelaskan Hukum Snellius');
                  }} 
                  className="p-3 text-sm text-left border border-slate-200 rounded-xl bg-white/80 hover:bg-white hover:border-blue-400/60 transition-all text-slate-700 shadow-sm"
                >
                  Jelaskan Hukum Snellius
                </button>
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
            >
              <div className={`flex gap-3 max-w-[90%] md:max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${
                  m.role === 'user' ? 'bg-slate-900 text-white border border-slate-200/40' : 'bg-gradient-to-br from-sky-500 to-blue-600 text-white glow-ring'
                }`}>
                  {m.role === 'user' ? 'U' : 'G'}
                </div>
                
                <div className="flex flex-col space-y-1">
                  <div
                    className={`px-4 py-3 rounded-2xl shadow-sm ${
                      m.role === 'user'
                        ? 'bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 text-white rounded-tr-none shadow-blue-500/30'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-slate-200/60'
                    }`}
                  >
                    <div className={`prose prose-sm md:prose-base max-w-none break-words leading-relaxed ${m.role === 'user' ? 'prose-invert' : 'text-slate-800'}`}>
                      <ReactMarkdown
                        remarkPlugins={[remarkMath]}
                        rehypePlugins={[rehypeKatex]}
                      >
                        {m.parts.filter(p => p.type === 'text').map(p => p.text).join('')}
                      </ReactMarkdown>
                    </div>
                  </div>
                  <span className={`text-[10px] text-slate-500 px-1 ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                    {m.role === 'user' ? 'Kamu' : 'Gelombang Cahaya'}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start animate-pulse">
              <div className="flex gap-3 max-w-[80%]">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center border border-slate-200">
                  <span className="text-sky-600 text-xs font-bold">G</span>
                </div>
                <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1 shadow-sm">
                  <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-700 text-sm p-4 rounded-xl border border-red-200 text-center mx-auto max-w-md">
              Gagal memuat pesan. Silakan coba lagi.
            </div>
          )}
          
          <div ref={messagesEndRef} className="h-4" />
        </div>
      </div>

      {/* Input Area - Sticky at Bottom */}
      <footer className="relative z-10 bg-white/80 border-t border-slate-200/80 p-4 pb-6 md:pb-4 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmitCustom} className="relative flex items-end gap-2">
            <div className="relative flex-1 bg-white rounded-2xl border border-slate-200 focus-within:border-sky-400/60 transition-all overflow-hidden shadow-sm">
              <textarea
                value={input}
                onChange={handleInputChange}
                placeholder="Tulis pertanyaan gelombang cahaya kamu..."
                rows={1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmitCustom(e as unknown as React.FormEvent);
                  }
                }}
                className="w-full bg-transparent px-4 py-3 text-sm md:text-base focus:outline-none resize-none max-h-32 text-slate-900 placeholder:text-slate-400"
                style={{ height: 'auto' }}
                onInput={(e) => {
                  const target = e.target as HTMLTextAreaElement;
                  target.style.height = 'auto';
                  target.style.height = `${target.scrollHeight}px`;
                }}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:via-blue-500 hover:to-indigo-500 disabled:from-slate-300 disabled:via-slate-300 disabled:to-slate-400 text-white rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-blue-300/40 disabled:shadow-none"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </form>
          <p className="text-[10px] text-center text-slate-500 mt-2 font-medium">
            Didukung oleh Gemini 2.5 Flash • Khusus Materi Gelombang Cahaya
          </p>
        </div>
      </footer>
    </main>
  );
}
