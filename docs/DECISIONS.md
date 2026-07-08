# DECISIONS — Architecture Decision Record (ADR)

Setiap keputusan penting dicatat di sini beserta alasannya, supaya di masa depan (atau saat lupa) Anda bisa memahami *kenapa* sebuah keputusan diambil.

---

## ADR-001: Pemisahan Frontend (Next.js) & Backend (FastAPI)

**Keputusan**: Frontend dan backend dipisah, bukan menggunakan Next.js API routes untuk semua logic.

**Alasan**: Logic analisis keuangan dan AI membutuhkan ekosistem Python (pandas, numpy, integrasi mudah dengan Anthropic SDK). Next.js API routes (Node.js/TypeScript) kurang matang untuk data science. Memisahkan keduanya juga mengajarkan konsep arsitektur client-server yang jelas.

**Alternatif yang dipertimbangkan**: Full-stack Next.js saja (lebih simpel untuk pemula, tapi membatasi kemampuan analisis data & AI di masa depan). Ditolak karena visi jangka panjang platform membutuhkan kemampuan data processing yang kuat.

---

## ADR-002: Database PostgreSQL via Supabase

**Keputusan**: Menggunakan PostgreSQL yang di-hosting Supabase, bukan self-hosted database.

**Alasan**: Sebagai pemula solo developer, mengelola server database sendiri menambah beban operasional yang tidak perlu di tahap awal. Supabase menyediakan PostgreSQL gratis (tier awal) plus auth siap pakai.

---

## ADR-003: MVP Dimulai dari Analisis Fundamental, Bukan Data Realtime/AI Chat

**Keputusan**: Fitur pertama yang dibangun adalah modul Analisis Fundamental & Laporan Keuangan.

**Alasan**: Sesuai preferensi pengguna dan juga alasan teknis — AI Chat dan prediksi harga membutuhkan fondasi data yang solid agar tidak menghasilkan analisis yang salah/halusinasi. Data fundamental (laporan keuangan) relatif stabil (tidak realtime), sehingga cocok untuk belajar arsitektur dasar tanpa tekanan performa/latency data streaming.

---

## ADR-004: Strategi Sumber Data — Manual/CSV Dulu, Bukan Langsung API Berbayar

**Keputusan**: MVP menggunakan data manual/CSV yang diinput dari laporan keuangan resmi IDX, dengan abstraksi `IFinancialDataProvider` agar sumber data mudah diganti nanti.

**Alasan**: Ada beberapa vendor API pihak ketiga untuk data IDX (Sectors.app, Invezgo, DataSectors) yang menyediakan data fundamental & harga saham lewat REST API, tapi semuanya berbayar. Sebagai pemula, penting untuk memahami *bentuk data* dan *cara menghitung rasio* terlebih dahulu sebelum bergantung pada API eksternal. Dengan pola Dependency Inversion (interface provider), migrasi ke API berbayar nanti tidak akan mengubah logic bisnis inti.

**Alternatif yang dipertimbangkan**: Langsung scraping idx.co.id (kompleks untuk pemula, format XBRL/PDF) atau langsung berlangganan Sectors.app/Invezgo (biaya di awal sebelum produk tervalidasi). Keduanya ditunda ke fase lanjutan.

---

## ADR-005: Charting Menggunakan TradingView Lightweight Charts

**Keputusan**: Menggunakan library open-source TradingView Lightweight Charts untuk candlestick chart (di Fase 2).

**Alasan**: Gratis, ringan, dan menghasilkan tampilan chart profesional setara platform trading, tanpa perlu membangun chart engine dari nol.
