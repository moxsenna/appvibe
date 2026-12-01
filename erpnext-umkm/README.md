# PT SuryaBeku Rekayasa Nusantara — ERPNext v15 UMKM Implementation

Full production-grade **ERPNext v15** (`frappe/erpnext` `version-15`), **Frappe HRMS v15** (`frappe/hrms` `version-15`), and custom Frappe application **`suryabeku_erp`** for **PT SuryaBeku Rekayasa Nusantara (`SBRN`)**, a solar-powered cold-chain manufacturing & IoT telemetry engineering UMKM based in Pasuruan / Surabaya, East Java.

---

## 1. Quick Start (One-Command Bring-Up)

### Prerequisites
- Docker Desktop / Docker Engine with Buildx + Docker Compose v2+
- Minimum 4 GB RAM allocated to Docker (6–8 GB recommended for MariaDB + Redis + Gunicorn + Workers + Node asset build)
- Port `8080` available on host (isolated from root Odoo stack on `8069`/`8072`/`5432`)

### Windows (PowerShell)
```powershell
cd erpnext-umkm
.\scripts\init-erpnext.ps1
```

### Linux / macOS (Bash)
```bash
cd erpnext-umkm
chmod +x scripts/init-erpnext.sh
./scripts/init-erpnext.sh
```

> **Options**:
> - PowerShell: `.\scripts\init-erpnext.ps1 -Rebuild` (no-cache image rebuild), `-ResetData` (wipe volumes & fresh DB), `-SkipSeed`
> - Bash: `./scripts/init-erpnext.sh --rebuild`, `--reset`, `--skip-seed`

### Access URL & Default Credentials
| Item | Value |
| :--- | :--- |
| **Web Desk URL** | `http://localhost:8080` *(or `http://suryabeku.localhost:8080`)* |
| **Site Name** | `suryabeku.localhost` |
| **Administrator User** | `Administrator` |
| **Administrator Password** | `admin` *(configurable in `.env` via `ADMIN_PASSWORD`)* |
| **MariaDB Root Password** | `suryabeku_root_pwd` *(internal network only, `.env` `DB_ROOT_PASSWORD`)* |

---

## 2. Architecture & Container Topology

The stack runs in an isolated Compose project (`suryabeku-erpnext`) and bridge network (`suryabeku-network`) with unique volumes (`suryabeku-db-data`, `suryabeku-redis-queue-data`, `suryabeku-sites`, `suryabeku-logs`):

| Service | Image / Build | Role |
| :--- | :--- | :--- |
| `db` | `mariadb:10.6` | UTF8MB4 database with `--skip-innodb-read-only-compressed` |
| `redis-cache` | `redis:6.2-alpine` | Frappe cache & session store |
| `redis-queue` | `redis:6.2-alpine` | Background job queue & Socket.IO pub/sub |
| `configurator` | Custom `suryabeku-erpnext:v15` | Generates `sites/apps.txt` & `sites/common_site_config.json` |
| `create-site` | Custom `suryabeku-erpnext:v15` | Creates `suryabeku.localhost`, installs `erpnext` + `hrms` + `suryabeku_erp`, runs `migrate` & idempotent `run_all_seeds` |
| `backend` | Custom `suryabeku-erpnext:v15` | Gunicorn WSGI server (`:8000`) |
| `frontend` | Custom `suryabeku-erpnext:v15` | Nginx reverse proxy (`8080:8080`), routes `FRAPPE_SITE_NAME_HEADER=suryabeku.localhost` |
| `websocket` | Custom `suryabeku-erpnext:v15` | Node.js Socket.IO real-time updates (`:9000`) |
| `queue-short` | Custom `suryabeku-erpnext:v15` | Bench background worker (`short,default`) |
| `queue-long` | Custom `suryabeku-erpnext:v15` | Bench background worker (`long,default,short`) |
| `scheduler` | Custom `suryabeku-erpnext:v15` | Cron/scheduled jobs (`bench schedule`) |

### ERPNext v15 vs Frappe HRMS (`frappe/hrms`) Note
In **ERPNext v15**:
- Core organizational masters (`Employee`, `Department`, `Designation`, `Branch`, `Holiday List`) are built into `frappe/erpnext` (`erpnext.setup`).
- Transactional HR & Payroll (`Salary Component`, `Salary Structure`, `Salary Structure Assignment`, `Payroll Entry`, `Salary Slip`, `Attendance`, `Leave Application`) moved to the separate **`frappe/hrms`** (`version-15`) app.
- Our `apps.json` and `Dockerfile` include `frappe/hrms` (`version-15`) by default (`INSTALL_HRMS=true`), while `suryabeku_erp` also checks `"hrms" in frappe.get_installed_apps()` defensively.

---

## 3. 8-Division Mapping (`PT SuryaBeku Rekayasa Nusantara`)

| # | Division (`Department`) | ERPNext / HRMS Modules | Custom `suryabeku_erp` Extensions |
| :---: | :--- | :--- | :--- |
| 1 | **Direksi & QA/QC** | `Quality Management`, `Buying`, `Manufacturing` | `Battery Cell QC Batch`, Workflows `PO Approval SuryaBeku` & `Work Order QC Gate` |
| 2 | **HR & General Affairs** | `Setup` (`Employee`), `HRMS` (`Attendance`, `Leave`) | Workspace `SuryaBeku HR & GA`, BPJS & PTKP fields on `Employee` |
| 3 | **Finance, Accounting & Tax** | `Accounts`, `HRMS` (`Payroll`) | `UMKM Tax Monthly Summary` (PP 55/2022 0.5% & PKP PPN 11%/PMK 131/2024), `UMKM Monthly Tax and Margin Summary` report |
| 4 | **Purchasing & Vendor Mgmt** | `Buying`, `Stock` | `PO Approval SuryaBeku` (director gate >= IDR 25M), Landed Cost for LiFePO4/DC compressors |
| 5 | **Warehouse & Cold-Chain Logistics** | `Stock` | `Item` TKDN % & technical specs, LiFePO4 QC gate on `Purchase Receipt` |
| 6 | **Manufacturing & Assembly** | `Manufacturing`, `Stock` | `Work Order` thermal pull-down & QC gate, `Manufacturing BOM Cost and WIP` report |
| 7 | **Sales, B2B/B2G & CRM** | `CRM`, `Selling` | `Sales Order` B2B/B2G/e-Katalog fields & installation project link |
| 8 | **Field Installation & IoT Support** | `Projects`, `Support`, `Maintenance`, `Assets` | `Cold Chain Telemetry Log`, `Field Commissioning Checklist`, IoT ingest API, SLA & Telemetry Alerts reports |

---

## 4. Directory Layout

```text
erpnext-umkm/
├── .dockerignore
├── .env.example
├── apps.json                    # Upstream apps (erpnext v15, hrms v15)
├── docker-compose.yml           # Full 11-service ERPNext v15 stack
├── Dockerfile                   # Builds frappe/erpnext:v15 + hrms + local suryabeku_erp
├── README.md
├── docs/
│   ├── company-profile.md       # PT SuryaBeku Rekayasa Nusantara business profile
│   └── erpnext-blueprint.md     # Detailed schema, workflows, reports & file map
├── scripts/
│   ├── init-erpnext.ps1         # Windows PowerShell one-command bring-up & verify
│   └── init-erpnext.sh          # Linux/macOS Bash one-command bring-up & verify
└── apps/
    └── suryabeku_erp/           # Custom Frappe v15 App (Module: SuryaBeku ERP)
        ├── MANIFEST.in
        ├── README.md
        ├── license.txt
        ├── pyproject.toml
        └── suryabeku_erp/
            ├── __init__.py
            ├── config/
            ├── hooks.py
            ├── modules.txt
            ├── patches.txt
            └── suryabeku_erp/   # Module DocTypes, Reports, etc.
```

---

## 5. Common Operations & Troubleshooting

- **Run seed manually (idempotent)**:
  ```bash
  docker compose exec backend bench --site suryabeku.localhost execute suryabeku_erp.seed.run_seed.run_all_seeds
  ```
- **Run database migrations after updating `suryabeku_erp`**:
  ```bash
  docker compose build backend && docker compose up -d
  docker compose exec backend bench --site suryabeku.localhost migrate
  docker compose exec backend bench --site suryabeku.localhost clear-cache
  ```
- **Check logs**:
  ```bash
  docker compose logs -f create-site
  docker compose logs -f backend frontend
  ```
- **Port conflict on `8080`**: Change `ERPNEXT_HTTP_PORT=8085` in `.env` and re-run `docker compose up -d`.
- **Disable HRMS build** (for lightweight ERPNext-only testing): Set `INSTALL_HRMS=false` in `.env` and rebuild with `--no-cache`.
