"""
Domain Layer — Entities (Model Data Inti Bisnis)

Definisi entity utama:
- Stock            : representasi satu saham di IDX
- FinancialStatement : satu periode laporan keuangan (laba rugi, neraca, arus kas)
- FinancialRatio   : rasio fundamental yang dihitung dari FinancialStatement

Catatan untuk pemula:
  Layer ini adalah "jantung" aplikasi. Dia tidak import apapun dari layer lain
  (bukan dari database, bukan dari API, bukan dari framework). Ini disebut
  prinsip Dependency Inversion — layer dalam tidak boleh bergantung pada layer luar.
"""

from dataclasses import dataclass, field
from datetime import date
from typing import Optional


# ─────────────────────────────────────────────
# Entity 1: Stock
# Merepresentasikan satu emiten/saham di IDX.
# ─────────────────────────────────────────────
@dataclass
class Stock:
    """Satu saham yang terdaftar di Bursa Efek Indonesia (IDX)."""

    ticker: str          # Kode saham, contoh: "BBCA"
    name: str            # Nama perusahaan, contoh: "PT Bank Central Asia Tbk"
    sector: str          # Sektor industri, contoh: "Perbankan"
    description: str = ""  # Deskripsi singkat perusahaan (opsional)


# ─────────────────────────────────────────────
# Entity 2: FinancialStatement
# Satu periode laporan keuangan (kuartalan/tahunan).
# ─────────────────────────────────────────────
@dataclass
class FinancialStatement:
    """
    Laporan keuangan untuk satu periode tertentu.
    Mencakup 3 komponen utama laporan keuangan:
      1. Laba Rugi (Income Statement)
      2. Neraca (Balance Sheet)
      3. Arus Kas (Cash Flow Statement)

    Semua nilai dalam satuan Rupiah (IDR).
    Nilai None berarti data tidak tersedia (JANGAN diisi angka perkiraan).
    """

    ticker: str          # Kode saham, foreign key ke Stock
    period: str          # Periode laporan, contoh: "Q3-2024" atau "FY-2023"
    period_end_date: date  # Tanggal akhir periode laporan

    # ── Laba Rugi (Income Statement) ──────────────────
    revenue: Optional[float] = None            # Pendapatan/penjualan bersih
    gross_profit: Optional[float] = None       # Laba kotor
    operating_income: Optional[float] = None   # Laba operasional (EBIT)
    net_income: Optional[float] = None         # Laba bersih

    # ── Neraca (Balance Sheet) ─────────────────────────
    total_assets: Optional[float] = None       # Total aset
    total_liabilities: Optional[float] = None  # Total liabilitas/kewajiban
    total_equity: Optional[float] = None       # Total ekuitas pemegang saham
    cash_and_equivalents: Optional[float] = None  # Kas & setara kas

    # ── Arus Kas (Cash Flow Statement) ────────────────
    operating_cash_flow: Optional[float] = None   # Arus kas dari operasi
    investing_cash_flow: Optional[float] = None   # Arus kas dari investasi
    financing_cash_flow: Optional[float] = None   # Arus kas dari pendanaan

    # ── Data pasar (diperlukan untuk rasio PER, PBV) ──
    shares_outstanding: Optional[float] = None    # Jumlah saham beredar
    market_price: Optional[float] = None          # Harga pasar saat periode tersebut


# ─────────────────────────────────────────────
# Entity 3: FinancialRatio
# Rasio yang sudah dihitung dari FinancialStatement.
# ─────────────────────────────────────────────
@dataclass
class FinancialRatio:
    """
    Rasio fundamental keuangan untuk satu periode.
    Dihitung dari data FinancialStatement oleh Application layer (use cases).

    Penjelasan rasio:
      PER  (Price-to-Earnings)  : harga / laba per saham. Makin rendah = makin murah.
      PBV  (Price-to-Book)      : harga / nilai buku per saham.
      ROE  (Return on Equity)   : laba bersih / ekuitas. Efisiensi menggunakan modal sendiri.
      ROA  (Return on Assets)   : laba bersih / total aset. Efisiensi menggunakan aset.
      DER  (Debt-to-Equity)     : total utang / ekuitas. Makin tinggi = makin berisiko.
      EPS  (Earnings per Share) : laba bersih / jumlah saham beredar.
      NPM  (Net Profit Margin)  : laba bersih / pendapatan. % keuntungan dari penjualan.

    Nilai None berarti tidak bisa dihitung (data tidak tersedia atau pembagi = 0).
    """

    ticker: str
    period: str

    per: Optional[float] = None   # Price-to-Earnings Ratio
    pbv: Optional[float] = None   # Price-to-Book Value
    roe: Optional[float] = None   # Return on Equity (%)
    roa: Optional[float] = None   # Return on Assets (%)
    der: Optional[float] = None   # Debt-to-Equity Ratio
    eps: Optional[float] = None   # Earnings per Share (Rp)
    npm: Optional[float] = None   # Net Profit Margin (%)
    current_ratio: Optional[float] = None  # Aset lancar / kewajiban lancar
