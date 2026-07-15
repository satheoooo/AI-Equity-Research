import type { Metadata } from "next";
import { StockHeader } from "@/components/stock/StockHeader";
import { RatioCards } from "@/components/stock/RatioCards";
import { FinancialTable } from "@/components/stock/FinancialTable";
import { AiChatBox } from "@/components/stock/AiChatBox";

interface StockPageProps {
  params: Promise<{ ticker: string }>;
}

export async function generateMetadata({ params }: StockPageProps): Promise<Metadata> {
  const { ticker } = await params;
  const upperTicker = ticker.toUpperCase();
  return {
    title: `${upperTicker} — Analisis Fundamental`,
    description: `Analisis fundamental saham ${upperTicker} di IDX: laporan keuangan, rasio PER, PBV, ROE, dan insight dari AI.`,
  };
}

export default async function StockPage({ params }: StockPageProps) {
  const { ticker } = await params;

  return (
    <div className="bg-grid min-h-screen">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-emerald-500/[0.04] blur-3xl" />
        <div className="absolute top-1/2 right-0 h-[400px] w-[500px] rounded-full bg-blue-500/[0.03] blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 max-w-7xl">
        {/* Stock Header */}
        <StockHeader ticker={ticker} />

        {/* Ratio Cards */}
        <RatioCards ticker={ticker} />

        {/* Main content — 2 column on large screens */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Financial Table — takes 3/5 */}
          <div className="lg:col-span-3">
            <FinancialTable ticker={ticker.toUpperCase()} />
          </div>

          {/* AI Chat — takes 2/5 */}
          <div className="lg:col-span-2 flex flex-col" style={{ minHeight: "560px" }}>
            <AiChatBox ticker={ticker.toUpperCase()} />
          </div>
        </div>

        {/* Footer disclaimer */}
        <div className="text-center pb-8">
          <p className="text-xs text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            ⚠️ Platform ini sedang dalam tahap pengembangan (Fase 0 Preview). Semua data yang ditampilkan 
            adalah <strong className="text-zinc-500">data mockup</strong> dan bukan data pasar yang sesungguhnya. 
            Jangan gunakan sebagai dasar keputusan investasi.
          </p>
        </div>
      </div>
    </div>
  );
}
