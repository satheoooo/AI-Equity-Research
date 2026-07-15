"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search, TrendingUp, ChevronRight } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const ticker = searchValue.trim().toUpperCase();
    if (ticker) {
      setSearchValue("");
      router.push(`/stock/${ticker.toLowerCase()}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#050508]/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80 shrink-0"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-white">
              AI Equity Research
            </span>
            <span className="text-[10px] text-zinc-500 tracking-widest uppercase">
              IDX Platform
            </span>
          </div>
        </Link>

        {/* Quick ticker chips — only show on non-home pages */}
        {pathname !== "/" && (
          <div className="hidden md:flex items-center gap-1.5 mx-4">
            {["BBCA", "TLKM", "ASII", "BMRI", "BBRI"].map((t) => (
              <Link
                key={t}
                href={`/stock/${t.toLowerCase()}`}
                className={`px-2.5 py-1 text-xs font-medium rounded-full border transition-all ${
                  pathname === `/stock/${t.toLowerCase()}`
                    ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400"
                    : "bg-white/5 border-white/10 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                }`}
              >
                {t}
              </Link>
            ))}
          </div>
        )}

        {/* Search */}
        <div className="flex flex-1 items-center justify-end gap-4 ml-4">
          <form
            onSubmit={handleSearch}
            className="relative hidden sm:block w-full max-w-xs"
          >
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-zinc-500" />
            </div>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value.toUpperCase())}
              placeholder="Cari emiten (BBCA, TLKM...)"
              maxLength={4}
              className="block w-full rounded-lg border border-zinc-800 bg-zinc-900/50 py-1.5 pl-10 pr-4 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 transition-all"
            />
            {searchValue && (
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-500 hover:text-emerald-400 transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </form>

          {/* Beta badge */}
          <span className="hidden sm:flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded-full shrink-0">
            Beta
          </span>
        </div>
      </div>
    </nav>
  );
}
