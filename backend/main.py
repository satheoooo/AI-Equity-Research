"""
Entry Point — FastAPI Application

File ini adalah titik masuk utama backend.
Jalankan dengan perintah (dari folder /backend):

    uvicorn main:app --reload

Penjelasan flag:
  main      → nama file ini (main.py)
  app       → nama variabel FastAPI di bawah
  --reload  → server otomatis restart saat kode berubah (hanya untuk development)

Cara akses dokumentasi API otomatis (setelah server jalan):
  http://localhost:8000/docs      → Swagger UI (interaktif)
  http://localhost:8000/redoc     → ReDoc (lebih rapi untuk dibaca)
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.routes import router

# ─────────────────────────────────────────────────────────────────────────────
# Inisialisasi aplikasi FastAPI
# ─────────────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="AI Equity Research API",
    description=(
        "Backend API untuk platform analisis fundamental saham IDX. "
        "Menyediakan data laporan keuangan, kalkulasi rasio, dan AI insights."
    ),
    version="0.1.0",
    docs_url="/docs",       # Swagger UI
    redoc_url="/redoc",     # ReDoc
)

# ─────────────────────────────────────────────────────────────────────────────
# CORS (Cross-Origin Resource Sharing)
# Izinkan frontend (Next.js di localhost:3000) untuk memanggil API ini.
# Di production, ganti allow_origins dengan domain frontend yang sebenarnya.
# ─────────────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",   # Next.js dev server
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─────────────────────────────────────────────────────────────────────────────
# Daftarkan semua router
# ─────────────────────────────────────────────────────────────────────────────
app.include_router(router)


# ─────────────────────────────────────────────────────────────────────────────
# Root endpoint — redirect info ke /docs
# ─────────────────────────────────────────────────────────────────────────────
@app.get("/", tags=["Root"])
def root():
    """Halaman root — mengarahkan developer ke dokumentasi API."""
    return {
        "message": "AI Equity Research API",
        "docs": "/docs",
        "health": "/health",
    }
