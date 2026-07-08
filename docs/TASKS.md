# TASKS — Aktif Saat Ini

Status: `[ ]` belum dikerjakan · `[~]` sedang dikerjakan · `[x]` selesai

## Fase 0 — Fondasi

- [ ] Install & setup environment: Python, Node.js, Git, VS Code
- [ ] Buat akun & project Supabase (PostgreSQL + Auth gratis)
- [ ] Inisialisasi repo Git dengan struktur folder:
  - [ ] `/frontend` (Next.js)
  - [ ] `/backend` (FastAPI)
  - [ ] `/docs` (dokumentasi ini)
- [ ] Setup FastAPI dasar (hello world endpoint)
- [ ] Setup Next.js dasar (halaman kosong terhubung ke backend)
- [ ] Desain skema database awal:
  - [ ] Tabel `stocks` (kode saham, nama perusahaan, sektor)
  - [ ] Tabel `financial_statements` (periode, laba rugi, neraca, arus kas)
  - [ ] Tabel `financial_ratios` (PER, PBV, ROE, dst per periode)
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
