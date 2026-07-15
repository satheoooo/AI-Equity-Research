"use client";

import { Info, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useState } from "react";

// Data mockup dengan label "PLACEHOLDER" yang jelas
// Ini bukan data BBCA asli — hanya untuk preview UI
const MOCK_RATIOS = {
  bbca: [
    {
      key: "PER",
      label: "Price to Earnings",
      value: null, // null = data tidak tersedia
      unit: "x",
      trend: null,
      description: "Rasio harga saham dibanding laba bersih per lembar. Semakin rendah, semakin 'murah' valuasi saham.",
      goodRange: "10x – 20x",
      color: "blue",
    },
    {
      key: "PBV",
      label: "Price to Book Value",
      value: null,
      unit: "x",
      trend: null,
      description: "Rasio harga saham dibanding nilai buku per lembar. Di bawah 1x bisa berarti undervalued.",
      goodRange: "1x – 3x",
      color: "purple",
    },
    {
      key: "ROE",
      label: "Return on Equity",
      value: null,
      unit: "%",
      trend: null,
      description: "Seberapa efisien perusahaan menghasilkan laba dari modal pemegang saham.",
      goodRange: "> 15%",
      color: "emerald",
    },
    {
      key: "ROA",
      label: "Return on Assets",
      value: null,
      unit: "%",
      trend: null,
      description: "Seberapa efisien perusahaan menghasilkan laba dari total aset yang dimiliki.",
      goodRange: "> 5%",
      color: "cyan",
    },
    {
      key: "NPM",
      label: "Net Profit Margin",
      value: null,
      unit: "%",
      trend: null,
      description: "Persentase laba bersih dari total pendapatan. Semakin tinggi semakin baik.",
      goodRange: "> 10%",
      color: "teal",
    },
    {
      key: "DER",
      label: "Debt to Equity",
      value: null,
      unit: "x",
      trend: null,
      description: "Rasio utang terhadap ekuitas. Semakin rendah berarti risiko keuangan lebih rendah.",
      goodRange: "< 1.5x",
      color: "orange",
    },
  ],
};

const COLOR_MAP: Record<string, { bg: string; text: string; ring: string; glow: string }> = {
  blue:    { bg: "bg-blue-500/10",    text: "text-blue-400",    ring: "ring-blue-500/20",    glow: "shadow-blue-500/10" },
  purple:  { bg: "bg-purple-500/10",  text: "text-purple-400",  ring: "ring-purple-500/20",  glow: "shadow-purple-500/10" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-400", ring: "ring-emerald-500/20", glow: "shadow-emerald-500/10" },
  cyan:    { bg: "bg-cyan-500/10",    text: "text-cyan-400",    ring: "ring-cyan-500/20",    glow: "shadow-cyan-500/10" },
  teal:    { bg: "bg-teal-500/10",    text: "text-teal-400",    ring: "ring-teal-500/20",    glow: "shadow-teal-500/10" },
  orange:  { bg: "bg-orange-500/10",  text: "text-orange-400",  ring: "ring-orange-500/20",  glow: "shadow-orange-500/10" },
};

interface RatioCardsProps {
  ticker: string;
}

export function RatioCards({ ticker }: RatioCardsProps) {
  const [tooltip, setTooltip] = useState<string | null>(null);
  const tickerLower = ticker.toLowerCase();
  // Gunakan bbca sebagai default fallback untuk preview
  const ratios = MOCK_RATIOS[tickerLower as keyof typeof MOCK_RATIOS] ?? MOCK_RATIOS.bbca;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Rasio Fundamental</h2>
        <span className="text-xs text-zinc-500 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500/60 animate-pulse" />
          Data belum tersedia — menunggu koneksi API
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {ratios.map((ratio) => {
          const colors = COLOR_MAP[ratio.color] ?? COLOR_MAP.emerald;
          const isOpen = tooltip === ratio.key;

          return (
            <div
              key={ratio.key}
              className={`relative group rounded-2xl border border-white/[0.07] bg-zinc-900/60 backdrop-blur p-4 card-hover cursor-default transition-all shadow-lg ${colors.glow}`}
            >
              {/* Colored top accent */}
              <div className={`h-0.5 w-full rounded-full ${colors.bg.replace("/10", "/40")} mb-4`} />

              {/* Label row */}
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs font-bold tracking-wider uppercase ${colors.text}`}>
                  {ratio.key}
                </span>
                <button
                  onClick={() => setTooltip(isOpen ? null : ratio.key)}
                  className="text-zinc-600 hover:text-zinc-300 transition-colors"
                >
                  <Info className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Value */}
              <div className="mt-2">
                {ratio.value !== null ? (
                  <span className={`text-2xl font-black font-mono ${colors.text}`}>
                    {ratio.value}{ratio.unit}
                  </span>
                ) : (
                  <span className="text-lg font-mono text-zinc-600">—</span>
                )}
              </div>

              {/* Sub-label */}
              <p className="text-xs text-zinc-600 mt-1 leading-tight">
                {ratio.label}
              </p>

              {/* Good range indicator */}
              <div className="mt-3 pt-3 border-t border-white/[0.05]">
                <p className="text-[10px] text-zinc-600">
                  Ideal: <span className="text-zinc-400">{ratio.goodRange}</span>
                </p>
              </div>

              {/* Tooltip popover */}
              {isOpen && (
                <div className="absolute bottom-full left-0 mb-2 z-20 w-56 rounded-xl border border-white/10 bg-zinc-900 p-3 shadow-2xl text-xs text-zinc-400 leading-relaxed">
                  <p className="font-semibold text-white mb-1">{ratio.label}</p>
                  <p>{ratio.description}</p>
                  <div className="mt-2 pt-2 border-t border-white/10">
                    <p className="text-zinc-500">
                      Rentang ideal: <span className="text-emerald-400 font-medium">{ratio.goodRange}</span>
                    </p>
                  </div>
                  {/* Arrow */}
                  <div className="absolute top-full left-4 border-4 border-transparent border-t-zinc-900" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Info banner */}
      <div className="mt-3 p-3 rounded-xl bg-zinc-900/50 border border-white/[0.06] flex items-center gap-3">
        <Info className="h-4 w-4 text-zinc-500 shrink-0" />
        <p className="text-xs text-zinc-500">
          Rasio fundamental akan dihitung secara otomatis setelah data laporan keuangan tersedia dari backend.{" "}
          <span className="text-zinc-400">
            Klik ikon <Info className="inline h-3 w-3" /> pada setiap kartu untuk penjelasan rasio.
          </span>
        </p>
      </div>
    </div>
  );
}
