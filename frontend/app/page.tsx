"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  TrendingUp,
  BarChart2,
  MessageSquare,
  Shield,
  Zap,
  ChevronRight,
} from "lucide-react";

// Emiten contoh yang bisa di-klik langsung
const QUICK_PICKS = [
  { ticker: "BBCA", name: "Bank Central Asia", sector: "Keuangan" },
  { ticker: "TLKM", name: "Telkom Indonesia", sector: "Infrastruktur" },
  { ticker: "ASII", name: "Astra International", sector: "Otomotif" },
  { ticker: "BMRI", name: "Bank Mandiri", sector: "Keuangan" },
  { ticker: "BBRI", name: "Bank Rakyat Indonesia", sector: "Keuangan" },
];

const FEATURES = [
  {
    icon: BarChart2,
    title: "Laporan Keuangan",
    desc: "Akses riwayat income statement, balance sheet, dan cash flow dari beberapa kuartal sekaligus.",
    color: "blue",
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    ring: "ring-blue-500/20",
  },
  {
    icon: TrendingUp,
    title: "Rasio Fundamental",
    desc: "Kalkulasi otomatis PER, PBV, ROE, ROA, DER, NPM — disertai penjelasan yang mudah dipahami.",
    color: "emerald",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    ring: "ring-emerald-500/20",
  },
  {
    icon: MessageSquare,
    title: "AI Chat Analyst",
    desc: "Tanya langsung ke AI tentang tren profitabilitas, risiko utang, dan valuasi saham.",
    color: "purple",
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    ring: "ring-purple-500/20",
  },
  {
    icon: Shield,
    title: "Data Transparan",
    desc: "AI selalu membedakan fakta vs opini vs asumsi. Tidak ada data yang dikarang atau diestimasi.",
    color: "cyan",
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    ring: "ring-cyan-500/20",
  },
];

export default function Home() {
  const [ticker, setTicker] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticker.trim()) {
      router.push(`/stock/${ticker.trim().toLowerCase()}`);
    }
  };

  return (
    <div className="relative flex flex-col flex-1 bg-grid">
      {/* Ambient lights */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[900px] rounded-full bg-emerald-500/[0.06] blur-3xl animate-glow" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[600px] rounded-full bg-blue-500/[0.04] blur-3xl animate-glow" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-0 h-[300px] w-[400px] rounded-full bg-purple-500/[0.03] blur-3xl" />
      </div>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-20 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400 mb-8 animate-float">
          <Zap className="h-3.5 w-3.5 fill-emerald-400" />
          <span>Platform Riset Saham IDX Berbasis AI</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] max-w-4xl">
          Analisis Fundamental{" "}
          <br className="hidden sm:block" />
          <span className="shimmer-text">Didukung AI</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-zinc-400 max-w-2xl leading-relaxed">
          Pahami laporan keuangan emiten IDX tanpa harus jadi ahli keuangan.
          <br className="hidden sm:block" />
          Ketik kode saham untuk mulai menganalisis.
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="mt-10 w-full max-w-lg relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-all duration-700" />
          <div className="relative flex items-center bg-zinc-900 rounded-full border border-white/10 overflow-hidden focus-within:border-emerald-500/40 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
            <div className="pl-5 pr-2 shrink-0">
              <Search className="h-5 w-5 text-zinc-500" />
            </div>
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              placeholder="Contoh: BBCA, TLKM, ASII..."
              className="w-full py-4 bg-transparent text-lg text-white placeholder-zinc-600 focus:outline-none uppercase font-mono tracking-wider"
              maxLength={4}
            />
            <button
              type="submit"
              disabled={!ticker.trim()}
              id="btn-search-ticker"
              className="flex items-center gap-1.5 bg-emerald-500 text-white px-5 py-2.5 m-1.5 rounded-full font-semibold text-sm hover:bg-emerald-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0 shadow-lg shadow-emerald-500/20"
            >
              Analisis
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </form>

        {/* Quick picks */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-zinc-600 mr-1">Coba langsung:</span>
          {QUICK_PICKS.map((s) => (
            <button
              key={s.ticker}
              id={`btn-quick-${s.ticker.toLowerCase()}`}
              onClick={() => router.push(`/stock/${s.ticker.toLowerCase()}`)}
              className="group flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-400 hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400 transition-all"
            >
              <span className="font-mono font-bold text-white">{s.ticker}</span>
              <span className="text-zinc-600">{s.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Features grid */}
      <section className="px-4 pb-24 max-w-5xl mx-auto w-full">
        <p className="text-center text-xs font-semibold text-zinc-600 uppercase tracking-widest mb-8">
          Fitur yang tersedia
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className={`group relative rounded-2xl border border-white/[0.07] bg-zinc-900/60 backdrop-blur p-5 card-hover`}
            >
              {/* Icon */}
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${f.bg} ${f.text} ring-1 ${f.ring} mb-4`}>
                <f.icon className="h-5 w-5" />
              </div>

              <h3 className="font-semibold text-white text-sm mb-2">{f.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">{f.desc}</p>

              {/* Hover glow */}
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-gradient-to-br ${f.bg} blur-xl -z-10`} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
