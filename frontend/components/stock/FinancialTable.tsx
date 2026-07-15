"use client";

import { useState } from "react";
import { Download, Info } from "lucide-react";

// Mock data (akan diganti saat API backend siap)
const mockData = [
  {
    period: "Q3 2024",
    revenue: 25400000000000, // 25.4T
    net_income: 12500000000000,
    total_assets: 1400000000000000,
    total_equity: 250000000000000,
  },
  {
    period: "Q2 2024",
    revenue: 24100000000000,
    net_income: 11800000000000,
    total_assets: 1380000000000000,
    total_equity: 240000000000000,
  },
  {
    period: "Q1 2024",
    revenue: 23500000000000,
    net_income: 11100000000000,
    total_assets: 1350000000000000,
    total_equity: 232000000000000,
  },
  {
    period: "Q4 2023",
    revenue: 22800000000000,
    net_income: 10500000000000,
    total_assets: 1320000000000000,
    total_equity: 225000000000000,
  },
];

const formatCurrency = (value: number) => {
  // Ubah ke format Triliun (T) untuk kemudahan baca
  const inTrillions = value / 1_000_000_000_000;
  return `Rp ${inTrillions.toFixed(2)} T`;
};

export function FinancialTable({ ticker }: { ticker: string }) {
  const [activeTab, setActiveTab] = useState<"IS" | "BS" | "CF">("IS");

  return (
    <div className="flex flex-col w-full rounded-2xl border border-white/10 bg-zinc-900/50 backdrop-blur-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-white/5">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold text-white">Laporan Keuangan</h2>
          <Info className="h-4 w-4 text-zinc-500 cursor-help" />
        </div>
        <button className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5">
          <Download className="h-4 w-4" />
          <span>Ekspor CSV</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex px-6 border-b border-white/5">
        <button
          onClick={() => setActiveTab("IS")}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "IS"
              ? "border-emerald-500 text-emerald-400"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Laba Rugi (Income Statement)
        </button>
        <button
          onClick={() => setActiveTab("BS")}
          className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "BS"
              ? "border-emerald-500 text-emerald-400"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Neraca (Balance Sheet)
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-zinc-300">
          <thead className="bg-white/5 text-zinc-400">
            <tr>
              <th className="px-6 py-4 font-medium">Metrik (Kuartalan)</th>
              {mockData.map((d) => (
                <th key={d.period} className="px-6 py-4 font-medium text-right">
                  {d.period}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {activeTab === "IS" ? (
              <>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium">Pendapatan Bersih</td>
                  {mockData.map((d) => (
                    <td key={`rev-${d.period}`} className="px-6 py-4 text-right">
                      {formatCurrency(d.revenue)}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium">Laba Bersih</td>
                  {mockData.map((d) => (
                    <td key={`net-${d.period}`} className="px-6 py-4 text-right text-emerald-400">
                      {formatCurrency(d.net_income)}
                    </td>
                  ))}
                </tr>
              </>
            ) : (
              <>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium">Total Aset</td>
                  {mockData.map((d) => (
                    <td key={`ast-${d.period}`} className="px-6 py-4 text-right">
                      {formatCurrency(d.total_assets)}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium">Total Ekuitas</td>
                  {mockData.map((d) => (
                    <td key={`eq-${d.period}`} className="px-6 py-4 text-right">
                      {formatCurrency(d.total_equity)}
                    </td>
                  ))}
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Footer warning */}
      <div className="px-6 py-3 bg-zinc-950/50 border-t border-white/5 text-xs text-zinc-500 flex justify-between">
        <span>* Angka disajikan dalam format Triliun Rupiah (IDR)</span>
        <span className="text-amber-500/80">⚠️ Data Mockup (Backend belum jalan)</span>
      </div>
    </div>
  );
}
