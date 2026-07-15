"use client";

import { useState } from "react";
import { Sparkles, Send, Bot, User, AlertTriangle } from "lucide-react";

export function AiChatBox({ ticker }: { ticker: string }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "ai",
      content: `Halo! Saya AI assistant untuk ${ticker}. Saat ini backend belum terhubung, jadi saya belum bisa memberikan analisis real-time. Nanti saya bisa bantu jelaskan tren profitabilitas, risiko utang, dan valuasi fundamentalnya.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Tambah pesan user
    const newUserMsg = { id: Date.now(), role: "user", content: input };
    setMessages((prev) => [...prev, newUserMsg]);
    setInput("");
    setIsLoading(true);

    // Simulasi respons AI (karena backend belum siap)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "ai",
          content: `Maaf, ini adalah respons simulasi. Untuk mendapatkan analisis AI yang sebenarnya, Anda perlu menjalankan backend FastAPI, setup Supabase, dan mengatur ANTHROPIC_API_KEY.`,
        },
      ]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full rounded-2xl border border-white/10 bg-zinc-900/50 backdrop-blur-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 border-b border-white/5 bg-white/[0.02]">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-semibold text-white">AI Analyst</h2>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <p className="text-xs text-zinc-400">Siap membantu menganalisis {ticker}</p>
          </div>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 p-3 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-500/90 leading-relaxed">
          <strong>Backend belum terhubung.</strong> Fitur AI saat ini hanya mode simulasi. Selesaikan task backend (Supabase & SQL Migration) untuk mengaktifkan AI.
        </p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 min-h-[300px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-[85%] ${
              msg.role === "user" ? "ml-auto flex-row-reverse" : ""
            }`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                msg.role === "user"
                  ? "bg-zinc-700 text-zinc-300"
                  : "bg-purple-500/20 text-purple-400"
              }`}
            >
              {msg.role === "user" ? (
                <User className="h-4 w-4" />
              ) : (
                <Bot className="h-4 w-4" />
              )}
            </div>
            <div
              className={`rounded-2xl p-4 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-zinc-800 text-zinc-100 rounded-tr-sm"
                  : "bg-white/5 text-zinc-300 rounded-tl-sm border border-white/5"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-purple-400">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl rounded-tl-sm border border-white/5 bg-white/5 p-4 flex gap-1.5 items-center h-[52px]">
              <span className="h-2 w-2 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: "0ms" }}></span>
              <span className="h-2 w-2 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: "150ms" }}></span>
              <span className="h-2 w-2 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: "300ms" }}></span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-white/5 bg-black/20">
        <form
          onSubmit={handleSend}
          className="relative flex items-center rounded-xl bg-zinc-950 border border-white/10 ring-1 ring-white/5 focus-within:ring-purple-500/50 focus-within:border-purple-500/50 transition-all overflow-hidden"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Tanyakan fundamental ${ticker}...`}
            className="w-full bg-transparent py-3 pl-4 pr-12 text-sm text-white placeholder-zinc-500 focus:outline-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-1.5 text-zinc-400 hover:text-purple-400 disabled:opacity-50 disabled:hover:text-zinc-400 transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
