# PROJECT PLAN — AI Equity Research Platform IDX

## 1. Latar Belakang & Visi

Membangun platform riset saham IDX berbasis AI yang membantu investor ritel Indonesia memahami **kenapa** harga saham bergerak — bukan hanya menampilkan angka, tapi menjelaskan konteks di baliknya (teknikal, fundamental, berita, makro).

## 2. Konteks & Batasan (Constraints)

Ini adalah fondasi dari semua keputusan teknis di project ini:

- **Tim**: 1 orang (solo developer).
- **Level pengalaman**: Pemula (baru belajar programming).
- **Implikasi**: Scope harus dipecah sangat kecil, arsitektur harus sederhana tapi benar (Clean Architecture level pemula, bukan over-engineering), dan setiap fitur harus diajarkan sambil dibangun.

## 3. Definisi MVP (Fase 1)

**Fokus MVP pertama: Modul Analisis Fundamental & Laporan Keuangan**, untuk satu saham dulu sebagai contoh (misal BBCA), sebelum diperluas ke banyak saham.

### Fitur yang termasuk MVP:
1. Menampilkan laporan keuangan (Laba Rugi, Neraca, Arus Kas) dari beberapa periode.
2. Menghitung rasio fundamental utama: PER, PBV, ROE, ROA, DER, EPS, NPM, Current Ratio.
3. Menampilkan tren rasio dari waktu ke waktu (grafik sederhana).
4. AI Chat yang bisa menjelaskan kondisi fundamental perusahaan berdasarkan data di atas, disertai confidence score dan disclaimer risiko.

### Yang **BELUM** termasuk MVP (sengaja ditunda):
- Data realtime harga saham
- Analisis teknikal & candlestick chart
- Berita & sentimen otomatis
- Portfolio & watchlist multi-user
- Prediksi harga & screening pasar
- Data untuk 900+ saham sekaligus (cukup 1-3 saham contoh dulu)

## 4. Target Pengguna

Investor ritel Indonesia pemula-menengah yang ingin memahami fundamental saham tanpa harus paham istilah keuangan yang rumit.

## 5. Kriteria Sukses MVP

- Developer (Anda) bisa menjalankan aplikasi end-to-end di local: input data laporan keuangan → sistem hitung rasio → AI jelaskan hasilnya dalam bahasa sederhana.
- Arsitektur sudah terpisah rapi (data provider bisa diganti tanpa mengubah logic bisnis).
- Anda memahami setiap konsep keuangan yang dipakai (PER, PBV, ROE, dst) dan setiap keputusan teknis yang diambil.

## 6. Prinsip Pengembangan

- Iteratif, satu fitur kecil selesai penuh sebelum lanjut ke fitur berikutnya.
- Tidak ada data yang dikarang (never invent market data) — jika data tidak tersedia, sistem harus jujur menyatakan itu.
- Semua prediksi/analisa AI harus membedakan fakta vs opini vs asumsi vs prediksi.
