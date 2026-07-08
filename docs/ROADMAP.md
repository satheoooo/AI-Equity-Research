# ROADMAP — AI Equity Research Platform IDX

Catatan: estimasi waktu dihitung untuk solo developer pemula, belajar sambil membangun. Realistis, bukan best-case.

## Fase 0 — Fondasi (± 2-3 minggu)

- Setup repo, struktur folder (Clean Architecture dasar)  
- Setup Next.js \+ FastAPI \+ PostgreSQL (Supabase)  
- Belajar dasar: Python, REST API, Git workflow  
- Desain skema database awal (Stock, FinancialStatement, Ratio)

## Fase 1 — MVP: Analisis Fundamental & Laporan Keuangan (± 4-6 minggu)

- Input data laporan keuangan (manual/CSV) untuk 1-3 saham contoh  
- Kalkulasi rasio fundamental (PER, PBV, ROE, ROA, DER, EPS, dst)  
- Tampilan UI laporan keuangan \+ grafik tren rasio  
- AI Chat dasar: menjelaskan kondisi fundamental \+ confidence score \+ disclaimer

## Fase 2 — Perluasan Data & Chart Harga (± 4-6 minggu)

- Integrasi data harga saham (mulai dari data delay/gratis)  
- Candlestick chart (TradingView Lightweight Charts)  
- Analisis teknikal dasar (Moving Average, RSI, MACD)  
- Watchlist sederhana

## Fase 3 — Berita, Sentimen & AI yang Lebih Kuat (± 6-8 minggu)

- Integrasi sumber berita  
- AI news summarization  
- Analisis sentimen dasar  
- AI Chat: menjelaskan pergerakan harga berdasarkan gabungan data teknikal \+ fundamental \+ berita

## Fase 4 — Portfolio, Kondisi Makro, Prediksi Probabilistik (± 8-12 minggu)

- Portfolio tracking & analisis risiko  
- Data kondisi makroekonomi (inflasi, suku bunga, kurs)  
- Model prediksi probabilistik \+ confidence score \+ risk analysis  
- Alerts

## Fase 5 — Scaling ke Banyak Saham & Produksi Penuh

- Perluasan ke seluruh saham IDX  
- Pertimbangkan upgrade ke data provider berbayar (realtime)  
- Optimasi performa, caching, monitoring  
- Hardening keamanan untuk production

---

**Catatan penting**: roadmap ini akan diperbarui setiap fase selesai berdasarkan pembelajaran nyata, bukan dipatok kaku di awal.  
