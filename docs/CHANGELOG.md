# CHANGELOG — Riwayat Perubahan

Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [0.2.0] — 2026-07-12 — Fase 0 Lengkap

### Added
- `backend/main.py` — entry point FastAPI dengan CORS middleware
- `backend/api/__init__.py` — inisialisasi API layer
- `backend/api/routes.py` — route definitions; endpoint `GET /health` dan `GET /`
- `backend/infrastructure/providers.py`:
  - Abstract interface `IFinancialDataProvider`
  - Implementasi `InMemoryFinancialDataProvider` untuk testing
- `backend/.env.example` — template environment variable backend
- `frontend/.env.example` — template environment variable frontend
- `backend/infrastructure/migrations/001_create_tables.sql`:
  - Tabel `stocks` (UUID, ticker, name, sector)
  - Tabel `financial_statements` (laporan keuangan lengkap + constraint UNIQUE per ticker+period)
  - Tabel `financial_ratios` (PER, PBV, ROE, ROA, DER, EPS, NPM, current_ratio)
  - Auto-update trigger `updated_at` untuk semua tabel
- `backend/README.md` — dokumentasi cara instalasi dan menjalankan server
- `backend/requirements.txt` — dependency Python minimal Fase 0
- `docs/PROGRESS.md` — log kemajuan project
- `docs/CHANGELOG.md` — file ini

### Changed
- `docs/TASKS.md` — update checkbox task yang sudah selesai

---

## [0.1.0] — Juli 2026 — Inisialisasi Project

### Added
- Struktur folder repo: `/frontend`, `/backend`, `/docs`
- `/docs/README.md` — overview project
- `/docs/PROJECT_PLAN.md` — scope dan batasan
- `/docs/ROADMAP.md` — fase pengembangan
- `/docs/TASKS.md` — daftar task aktif
- `/docs/DECISIONS.md` — Architecture Decision Records (ADR-001 s/d ADR-005)
- `/docs/PROBLEMS.md` — risiko yang teridentifikasi
- `/frontend/` — Next.js dengan App Router, TypeScript, TailwindCSS
  - Halaman landing page: "AI Equity Research Platform — IDX"
  - `/frontend/README.md`
- `/backend/domain/models.py` — entities: `Stock`, `FinancialStatement`, `FinancialRatio`
- `/backend/application/use_cases.py` — placeholder: `CalculateFinancialRatios`, `GetStockSummary`
- Clean Architecture folder structure di `/backend`
