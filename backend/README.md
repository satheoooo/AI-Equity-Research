# Backend — AI Equity Research API

Server API berbasis **FastAPI (Python)** untuk platform analisis fundamental saham IDX.

---

## Prasyarat

Pastikan software berikut sudah terinstal:

| Software | Versi Minimum | Cek Instalasi |
|---|---|---|
| Python | 3.11+ | `python --version` |
| pip | terbaru | `pip --version` |

> **Rekomendasi**: gunakan Python virtual environment agar dependency proyek ini tidak tercampur dengan Python sistem.

---

## Instalasi & Setup

### 1. Masuk ke folder backend

```bash
cd backend
```

### 2. Buat virtual environment

```bash
# Windows (PowerShell)
python -m venv venv
.\venv\Scripts\Activate.ps1

# Mac/Linux
python -m venv venv
source venv/bin/activate
```

> Setelah aktif, prompt terminal akan berubah menjadi `(venv) ...`

### 3. Install dependency

```bash
pip install -r requirements.txt
```

> Jika `requirements.txt` belum ada, install manual dulu:
> ```bash
> pip install fastapi uvicorn python-dotenv
> pip freeze > requirements.txt
> ```

### 4. Buat file `.env`

```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

Buka file `.env` dan isi nilai yang diperlukan (minimal `DATABASE_URL` untuk fitur database).

---

## Menjalankan Server (Development)

```bash
uvicorn main:app --reload
```

Server akan berjalan di: **http://localhost:8000**

| URL | Keterangan |
|---|---|
| `http://localhost:8000/` | Root — info API |
| `http://localhost:8000/health` | Health check — cek server jalan |
| `http://localhost:8000/docs` | Swagger UI — dokumentasi interaktif |
| `http://localhost:8000/redoc` | ReDoc — dokumentasi alternatif |

---

## Struktur Folder

```
backend/
├── main.py                        # Entry point — jalankan dari sini
├── .env.example                   # Template environment variable
├── requirements.txt               # Daftar dependency Python
│
├── api/                           # Layer Presentasi (HTTP)
│   ├── __init__.py
│   └── routes.py                  # Definisi semua endpoint FastAPI
│
├── application/                   # Layer Aplikasi (Business Logic)
│   ├── __init__.py
│   └── use_cases.py               # Use cases: CalculateFinancialRatios, dll.
│
├── domain/                        # Layer Domain (Inti Bisnis)
│   ├── __init__.py
│   └── models.py                  # Entities: Stock, FinancialStatement, FinancialRatio
│
└── infrastructure/                # Layer Infrastruktur (Akses Data)
    ├── __init__.py
    ├── providers.py               # Interface IFinancialDataProvider + implementasi
    └── migrations/
        └── 001_create_tables.sql  # Skema database (review dulu sebelum dijalankan)
```

---

## Arsitektur

Project ini mengikuti **Clean Architecture**:

```
HTTP Request
    ↓
[api/routes.py]          ← Layer Presentasi: terima request, kembalikan response
    ↓
[application/use_cases.py] ← Layer Aplikasi: business logic
    ↓
[infrastructure/providers.py] ← Layer Infrastruktur: akses data (CSV/DB/API)
    ↓
[domain/models.py]       ← Layer Domain: definisi entity (tidak bergantung ke siapapun)
```

Prinsip utama: **setiap layer hanya boleh bergantung ke layer di bawahnya**, tidak pernah ke atas.

---

## Dependency Utama

| Package | Kegunaan |
|---|---|
| `fastapi` | Web framework untuk membangun REST API |
| `uvicorn` | ASGI server untuk menjalankan FastAPI |
| `python-dotenv` | Membaca file `.env` |
| `pydantic` | Validasi data (sudah termasuk dalam FastAPI) |

---

## Pertanyaan & Masalah

Jika menemukan error, cek dulu:
1. Apakah virtual environment sudah diaktifkan? (ada `(venv)` di prompt)
2. Apakah sudah `pip install -r requirements.txt`?
3. Apakah file `.env` sudah dibuat dari `.env.example`?
