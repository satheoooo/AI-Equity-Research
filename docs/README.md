# AI Equity Research Platform — IDX (Indonesia Stock Exchange)

## Tentang Project

Platform riset saham berbasis AI untuk pasar saham Indonesia (IDX), yang menggabungkan data harga, analisis teknikal, analisis fundamental, laporan keuangan, berita, sentimen pasar, kondisi makroekonomi, portfolio, watchlist, dan AI Chat.

**Visi jangka panjang**: kualitas setara Bloomberg Terminal / TradingView / Stockbit Premium, tapi lebih sederhana dan mudah dipahami investor ritel Indonesia.

**Status saat ini**: Tahap perencanaan (Fase 0). Dikerjakan solo oleh developer pemula, sehingga dibangun secara bertahap (MVP → iterasi).

## ⚠️ Disclaimer Penting

- Platform ini **bukan penasihat investasi resmi** dan tidak menjamin keakuratan prediksi harga saham.
- Semua prediksi bersifat **probabilistik**, bukan kepastian, dan selalu disertai confidence score serta analisis risiko.
- Data historis tidak menjamin kinerja masa depan.
- Keputusan investasi sepenuhnya tanggung jawab pengguna.

## Dokumen Project

| Dokumen | Isi |
|---|---|
| [PROJECT_PLAN.md](./PROJECT_PLAN.md) | Scope, batasan, definisi MVP |
| [ROADMAP.md](./ROADMAP.md) | Rencana fase pengembangan |
| [TASKS.md](./TASKS.md) | Daftar tugas aktif (breakdown kecil) |
| [PROGRESS.md](./PROGRESS.md) | Log kemajuan pengerjaan |
| [PROBLEMS.md](./PROBLEMS.md) | Log masalah & risiko yang ditemukan |
| [DECISIONS.md](./DECISIONS.md) | Catatan keputusan arsitektur (ADR) |
| [CHANGELOG.md](./CHANGELOG.md) | Riwayat perubahan versi |

## Tech Stack (Fase 0 — MVP)

- **Frontend**: Next.js + TypeScript + TailwindCSS
- **Backend**: Python + FastAPI
- **Database**: PostgreSQL (via Supabase)
- **Chart**: TradingView Lightweight Charts
- **AI**: Anthropic Claude API
- **Data Fundamental (MVP awal)**: input manual/CSV dari laporan keuangan resmi IDX (idx.co.id), dengan abstraksi provider supaya mudah diganti ke API berbayar (Sectors.app / Invezgo / DataSectors) di fase berikutnya.

## Cara Menjalankan

*(akan diisi setelah setup project pertama selesai — Fase 0, Task 1)*
