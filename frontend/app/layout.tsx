import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AI Equity Research — IDX",
    template: "%s | AI Equity Research IDX",
  },
  description:
    "Platform riset saham IDX berbasis AI. Analisis fundamental mendalam dengan laporan keuangan, rasio valuasi, dan insight AI untuk investor ritel Indonesia.",
  keywords: ["saham IDX", "analisis fundamental", "laporan keuangan", "AI research", "BEI", "investasi saham"],
  authors: [{ name: "AI Equity Research" }],
  openGraph: {
    title: "AI Equity Research — IDX",
    description: "Analisis fundamental saham IDX berbasis AI untuk investor ritel Indonesia.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050508] text-zinc-50">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
