# PROGRESS — Catatan Kemajuan Project

Dokumen ini mencatat apa yang sudah selesai dikerjakan di setiap sesi.

---

## Fase 0 — Fondasi

### Sesi 1 (Inisialisasi Project)

**Tanggal**: Juli 2026  
**Status**: ✅ Selesai sebagian

**Yang diselesaikan:**
- Dibuat struktur folder repo: `/frontend`, `/backend`, `/docs`
- Dibuat folder dokumentasi `/docs` dengan file:
  - `README.md`, `PROJECT_PLAN.md`, `ROADMAP.md`, `TASKS.md`, `DECISIONS.md`, `PROBLEMS.md`
- Diinisialisasi `/frontend` dengan Next.js (App Router, TypeScript, TailwindCSS)
  - Halaman landing page placeholder: "AI Equity Research Platform — IDX"
- Dibuat struktur Clean Architecture di `/backend`:
  - `/backend/domain/models.py` — entities: `Stock`, `FinancialStatement`, `FinancialRatio`
  - `/backend/application/use_cases.py` — placeholder: `CalculateFinancialRatios`, `GetStockSummary`
  - `/backend/infrastructure/__init__.py` — folder infrastructure (kosong)

**Yang belum selesai (dilanjut sesi berikutnya):**
- `main.py` dan endpoint `/health` belum ada
- `infrastructure/providers.py` belum ada
- `.env.example` belum ada
- Skema database SQL belum ada
- `README.md` backend belum ada
- `docs/PROGRESS.md` dan `docs/CHANGELOG.md` belum ada

---

### Sesi 2 (Melengkapi Fase 0)

**Tanggal**: 12 Juli 2026  
**Status**: ✅ Selesai — Fase 0 lengkap

**Yang diselesaikan:**

1. **Backend FastAPI — Entry Point & API Layer**
   - Dibuat `/backend/api/__init__.py` dan `/backend/api/routes.py`
   - Dibuat `/backend/main.py` dengan CORS middleware
   - Endpoint `GET /health` mengembalikan status, timestamp, dan versi API
   - Endpoint `GET /` mengembalikan info API dan link ke `/docs`

2. **Infrastructure Layer — Interface Provider**
   - Dibuat `/backend/infrastructure/providers.py`
   - Abstract interface `IFinancialDataProvider` dengan 4 method:
     - `get_stock()`, `get_all_stocks()`, `get_financial_statements()`, `get_latest_financial_statement()`
   - Implementasi `InMemoryFinancialDataProvider` untuk testing/development

3. **Environment Configuration**
   - Dibuat `/backend/.env.example` dengan semua variabel: `DATABASE_URL`, `ANTHROPIC_API_KEY`, `APP_ENV`, `PORT`, `FRONTEND_URL`
   - Dibuat `/frontend/.env.example` dengan: `NEXT_PUBLIC_API_URL`, placeholder Supabase

4. **Skema Database SQL**
   - Dibuat `/backend/infrastructure/migrations/001_create_tables.sql`
   - Tabel `stocks`: id (UUID), ticker, name, sector, sub_sector, description
   - Tabel `financial_statements`: laporan keuangan lengkap (income statement, balance sheet, cash flow)
   - Tabel `financial_ratios`: PER, PBV, ROE, ROA, DER, EPS, NPM, current ratio
   - Auto-update trigger untuk kolom `updated_at`
   - ⚠️ BELUM dieksekusi — menunggu konfirmasi developer

5. **README Backend**
   - Dibuat `/backend/README.md` dengan instruksi lengkap: instalasi, virtual environment, menjalankan server
   - Dibuat `/backend/requirements.txt` dengan dependency minimal Fase 0

6. **Dokumentasi**
   - Dibuat `docs/PROGRESS.md` (file ini)
   - Dibuat `docs/CHANGELOG.md`
   - Di-update `docs/TASKS.md` (centang task yang selesai)

---

## Fase 1 — MVP Fundamental (Belum Dimulai)

Menunggu:
- Developer setup Supabase dan isi `DATABASE_URL` di `.env`
- Konfirmasi untuk jalankan migration SQL ke Supabase
- Kumpulkan data laporan keuangan BBCA (dari idx.co.id) untuk dimasukkan via CSV
