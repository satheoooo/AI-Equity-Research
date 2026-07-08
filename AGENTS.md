# AGENTS.md — Instruksi untuk AI Agent (Antigravity)

## 1. Konteks Project

Anda sedang membantu membangun **AI Equity Research Platform untuk IDX (Indonesia Stock Exchange)**.
Developer adalah **solo, level pemula**, sedang belajar sambil membangun. Prioritaskan kode yang **jelas dan mudah dipahami** di atas kode yang "pintar" tapi rumit.

**WAJIB**: sebelum memulai pekerjaan apa pun, baca seluruh isi folder `/docs` di root project:
- `README.md` — overview project
- `PROJECT_PLAN.md` — scope dan batasan
- `ROADMAP.md` — fase pengembangan
- `TASKS.md` — daftar tugas aktif
- `DECISIONS.md` — keputusan arsitektur yang sudah diambil, JANGAN diubah tanpa konfirmasi eksplisit dari developer
- `PROBLEMS.md` — risiko yang sudah teridentifikasi

## 2. Prinsip Wajib Diikuti

- **Clean Architecture**: pisahkan lapisan Presentation (UI) → Application (use case/business logic) → Domain (entities) → Infrastructure (data access/API eksternal). Jangan campur logic bisnis dengan kode UI atau kode akses database.
- **SOLID, DRY, KISS**: prioritaskan keterbacaan dan kesederhanaan. Untuk developer pemula, JANGAN over-engineer (jangan pakai design pattern rumit jika tidak benar-benar dibutuhkan di tahap ini).
- **Tidak ada hardcoded secrets**: semua API key, connection string, credential HARUS lewat environment variable (`.env`), tidak pernah ditulis langsung di kode atau di-commit ke git. Buatkan `.env.example` sebagai template.
- **Tidak boleh mengarang data pasar/keuangan.** Jika data tidak tersedia, sistem harus menampilkan pesan bahwa data tidak tersedia — TIDAK BOLEH mengisi dengan angka perkiraan/dummy yang terlihat seperti data asli.
- Setiap keputusan arsitektur penting yang Anda buat selama implementasi, **tulis alasannya** dan tambahkan sebagai entri baru di `docs/DECISIONS.md`.
- Setiap kali sebuah task di `docs/TASKS.md` selesai, update checkbox-nya dan tambahkan entri baru di `docs/PROGRESS.md` dan `docs/CHANGELOG.md`.
- Jika menemukan bug, blocker, atau ambiguitas requirement yang tidak ada jawabannya di `/docs`, **STOP dan tanyakan ke developer** — jangan berasumsi sendiri, terutama untuk logic keuangan.

## 3. Tech Stack (sudah diputuskan, jangan diganti tanpa konfirmasi)

- Frontend: Next.js + TypeScript + TailwindCSS
- Backend: Python + FastAPI
- Database: PostgreSQL (Supabase)
- Chart (fase mendatang): TradingView Lightweight Charts
- AI: Anthropic Claude API (integrasi baru dilakukan di Fase 1, bukan sekarang)

## 4. Tugas Fase 0 — Kerjakan Berurutan, Satu per Satu

Setelah setiap langkah, **jelaskan apa yang sudah dilakukan** sebelum lanjut ke langkah berikutnya. Jangan lompat langkah.

1. Buat struktur folder repo:
   ```
   /frontend   → Next.js app (TypeScript, TailwindCSS)
   /backend    → FastAPI app
   /docs       → (sudah ada, jangan ditimpa)
   ```
2. Inisialisasi `/frontend` dengan Next.js (App Router, TypeScript, TailwindCSS). Buat 1 halaman kosong yang menampilkan "AI Equity Research Platform — IDX" sebagai placeholder.
3. Inisialisasi `/backend` dengan FastAPI. Buat struktur folder mengikuti Clean Architecture:
   ```
   /backend
     /domain          → entities (Stock, FinancialStatement, FinancialRatio)
     /application     → use cases (mis. CalculateFinancialRatios)
     /infrastructure  → data providers (interface + implementasi)
     /api             → route/endpoint FastAPI
   ```
4. Buat 1 endpoint contoh: `GET /health` yang mengembalikan status API — untuk validasi backend berjalan.
5. Buat file `.env.example` di `/backend` dan `/frontend` berisi nama variable yang dibutuhkan (TANPA nilai asli), misalnya:
   ```
   DATABASE_URL=
   ANTHROPIC_API_KEY=
   ```
6. Desain skema database (SQL migration atau ORM model) untuk 3 tabel awal sesuai `docs/TASKS.md`:
   - `stocks`
   - `financial_statements`
   - `financial_ratios`
   Tulis skemanya sebagai file migration, JANGAN langsung eksekusi ke database production — tunggu konfirmasi developer sebelum menjalankan migration ke Supabase.
7. Buat file `README.md` di masing-masing `/frontend` dan `/backend` berisi cara menjalankan aplikasi secara lokal (langkah instalasi dependency, cara run dev server).
8. Setelah semua langkah di atas selesai, buat ringkasan akhir: apa yang sudah jadi, apa yang belum, dan rekomendasi task berikutnya — lalu update `docs/PROGRESS.md`, `docs/TASKS.md`, dan `docs/CHANGELOG.md`.

## 5. Larangan Eksplisit

- JANGAN membuat akun eksternal apa pun (Supabase, Anthropic, GitHub, hosting) — developer akan membuat sendiri dan memberikan credential-nya.
- JANGAN menjalankan migration database ke instance production/cloud tanpa konfirmasi.
- JANGAN commit file `.env` yang berisi nilai asli ke git.
- JANGAN mengisi data laporan keuangan dengan angka contoh/dummy yang terlihat seperti data BBCA asli — gunakan data kosong/placeholder yang jelas-jelas ditandai sebagai contoh (misal `"PLACEHOLDER — belum ada data asli"`).
- JANGAN mengubah keputusan di `docs/DECISIONS.md` tanpa menuliskan alasan dan meminta konfirmasi eksplisit.
