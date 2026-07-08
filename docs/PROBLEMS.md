# PROBLEMS & RISIKO

Log ini mencatat masalah teknis yang ditemukan maupun risiko yang perlu diwaspadai, beserta status penyelesaiannya.

Format: `[Tanggal] — [Status] — Deskripsi masalah/risiko — Solusi/mitigasi`

---

**2026-07-07 — [Diwaspadai, belum terjadi]** — Data fundamental IDX resmi (idx.co.id) berbentuk laporan PDF/XBRL yang tidak selalu mudah diparsing otomatis.
→ *Mitigasi*: untuk MVP, input data dilakukan manual ke CSV terlebih dahulu. Parsing otomatis XBRL akan dipelajari di fase lanjutan.

**2026-07-07 — [Diwaspadai, belum terjadi]** — Sebagai pemula, risiko terbesar adalah scope creep (mencoba membangun terlalu banyak fitur sekaligus).
→ *Mitigasi*: disiplin mengikuti ROADMAP.md dan TASKS.md, satu fase selesai penuh sebelum fase berikutnya dimulai.

**2026-07-07 — [Diwaspadai, belum terjadi]** — Data realtime resmi dari IDX/KSEI memerlukan lisensi berbayar dan proses approval resmi.
→ *Mitigasi*: MVP tidak menggunakan data realtime. Realtime baru dipertimbangkan di Fase 5 (produksi) setelah validasi produk.

---
*Tambahkan entri baru di bagian bawah setiap kali menemukan bug, blocker, atau risiko baru.*
