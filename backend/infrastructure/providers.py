"""
Infrastructure Layer — Data Provider Interface & Implementasi

Pola yang digunakan: Dependency Inversion Principle (DIP)
─────────────────────────────────────────────────────────
Aturannya: Application layer TIDAK BOLEH tahu *dari mana* data berasal.
Caranya: kita definisikan interface (kontrak) bernama IFinancialDataProvider.

Interface ini mendefinisikan method apa yang HARUS ada, tapi tidak peduli
apakah data berasal dari CSV, database, atau API eksternal.

Manfaatnya: ketika di masa depan kita ganti sumber data (misal dari CSV ke
Supabase PostgreSQL, atau ke API berbayar seperti Sectors.app), kita hanya
perlu membuat implementasi baru — tanpa mengubah business logic sama sekali.

Alur dependency yang benar:
  Application Layer ──uses──> IFinancialDataProvider (interface ini)
  Infrastructure Layer ──implements──> IFinancialDataProvider

Jangan pernah import langsung implementasi konkret (misal CsvFinancialDataProvider)
dari Application layer.
"""

from abc import ABC, abstractmethod
from typing import List, Optional

from domain.models import Stock, FinancialStatement


# ─────────────────────────────────────────────────────────────────────────────
# Interface: IFinancialDataProvider
# "Kontrak" yang harus dipenuhi oleh setiap implementasi sumber data.
# ABC = Abstract Base Class (cara Python mendefinisikan interface)
# ─────────────────────────────────────────────────────────────────────────────
class IFinancialDataProvider(ABC):
    """
    Interface abstrak untuk sumber data keuangan.

    Setiap implementasi konkret (CSV, Database, API) HARUS mengimplementasikan
    semua method yang ditandai @abstractmethod di bawah ini.
    """

    @abstractmethod
    def get_stock(self, ticker: str) -> Optional[Stock]:
        """
        Ambil informasi satu saham berdasarkan kode ticker.

        Args:
            ticker: Kode saham, contoh "BBCA"

        Returns:
            Objek Stock jika ditemukan, None jika tidak ada data.
        """
        ...

    @abstractmethod
    def get_all_stocks(self) -> List[Stock]:
        """
        Ambil daftar semua saham yang tersedia di sumber data.

        Returns:
            List of Stock (bisa kosong jika belum ada data).
        """
        ...

    @abstractmethod
    def get_financial_statements(
        self,
        ticker: str,
        limit: Optional[int] = None,
    ) -> List[FinancialStatement]:
        """
        Ambil riwayat laporan keuangan untuk satu saham.

        Args:
            ticker: Kode saham, contoh "BBCA"
            limit:  Jumlah periode terakhir yang diambil (None = semua)

        Returns:
            List of FinancialStatement, diurutkan dari terbaru ke terlama.
            Kosong jika tidak ada data.
        """
        ...

    @abstractmethod
    def get_latest_financial_statement(
        self,
        ticker: str,
    ) -> Optional[FinancialStatement]:
        """
        Ambil laporan keuangan periode terbaru untuk satu saham.

        Args:
            ticker: Kode saham, contoh "BBCA"

        Returns:
            FinancialStatement terbaru, atau None jika tidak ada data.
        """
        ...


# ─────────────────────────────────────────────────────────────────────────────
# Implementasi Placeholder: InMemoryFinancialDataProvider
#
# Digunakan untuk testing dan development awal sebelum CSV/database siap.
# Data disimpan di memori (dictionary Python), bukan di file atau database.
#
# CATATAN: Data di sini adalah PLACEHOLDER — bukan data keuangan asli.
# Jangan gunakan angka ini untuk keputusan investasi.
# ─────────────────────────────────────────────────────────────────────────────
class InMemoryFinancialDataProvider(IFinancialDataProvider):
    """
    Implementasi sumber data menggunakan memori Python (in-memory).

    Cocok untuk:
    - Unit testing
    - Development awal sebelum database/CSV siap
    - Demo sederhana

    Data disimpan dalam dictionary yang di-inject saat inisialisasi.
    """

    def __init__(
        self,
        stocks: Optional[List[Stock]] = None,
        statements: Optional[List[FinancialStatement]] = None,
    ):
        # Simpan data sebagai dictionary untuk lookup cepat
        self._stocks: dict[str, Stock] = {
            s.ticker: s for s in (stocks or [])
        }
        self._statements: dict[str, List[FinancialStatement]] = {}

        # Kelompokkan laporan keuangan per ticker
        for stmt in (statements or []):
            if stmt.ticker not in self._statements:
                self._statements[stmt.ticker] = []
            self._statements[stmt.ticker].append(stmt)

        # Urutkan laporan dari terbaru ke terlama berdasarkan period_end_date
        for ticker in self._statements:
            self._statements[ticker].sort(
                key=lambda s: s.period_end_date,
                reverse=True,
            )

    def get_stock(self, ticker: str) -> Optional[Stock]:
        return self._stocks.get(ticker.upper())

    def get_all_stocks(self) -> List[Stock]:
        return list(self._stocks.values())

    def get_financial_statements(
        self,
        ticker: str,
        limit: Optional[int] = None,
    ) -> List[FinancialStatement]:
        statements = self._statements.get(ticker.upper(), [])
        if limit is not None:
            return statements[:limit]
        return statements

    def get_latest_financial_statement(
        self,
        ticker: str,
    ) -> Optional[FinancialStatement]:
        statements = self._statements.get(ticker.upper(), [])
        return statements[0] if statements else None
