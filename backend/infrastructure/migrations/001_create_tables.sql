-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 001: Create Initial Tables
--
-- Tabel yang dibuat:
--   1. stocks              — daftar saham yang terdaftar di IDX
--   2. financial_statements — laporan keuangan per periode per saham
--   3. financial_ratios    — rasio fundamental yang sudah dihitung
--
-- CARA MENJALANKAN (di Supabase):
--   1. Buka Supabase Dashboard → SQL Editor
--   2. Paste seluruh isi file ini
--   3. Klik "Run"
--
-- ⚠️  JANGAN jalankan ke database production sebelum dikonfirmasi developer!
--     File ini hanya untuk review dan diskusi terlebih dahulu.
--
-- Catatan desain:
--   - Semua tabel menggunakan UUID sebagai primary key (lebih aman dari integer
--     auto-increment untuk sistem distributed dan API publik)
--   - Semua nilai keuangan disimpan dalam Rupiah (IDR) sebagai BIGINT
--     (integer, bukan float) untuk menghindari floating-point error pada
--     perhitungan keuangan
--   - Kolom yang belum ada datanya diizinkan NULL — JANGAN isi dengan angka
--     perkiraan
-- ─────────────────────────────────────────────────────────────────────────────


-- ─────────────────────────────────────────────────────────────────────────────
-- Extension: uuid-ossp
-- Untuk generate UUID otomatis menggunakan gen_random_uuid()
-- Supabase sudah mengaktifkan ini secara default
-- ─────────────────────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ─────────────────────────────────────────────────────────────────────────────
-- Tabel 1: stocks
-- Menyimpan informasi dasar setiap emiten/saham yang terdaftar di IDX.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS stocks (
    -- Identitas
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticker      VARCHAR(10) NOT NULL UNIQUE,  -- Kode saham, contoh: "BBCA"
    name        TEXT        NOT NULL,          -- Nama perusahaan lengkap
    sector      VARCHAR(100),                  -- Sektor IDX, contoh: "Perbankan"
    sub_sector  VARCHAR(100),                  -- Sub-sektor (lebih spesifik)
    description TEXT,                          -- Deskripsi singkat perusahaan

    -- Metadata
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index untuk pencarian cepat berdasarkan ticker (paling sering dipakai)
CREATE INDEX IF NOT EXISTS idx_stocks_ticker ON stocks (ticker);

-- Komentar kolom untuk dokumentasi di database
COMMENT ON TABLE  stocks            IS 'Daftar emiten/saham yang terdaftar di IDX';
COMMENT ON COLUMN stocks.ticker     IS 'Kode saham 4 huruf (contoh: BBCA, TLKM, ASII)';
COMMENT ON COLUMN stocks.sector     IS 'Klasifikasi sektor IDX';


-- ─────────────────────────────────────────────────────────────────────────────
-- Tabel 2: financial_statements
-- Laporan keuangan per periode (kuartalan atau tahunan) per saham.
-- Semua nilai moneter dalam satuan Rupiah penuh (IDR), bukan dalam jutaan/miliaran.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS financial_statements (
    -- Identitas
    id              UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
    stock_id        UUID    NOT NULL REFERENCES stocks(id) ON DELETE CASCADE,
    ticker          VARCHAR(10) NOT NULL,   -- Denormalized untuk kemudahan query
    period          VARCHAR(20) NOT NULL,   -- Contoh: "Q3-2024" atau "FY-2023"
    period_end_date DATE    NOT NULL,       -- Tanggal akhir periode laporan
    period_type     VARCHAR(10) NOT NULL    -- "quarterly" atau "annual"
        CHECK (period_type IN ('quarterly', 'annual')),

    -- ── Laba Rugi (Income Statement) — dalam IDR ──────────────────────────
    revenue             BIGINT,   -- Pendapatan/penjualan bersih
    gross_profit        BIGINT,   -- Laba kotor (revenue - HPP)
    operating_income    BIGINT,   -- Laba operasional (EBIT)
    net_income          BIGINT,   -- Laba bersih

    -- ── Neraca (Balance Sheet) — dalam IDR ───────────────────────────────
    total_assets        BIGINT,   -- Total aset
    total_liabilities   BIGINT,   -- Total liabilitas/kewajiban
    total_equity        BIGINT,   -- Total ekuitas pemegang saham
    cash_and_equivalents BIGINT,  -- Kas & setara kas
    current_assets      BIGINT,   -- Aset lancar (untuk current ratio)
    current_liabilities BIGINT,   -- Kewajiban lancar (untuk current ratio)

    -- ── Arus Kas (Cash Flow) — dalam IDR ─────────────────────────────────
    operating_cash_flow  BIGINT,  -- Arus kas dari operasi
    investing_cash_flow  BIGINT,  -- Arus kas dari investasi
    financing_cash_flow  BIGINT,  -- Arus kas dari pendanaan

    -- ── Data Pasar (untuk PER, PBV) ──────────────────────────────────────
    shares_outstanding  BIGINT,         -- Jumlah saham beredar
    market_price        NUMERIC(15, 2), -- Harga saham penutupan akhir periode (IDR)

    -- ── Sumber Data ──────────────────────────────────────────────────────
    data_source         VARCHAR(100),   -- Contoh: "IDX Annual Report 2023", "CSV Manual"

    -- Metadata
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Constraint: satu saham hanya boleh punya satu laporan per periode
    UNIQUE (ticker, period)
);

-- Index untuk query yang sering dilakukan
CREATE INDEX IF NOT EXISTS idx_fs_ticker         ON financial_statements (ticker);
CREATE INDEX IF NOT EXISTS idx_fs_period_end     ON financial_statements (period_end_date DESC);
CREATE INDEX IF NOT EXISTS idx_fs_ticker_period  ON financial_statements (ticker, period_end_date DESC);

COMMENT ON TABLE  financial_statements IS 'Laporan keuangan per periode per saham (dalam IDR)';
COMMENT ON COLUMN financial_statements.period IS 'Kode periode: Q1-2024, Q2-2024, Q3-2024, Q4-2024, FY-2024';
COMMENT ON COLUMN financial_statements.market_price IS 'Harga penutupan saham pada akhir periode laporan';


-- ─────────────────────────────────────────────────────────────────────────────
-- Tabel 3: financial_ratios
-- Rasio fundamental yang sudah dihitung dari financial_statements.
-- Kolom ini diisi oleh backend (use case CalculateFinancialRatios),
-- BUKAN dihitung ulang setiap query untuk efisiensi.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS financial_ratios (
    -- Identitas
    id                  UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
    statement_id        UUID    NOT NULL REFERENCES financial_statements(id) ON DELETE CASCADE,
    ticker              VARCHAR(10) NOT NULL,  -- Denormalized untuk kemudahan query
    period              VARCHAR(20) NOT NULL,  -- Sama dengan financial_statements.period

    -- ── Rasio Valuasi ─────────────────────────────────────────────────────
    per     NUMERIC(10, 2),  -- Price-to-Earnings Ratio (kali)
    pbv     NUMERIC(10, 2),  -- Price-to-Book Value (kali)

    -- ── Rasio Profitabilitas ──────────────────────────────────────────────
    roe     NUMERIC(10, 4),  -- Return on Equity (desimal, bukan %)
    roa     NUMERIC(10, 4),  -- Return on Assets (desimal)
    npm     NUMERIC(10, 4),  -- Net Profit Margin (desimal)
    gpm     NUMERIC(10, 4),  -- Gross Profit Margin (desimal)

    -- ── Rasio Leverage ────────────────────────────────────────────────────
    der     NUMERIC(10, 2),  -- Debt-to-Equity Ratio (kali)

    -- ── Per Saham ─────────────────────────────────────────────────────────
    eps     NUMERIC(15, 2),  -- Earnings per Share (IDR)
    bvps    NUMERIC(15, 2),  -- Book Value per Share (IDR)

    -- ── Likuiditas ────────────────────────────────────────────────────────
    current_ratio NUMERIC(10, 2),  -- Aset lancar / kewajiban lancar

    -- Metadata
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Constraint: satu statement hanya boleh punya satu set rasio
    UNIQUE (statement_id),
    UNIQUE (ticker, period)
);

CREATE INDEX IF NOT EXISTS idx_ratios_ticker        ON financial_ratios (ticker);
CREATE INDEX IF NOT EXISTS idx_ratios_ticker_period ON financial_ratios (ticker, period);

COMMENT ON TABLE  financial_ratios IS 'Rasio fundamental yang dihitung dari financial_statements';
COMMENT ON COLUMN financial_ratios.roe IS 'Return on Equity dalam desimal (0.15 = 15%)';
COMMENT ON COLUMN financial_ratios.per IS 'Price-to-Earnings Ratio dalam kelipatan (15.5 = 15.5x)';


-- ─────────────────────────────────────────────────────────────────────────────
-- Function: update_updated_at
-- Otomatis update kolom updated_at setiap kali baris diupdate.
-- ─────────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Pasang trigger ke semua tabel
CREATE TRIGGER trg_stocks_updated_at
    BEFORE UPDATE ON stocks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_fs_updated_at
    BEFORE UPDATE ON financial_statements
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_ratios_updated_at
    BEFORE UPDATE ON financial_ratios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
