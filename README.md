# UMKM Odoo 18.0 ERP — CV Nusantara Roastery & Artisan Bakery

Repositori ini berisi implementasi **ERP UMKM berbasis Odoo 18.0** untuk studi kasus **CV Nusantara Roastery & Artisan Bakery** (Malang, Jawa Timur) dengan modul kustom **`umkm_erp`** (manajemen bahan baku, Bill of Materials, batch produksi & QC, gudang, penjualan B2B/B2C, serta kalkulasi margin dan PPh Final UMKM 0,5% PP 55/2022), beserta situs web showcase **AppVibe Studio** (`src/`).

---

## Struktur Proyek

```text
.
├── addons/
│   └── umkm_erp/          # Modul kustom Odoo 18.0 untuk UMKM (models, views, security, data, report, tests)
├── config/
│   └── odoo.conf          # Konfigurasi Odoo 18.0 (addons_path, PostgreSQL, port 8069)
├── docs/
│   ├── company-profile.md # Profil lengkap CV Nusantara Roastery & Artisan Bakery
│   └── erp-blueprint.md   # Blueprint arsitektur modul & model data Odoo
├── odoo/                  # Source code Odoo 18.0 (di-clone via scripts/setup-odoo.ps1)
├── scripts/
│   ├── setup-odoo.ps1     # Shallow clone https://github.com/odoo/odoo (branch 18.0) + opsi venv
│   ├── start.ps1          # Menyalakan stack Docker Compose (PostgreSQL + Odoo 18.0)
│   ├── init-db.ps1        # Inisialisasi/upgrade database & instal modul umkm_erp (+ opsi test)
│   └── stop.ps1           # Menghentikan seluruh container Docker Compose
├── docker-compose.yml     # Layanan PostgreSQL 16 + Odoo 18.0
├── .env.example           # Template environment variable (AppVibe + Odoo/PostgreSQL)
└── src/                   # Kode frontend AppVibe Studio (React + Vite)
```

---

## Prasyarat

1. **Git** (`git --version`)
2. **Opsi Docker (Direkomendasikan)**: **Docker Desktop** (WSL 2 backend aktif)
3. **Opsi Lokal Python/venv**:
   - **Python 3.10–3.12** (Odoo 18.0 direkomendasikan di Python 3.10–3.12; Python 3.13 mungkin memerlukan build tools untuk beberapa dependensi C-extension di Windows)
   - **PostgreSQL 16** lokal & **wkhtmltopdf** (untuk cetak laporan PDF QWeb)

---

## Cara Menjalankan (Opsi 1: Docker Compose — Direkomendasikan)

1. **Siapkan file `.env`**:
   ```powershell
   Copy-Item .env.example .env
   ```
   Sesuaikan nilai `POSTGRES_PASSWORD` atau `ODOO_ADMIN_PASSWORD` bila perlu.

2. **Pastikan Docker Desktop berjalan**, lalu jalankan stack:
   ```powershell
   .\scripts\start.ps1
   ```
   atau secara manual:
   ```powershell
   docker compose up -d
   ```

3. **Inisialisasi database dan instal modul `umkm_erp`**:
   ```powershell
   .\scripts\init-db.ps1
   ```
   Setelah selesai, restart container Odoo agar modul siap diakses:
   ```powershell
   docker compose restart odoo
   ```

4. **Akses Odoo ERP**:
   - URL: `http://localhost:8069`
   - Database: `umkm_nusantara`
   - Master Password: nilai `admin_passwd` di `config/odoo.conf` (default: `admin_umkm_2026`)

5. **Upgrade modul atau jalankan unit test**:
   ```powershell
   # Upgrade modul setelah perubahan kode
   .\scripts\init-db.ps1 -Upgrade

   # Jalankan unit test modul umkm_erp
   .\scripts\init-db.ps1 -Upgrade -RunTests
   ```

6. **Menghentikan layanan**:
   ```powershell
   .\scripts\stop.ps1
   ```

---

## Cara Menjalankan (Opsi 2: Lokal Python / venv dari Source Odoo)

1. **Clone source code Odoo 18.0** dan buat virtual environment:
   ```powershell
   .\scripts\setup-odoo.ps1 -Branch 18.0 -SetupVenv
   ```
   *(Catatan: Jika hanya ingin meng-clone source tanpa membuat `.venv`, jalankan `.\scripts\setup-odoo.ps1`.)*

2. **Pastikan PostgreSQL lokal berjalan** dan buat role/database `odoo`:
   ```sql
   CREATE USER odoo WITH PASSWORD 'odoo' CREATEDB SUPERUSER;
   CREATE DATABASE umkm_nusantara OWNER odoo;
   ```

3. **Sesuaikan `config/odoo.conf`** untuk mode lokal:
   - Ubah `db_host = localhost`
   - Ubah `addons_path = ./odoo/addons,./addons`

4. **Jalankan Odoo dari `.venv`**:
   ```powershell
   .\.venv\Scripts\Activate.ps1
   python .\odoo\odoo-bin -c .\config\odoo.conf -d umkm_nusantara -i umkm_erp
   ```
   Lalu buka `http://localhost:8069`.

---

## Dokumentasi Bisnis & Teknis

- Profil perusahaan, daftar bahan baku, produk jadi, BOM, pemasok, dan pelanggan: [docs/company-profile.md](docs/company-profile.md)
- Blueprint pemetaan modul Odoo, skema model kustom, dan rumus PPh Final 0,5%: [docs/erp-blueprint.md](docs/erp-blueprint.md)

---

## Frontend AppVibe Studio (Opsional)

Untuk menjalankan situs showcase AppVibe Studio (`src/`):
```powershell
npm install
npm run dev
```
