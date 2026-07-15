# TASKS — Aktif Saat Ini

Status: `[ ]` belum dikerjakan · `[~]` sedang dikerjakan · `[x]` selesai

## Fase 0 — Fondasi

- [ ] Install & setup environment: Python, Node.js, Git, VS Code
- [ ] Buat akun & project Supabase (PostgreSQL + Auth gratis)
- [x] Inisialisasi repo Git dengan struktur folder:
  - [x] `/frontend` (Next.js)
  - [x] `/backend` (FastAPI)
  - [x] `/docs` (dokumentasi ini)
- [x] Setup FastAPI dasar — endpoint `GET /health` & `GET /`
- [x] Setup Next.js dasar (halaman landing page placeholder)
- [x] Desain skema database awal (file SQL migration — belum dieksekusi):
  - [x] Tabel `stocks` (kode saham, nama perusahaan, sektor)
  - [x] Tabel `financial_statements` (periode, laba rugi, neraca, arus kas)
  - [x] Tabel `financial_ratios` (PER, PBV, ROE, dst per periode)
- [x] Buat `.env.example` di `/backend` dan `/frontend`
- [x] Buat `README.md` di `/backend` (cara instalasi & menjalankan)
- [x] Buat `infrastructure/providers.py` — interface `IFinancialDataProvider`
- [ ] Jalankan migration SQL ke Supabase *(menunggu developer setup akun Supabase)*
- [ ] Kumpulkan data laporan keuangan 1 saham contoh (BBCA) dari idx.co.id untuk 4-8 kuartal terakhir

## Fase 1 — MVP Fundamental (belum dimulai)

- [ ] Buat interface `IFinancialDataProvider` (abstraksi sumber data)
- [ ] Implementasi `CsvFinancialDataProvider`
- [ ] Endpoint API: ambil laporan keuangan per saham
- [ ] Endpoint API: hitung rasio fundamental
- [ ] Endpoint API: AI Chat — jelaskan kondisi fundamental (integrasi Anthropic API)
- [ ] UI: halaman detail saham dengan tabel laporan keuangan
- [ ] UI: grafik tren rasio
- [ ] UI: chat box AI

---
*Tugas berikutnya (Fase 2 dst.) akan ditambahkan setelah Fase 1 selesai.*
