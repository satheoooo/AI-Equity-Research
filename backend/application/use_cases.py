"""
Application Layer — Use Cases (Business Logic)

Use case adalah satu "aksi bisnis" yang bisa dilakukan pengguna atau sistem.
Contoh: "Hitung rasio keuangan dari laporan keuangan yang ada."

Layer ini:
  ✅ BOLEH  menggunakan domain entities (dari domain/models.py)
  ✅ BOLEH  memanggil interface provider (dari infrastructure/providers.py)
  ❌ TIDAK BOLEH langsung query database
  ❌ TIDAK BOLEH import FastAPI atau library HTTP

─────────────────────────────────────────────────────────────────────────────
PLACEHOLDER — Fase 0
Implementasi nyata (CalculateFinancialRatios, GetStockSummary, dll.)
akan dikerjakan di Fase 1.
─────────────────────────────────────────────────────────────────────────────
"""

from typing import Optional
from domain.models import FinancialStatement, FinancialRatio


# ─────────────────────────────────────────────────────────────────────────────
# Use Case: CalculateFinancialRatios
# Input  : satu FinancialStatement
# Output : FinancialRatio yang sudah dihitung
# ─────────────────────────────────────────────────────────────────────────────
class CalculateFinancialRatios:
    """
    Menghitung rasio keuangan fundamental dari data laporan keuangan.

    Cara pakai (akan diimplementasi di Fase 1):
        use_case = CalculateFinancialRatios()
        rasio = use_case.execute(laporan_keuangan)
    """

    def execute(self, statement: FinancialStatement) -> FinancialRatio:
        """
        PLACEHOLDER — belum diimplementasi.
        Fase 1 akan mengisi logika kalkulasi: PER, PBV, ROE, ROA, DER, EPS, NPM.
        """
        # TODO (Fase 1): implementasi kalkulasi rasio
        # Contoh: roe = (net_income / total_equity) * 100  jika data tersedia
        raise NotImplementedError(
            "CalculateFinancialRatios belum diimplementasi. "
            "Akan dikerjakan di Fase 1."
        )


# ─────────────────────────────────────────────────────────────────────────────
# Use Case: GetStockSummary (placeholder)
# ─────────────────────────────────────────────────────────────────────────────
class GetStockSummary:
    """
    PLACEHOLDER — Mengambil ringkasan informasi satu saham beserta rasio terkini.
    Akan diimplementasi di Fase 1.
    """

    def execute(self, ticker: str):
        # TODO (Fase 1): implementasi
        raise NotImplementedError(
            "GetStockSummary belum diimplementasi. "
            "Akan dikerjakan di Fase 1."
        )
