"use client";

import { TrendingUp, TrendingDown, Building2, Globe, Calendar, Star, ExternalLink, AlertCircle } from "lucide-react";

// Data mockup — akan diganti dengan data real dari API
// PENTING: Ini adalah data PLACEHOLDER, bukan data BBCA asli
const MOCK_STOCKS: Record<string, {
  name: string;
  sector: string;
  subsector: string;
  description: string;
  website: string;
  listingDate: string;
  price: null; // null = data tidak tersedia
  priceChange: null;
}> = {
  bbca: {
    name: "Bank Central Asia Tbk",
    sector: "Keuangan",
    subsector: "Bank",
    description:
      "Bank Central Asia (BCA) adalah salah satu bank swasta terbesar di Indonesia yang menyediakan layanan perbankan ritel, komersial, dan korporat.",
    website: "https://www.bca.co.id",
    listingDate: "31 Mei 2000",
    price: null,
    priceChange: null,
  },
  tlkm: {
    name: "Telkom Indonesia (Persero) Tbk",
    sector: "Infrastruktur",
    subsector: "Telekomunikasi",
    description:
      "Telkom Indonesia adalah perusahaan telekomunikasi dan jaringan terbesar di Indonesia yang menyediakan layanan internet, data, dan komunikasi.",
    website: "https://www.telkom.co.id",
    listingDate: "14 Nov 1995",
    price: null,
    priceChange: null,
  },
  asii: {
    name: "Astra International Tbk",
    sector: "Konsumer Non-Primer",
    subsector: "Otomotif",
    description:
      "Astra International adalah konglomerat terkemuka Indonesia yang bergerak di otomotif, jasa keuangan, alat berat, agribisnis, teknologi informasi, dan properti.",
    website: "https://www.astra.co.id",
    listingDate: "4 Apr 1990",
    price: null,
    priceChange: null,
  },
  bmri: {
    name: "Bank Mandiri (Persero) Tbk",
    sector: "Keuangan",
    subsector: "Bank",
    description:
      "Bank Mandiri adalah bank BUMN terbesar di Indonesia berdasarkan total aset, melayani segmen ritel, komersial, dan korporat.",
    website: "https://www.bankmandiri.co.id",
    listingDate: "14 Jul 2003",
    price: null,
    priceChange: null,
  },
  bbri: {
    name: "Bank Rakyat Indonesia (Persero) Tbk",
    sector: "Keuangan",
    subsector: "Bank",
    description:
      "BRI adalah bank BUMN yang berfokus pada pembiayaan UMKM dan menjadi salah satu bank terbesar di Indonesia berdasarkan jumlah nasabah.",
    website: "https://www.bri.co.id",
    listingDate: "10 Nov 2003",
    price: null,
    priceChange: null,
  },
};

const SECTOR_COLORS: Record<string, string> = {
  Keuangan: "blue",
  Infrastruktur: "purple",
  "Konsumer Non-Primer": "orange",
};

interface StockHeaderProps {
  ticker: string;
}

export function StockHeader({ ticker }: StockHeaderProps) {
  const tickerLower = ticker.toLowerCase();
  const stock = MOCK_STOCKS[tickerLower];

  const sectorColor = stock
    ? SECTOR_COLORS[stock.sector] ?? "emerald"
    : "emerald";

  const colorMap: Record<string, string> = {
    blue: "bg-blue-500/15 text-blue-400 ring-blue-500/20",
    purple: "bg-purple-500/15 text-purple-400 ring-purple-500/20",
    orange: "bg-orange-500/15 text-orange-400 ring-orange-500/20",
    emerald: "bg-emerald-500/15 text-emerald-400 ring-emerald-500/20",
  };

  if (!stock) {
    return (
      <div className="w-full rounded-2xl border border-white/10 bg-zinc-900/50 p-8 flex items-center gap-4">
        <AlertCircle className="h-6 w-6 text-zinc-500 shrink-0" />
        <div>
          <p className="text-zinc-300 font-medium">
            Emiten <span className="font-mono text-white">{ticker.toUpperCase()}</span> tidak ditemukan di database preview.
          </p>
          <p className="text-sm text-zinc-500 mt-1">
            Coba: BBCA, TLKM, ASII, BMRI, atau BBRI
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl border border-white/[0.08] bg-zinc-900/40 backdrop-blur-md overflow-hidden">
      {/* Top stripe gradient */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-60" />

      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
          {/* Left — identity */}
          <div className="flex items-start gap-4">
            {/* Ticker logo placeholder */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 text-lg font-black font-mono text-white">
              {ticker.toUpperCase().slice(0, 2)}
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  {ticker.toUpperCase()}
                </h1>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ring-1 ${colorMap[sectorColor]}`}
                >
                  {stock.sector}
                </span>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 ring-1 ring-white/10">
                  {stock.subsector}
                </span>
              </div>
              <p className="mt-1 text-zinc-300 text-base font-medium">
                {stock.name}
              </p>
              <p className="mt-2 text-sm text-zinc-500 leading-relaxed max-w-xl">
                {stock.description}
              </p>
            </div>
          </div>

          {/* Right — price area */}
          <div className="sm:text-right shrink-0">
            <div className="inline-flex items-center gap-2 bg-zinc-800/60 border border-white/10 rounded-xl px-4 py-3">
              <div className="text-left">
                <p className="text-xs text-zinc-500 mb-1">Harga Saham</p>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold font-mono text-zinc-400">
                    — Tidak tersedia
                  </span>
                </div>
                <p className="text-xs text-zinc-600 mt-1">
                  Integrasi data pasar real-time belum tersedia
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Meta info strip */}
        <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-x-6 gap-y-2">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Building2 className="h-4 w-4" />
            <span>IDX: BEI</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Calendar className="h-4 w-4" />
            <span>Listing: {stock.listingDate}</span>
          </div>
          <a
            href={stock.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-emerald-400 transition-colors"
          >
            <Globe className="h-4 w-4" />
            <span>{stock.website.replace("https://", "")}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <div className="flex items-center gap-1.5 text-xs text-amber-500/70 ml-auto">
            <Star className="h-3 w-3 fill-amber-500/50" />
            <span>Preview — data belum dari API live</span>
          </div>
        </div>
      </div>
    </div>
  );
}
