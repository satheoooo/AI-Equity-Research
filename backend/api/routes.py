"""
API Layer — Route Definitions

File ini mendefinisikan semua route/endpoint FastAPI.

Aturan layer ini:
  ✅ BOLEH memanggil use case dari application layer
  ✅ BOLEH menggunakan Pydantic untuk validasi request/response
  ❌ TIDAK BOLEH langsung query database
  ❌ TIDAK BOLEH mengandung business logic (kalkulasi, dll.)

Catatan untuk pemula:
  APIRouter memungkinkan kita memisahkan route per fitur (health, stocks, ratios)
  lalu digabungkan di main.py menggunakan app.include_router().
"""

from fastapi import APIRouter
from datetime import datetime, timezone

# Router untuk endpoint kesehatan sistem (tidak perlu auth)
router = APIRouter()


# ─────────────────────────────────────────────────────────────────────────────
# GET /health
# Endpoint untuk mengecek apakah server FastAPI berjalan dengan normal.
# Biasa dipakai oleh monitoring, deployment pipeline, atau frontend sebelum
# melakukan request lainnya.
# ─────────────────────────────────────────────────────────────────────────────
@router.get("/health", tags=["System"])
def health_check():
    """
    Mengecek status API.

    Response:
      - status: "ok" jika server berjalan normal
      - timestamp: waktu server saat request diterima (UTC)
      - version: versi API (akan diupdate setiap rilis fitur baru)
    """
    return {
        "status": "ok",
        "message": "AI Equity Research API berjalan normal.",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "version": "0.1.0",
    }
