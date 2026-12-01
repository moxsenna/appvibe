# Cetak Biru Arsitektur ERPNext v15: PT SuryaBeku Rekayasa Nusantara

> Dokumen ini adalah spesifikasi teknis lengkap implementasi **ERPNext v15** (`frappe/erpnext` branch `version-15`) dan aplikasi kustom Frappe **`suryabeku_erp`** (Module: **`SuryaBeku ERP`**) untuk **PT SuryaBeku Rekayasa Nusantara (`SBRN`)**.
> Dokumen ini dirancang sebagai *single source of truth* bagi **`@erp-core`** (pengembang skema, DocType, workflow, report, workspace) dan **`@erp-seed`** (pengembang data awal idempoten).

---

## 1. Pemetaan 8 Divisi ke Modul & DocType ERPNext v15

### Catatan Penting Arsitektur ERPNext v15 vs Frappe HR (`frappe/hrms`)
Pada **ERPNext v15**, master dasar kepegawaian (`Employee`, `Department`, `Designation`, `Branch`, `Employment Type`, `Holiday List`) tersedia secara bawaan di modul **Setup** `frappe/erpnext`. Sementara fitur transaksional HR & penggajian (`Salary Component`, `Salary Structure`, `Salary Structure Assignment`, `Payroll Entry`, `Salary Slip`, `Attendance`, `Leave Application`) berada pada aplikasi terpisah **`frappe/hrms`** (`version-15`).
- **Strategi Implementasi**:
  1. Seluruh entitas inti (`Company`, `Department`, `Designation`, `Employee`, `Holiday List`) di-*seed* langsung via `erpnext`.
  2. Jika aplikasi `hrms` terpasang (`"hrms" in frappe.get_installed_apps()`), modul seeder dan blueprint menggunakan `Salary Component`, `Salary Structure`, `Salary Structure Assignment`, dan `Payroll Entry` dengan komponen BPJS & PPh 21 TER.
  3. Jika instance berjalan tanpa `hrms` (core `erpnext` saja), beban gaji bulanan tetap tercatat rapi ke buku besar melalui `Journal Entry` per `Cost Center` divisi.

### Matriks Pemetaan 8 Divisi

| No | Divisi (`Department` ERPNext) | Modul ERPNext v15 | DocType Standar yang Digunakan | Ekstensi Kustom (`suryabeku_erp`) | Role ERPNext Utama |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Direksi & QA/QC** (`Direksi & QA/QC - SBRN`) | `Quality`, `Buying`, `Manufacturing`, `Accounts` | `Quality Inspection`, `Quality Inspection Template`, `Quality Procedure`, `Purchase Order`, `Work Order` | `Battery Cell QC Batch`, Workflow `PO Approval SuryaBeku`, Workflow `Work Order QC Gate` | `System Manager`, `Quality Manager`, `Director SBRN` |
| 2 | **HR & General Affairs** (`HR & General Affairs - SBRN`) | `Setup` (+ `HR`/`Payroll` via `hrms`) | `Employee`, `Department`, `Designation`, `Holiday List`, `Asset` *(opsional HRMS: `Attendance`, `Leave Application`)* | Custom Workspace `SuryaBeku HR & GA`, Data BPJS & PTKP pada `Employee` | `HR Manager`, `HR User` |
| 3 | **Finance, Accounting & Tax** (`Finance, Accounting & Tax - SBRN`) | `Accounts` (+ `Payroll` via `hrms`) | `Company`, `Account`, `Cost Center`, `Sales Invoice`, `Purchase Invoice`, `Payment Entry`, `Journal Entry`, `Sales Taxes and Charges Template`, `Tax Withholding Category` | `UMKM Tax Monthly Summary`, Custom Field `Company` (NIB, KBLI, Status PKP, Batas Omzet PP 55/2022), Report `UMKM Monthly Tax and Margin Summary` | `Accounts Manager`, `Accounts User` |
| 4 | **Purchasing & Vendor Mgmt** (`Purchasing & Vendor Mgmt - SBRN`) | `Buying`, `Stock` | `Supplier`, `Supplier Group`, `Material Request`, `Request for Quotation`, `Supplier Quotation`, `Purchase Order`, `Landed Cost Voucher` | Workflow `PO Approval SuryaBeku` (≥ Rp 25 Jt ke Direktur) | `Purchase Manager`, `Purchase User` |
| 5 | **Warehouse & Cold-Chain Logistics** (`Warehouse & Cold-Chain Logistics - SBRN`) | `Stock` | `Item`, `Item Group`, `Warehouse`, `Stock Entry`, `Purchase Receipt`, `Delivery Note`, `Serial No`, `Batch`, `Serial and Batch Bundle`, `Stock Reconciliation`, `Stock Reservation Entry` | Custom Field `Item` (TKDN %, Spec Teknis), Gate QC pada `Purchase Receipt` LiFePO4 | `Stock Manager`, `Stock User` |
| 6 | **Manufacturing & Assembly** (`Manufacturing & Assembly - SBRN`) | `Manufacturing`, `Stock` | `BOM`, `Workstation`, `Operation`, `Routing`, `Production Plan`, `Work Order`, `Job Card`, `Downtime Entry` | Custom Field `Work Order` (Thermal Pull-Down Test & QC Gate), Report `Manufacturing BOM Cost and WIP` | `Manufacturing Manager`, `Manufacturing User` |
| 7 | **Sales, B2B/B2G & CRM** (`Sales, B2B/B2G & CRM - SBRN`) | `CRM`, `Selling` | `Lead`, `Opportunity`, `Customer`, `Customer Group`, `Territory`, `Quotation`, `Sales Order`, `Pricing Rule` | Custom Field `Sales Order` (Skema B2B/B2G, Nomor Kontrak/e-Katalog, Proyek Instalasi) | `Sales Manager`, `Sales User` |
| 8 | **Field Installation & IoT Support** (`Field Installation & IoT Support - SBRN`) | `Projects`, `Support`, `Maintenance`, `Assets` | `Project`, `Project Template`, `Task`, `Timesheet`, `Issue`, `Warranty Claim`, `Maintenance Schedule`, `Maintenance Visit`, `Serial No` | `Cold Chain Telemetry Log`, `Field Commissioning Checklist`, Custom Field `Serial No` & `Maintenance Visit`, Report `Cold Chain Telemetry Alerts` & `Field Commissioning and Warranty SLA` | `Projects User`, `Support Team`, `Maintenance User` |

---

## 2. Desain Aplikasi Kustom Frappe: `suryabeku_erp`

- **App Name**: `suryabeku_erp`
- **Module Def**: `SuryaBeku ERP` (terdaftar di `suryabeku_erp/modules.txt`)
- **App Path**: `erpnext-umkm/apps/suryabeku_erp/`
- **Python Package Root**: `erpnext-umkm/apps/suryabeku_erp/suryabeku_erp/`
- **Module Code Root**: `erpnext-umkm/apps/suryabeku_erp/suryabeku_erp/suryabeku_erp/`

### Konfigurasi `hooks.py` Target (`@erp-core` & `@erp-seed`)
```python
app_name = "suryabeku_erp"
app_title = "SuryaBeku ERP"
app_publisher = "PT SuryaBeku Rekayasa Nusantara"
app_description = "ERPNext v15 customizations for Solar Cold-Chain Manufacturing, IoT Telemetry, Field Commissioning & UMKM Tax Compliance"
app_email = "engineering@suryabeku.co.id"
app_license = "MIT"
required_apps = ["erpnext"]

after_install = "suryabeku_erp.setup.install.after_install"
after_migrate = "suryabeku_erp.setup.install.after_migrate"

doc_events = {
    "Purchase Receipt": {
        "on_submit": "suryabeku_erp.overrides.stock_events.on_purchase_receipt_submit"
    },
    "Work Order": {
        "validate": "suryabeku_erp.overrides.manufacturing_events.validate_work_order_qc_gate",
        "on_submit": "suryabeku_erp.overrides.manufacturing_events.on_work_order_submit"
    },
    "Sales Invoice": {
        "on_submit": "suryabeku_erp.overrides.tax_events.on_sales_invoice_submit"
    },
    "Serial No": {
        "validate": "suryabeku_erp.overrides.serial_events.sync_warranty_dates"
    }
}

fixtures = [
    {"dt": "Custom Field", "filters": [["module", "=", "SuryaBeku ERP"]]},
    {"dt": "Property Setter", "filters": [["module", "=", "SuryaBeku ERP"]]},
    {"dt": "Workflow", "filters": [["name", "in", [
        "PO Approval SuryaBeku",
        "Work Order QC Gate",
        "Field Commissioning Sign-off"
    ]]]},
    {"dt": "Workflow State"},
    {"dt": "Workflow Action Master"},
    {"dt": "Role", "filters": [["name", "in", ["Director SBRN", "Field IoT Engineer SBRN", "QA Inspector SBRN"]]]}
]
```

---

## 3. Spesifikasi Lengkap Custom DocTypes (`SuryaBeku ERP`)

Semua Custom DocType di bawah ditempatkan di `suryabeku_erp/suryabeku_erp/doctype/<scrubbed_name>/`.

### 3.1. `Cold Chain Telemetry Log`
- **Directory**: `cold_chain_telemetry_log/`
- **Tujuan**: Mencatat log telemetri IoT dari unit `SuryaBox` / `SuryaRoom` / `SuryaSense` baik saat uji *burn-in* di pabrik maupun saat beroperasi di pelanggan.
- **Settings**: `is_submittable: 0`, `autoname: "format:IOT-LOG-{YYYY}-{#####}"`, `track_changes: 1`
- **Fields**:

| fieldname | label | fieldtype | options | reqd | in_list_view | default / notes |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `serial_no` | Serial No Unit | `Link` | `Serial No` | 1 | 1 | Unit terpantau |
| `item_code` | Kode Produk | `Link` | `Item` | 0 | 0 | `fetch_from: serial_no.item_code`, `read_only: 1` |
| `customer` | Pelanggan | `Link` | `Customer` | 0 | 1 | `fetch_from: serial_no.customer` |
| `device_id` | IoT Device / IMEI | `Data` | - | 1 | 0 | Contoh: `SB-IOT-2603-001` |
| `logged_at` | Waktu Pencatatan | `Datetime` | - | 1 | 1 | Default: `Now` |
| `col_break_1` | | `Column Break` | - | 0 | 0 | - |
| `chamber_temp_c` | Suhu Ruang Dingin (°C) | `Float` | - | 1 | 1 | Precision 2 |
| `ambient_temp_c` | Suhu Lingkungan (°C) | `Float` | - | 0 | 0 | Precision 2 |
| `battery_soc_pct` | Status Baterai SoC (%) | `Percent` | - | 1 | 1 | 0–100% |
| `solar_watt` | Daya Panel Surya (W) | `Float` | - | 0 | 0 | Watt input MPPT |
| `compressor_status` | Status Kompresor | `Select` | `Running\nIdle\nDefrost\nFault` | 1 | 0 | Default: `Running` |
| `alert_level` | Level Peringatan | `Select` | `Normal\nWarning\nCritical` | 1 | 1 | Dihitung otomatis di `validate()` |
| `sec_break_loc` | Lokasi & Tindak Lanjut | `Section Break` | - | 0 | 0 | - |
| `gps_coords` | Koordinat GPS | `Data` | - | 0 | 0 | Format `lat,lon` |
| `linked_issue` | Tiket Support Terkait | `Link` | `Issue` | 0 | 0 | Diisi otomatis/manual jika `Critical` |
| `remarks` | Catatan Telemetri | `Small Text` | - | 0 | 0 | - |

- **Server Logic (`cold_chain_telemetry_log.py`)**:
  - `validate()`: Menetapkan `alert_level = "Critical"` jika `chamber_temp_c > -10.0` (untuk produk freezer) atau `battery_soc_pct < 20` atau `compressor_status == "Fault"`; menetapkan `"Warning"` jika `chamber_temp_c > -14.0` atau `battery_soc_pct < 35`; selain itu `"Normal"`.
  - Sinkronisasi ke `Serial No.custom_last_telemetry_at` dan `Serial No.custom_last_chamber_temp_c`.
- **Permissions**: `System Manager` (all), `Maintenance User` (read/write/create), `Support Team` (read/write/create), `Field IoT Engineer SBRN` (read/write/create), `Quality Manager` (read).

---

### 3.2. `Battery Cell QC Batch` & Child Table `Battery Cell QC Reading`
- **Directory**: `battery_cell_qc_batch/` & `battery_cell_qc_reading/`
- **Tujuan**: Menjamin sel baterai LiFePO4 3.2V 100Ah impor (`RM-BATT-LFP24100`) memiliki voltase dan *internal resistance* seragam sebelum masuk stok produksi `Bahan Baku Utama - SBRN`.
- **Settings**: `is_submittable: 1`, `autoname: "naming_series:"` (`QC-BATT-.YYYY.-.####`), `track_changes: 1`
- **Fields Parent (`Battery Cell QC Batch`)**:

| fieldname | label | fieldtype | options | reqd | in_list_view | notes |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `naming_series` | Seri Dokumen | `Select` | `QC-BATT-.YYYY.-.####` | 1 | 0 | Default `QC-BATT-.YYYY.-.####` |
| `purchase_receipt` | Dokumen Penerimaan (PR) | `Link` | `Purchase Receipt` | 0 | 1 | Link ke PR |
| `item_code` | Kode Sel Baterai | `Link` | `Item` | 1 | 0 | Default `RM-BATT-LFP24100` |
| `batch_no` | Nomor Batch | `Link` | `Batch` | 1 | 1 | Batch sel impor |
| `supplier` | Pemasok | `Link` | `Supplier` | 0 | 0 | `fetch_from: purchase_receipt.supplier` |
| `col_break_1` | | `Column Break` | - | 0 | 0 | - |
| `inspection_date` | Tanggal Inspeksi | `Date` | - | 1 | 1 | Default `Today` |
| `inspector` | Petugas QA/QC | `Link` | `Employee` | 1 | 0 | Default `SB-EMP-002` |
| `sample_size` | Jumlah Sampel Diuji | `Int` | - | 1 | 0 | Read-only dihitung dari child table |
| `avg_voltage_v` | Rata-rata Voltase (V) | `Float` | - | 0 | 1 | Precision 3, read-only |
| `avg_internal_resistance_mohm` | Rata-rata IR (mΩ) | `Float` | - | 0 | 1 | Precision 2, read-only |
| `grade_result` | Hasil Grading Sel | `Select` | `Grade A (Matched)\nGrade B (Re-sort)\nReject` | 1 | 1 | - |
| `qc_status` | Status QC | `Select` | `Pending\nPass\nHold\nFail` | 1 | 1 | Default `Pending` |
| `sec_break_cells` | Rincian Pengujian Per Sel | `Section Break` | - | 0 | 0 | - |
| `cells` | Daftar Pembacaan Sel | `Table` | `Battery Cell QC Reading` | 1 | 0 | Child table |
| `remarks` | Catatan QA/QC | `Small Text` | - | 0 | 0 | - |

- **Fields Child Table (`Battery Cell QC Reading` — `istable: 1`)**:

| fieldname | label | fieldtype | options | reqd | in_list_view |
| :--- | :--- | :--- | :--- | :---: | :---: |
| `cell_serial` | ID / QR Sel | `Data` | - | 1 | 1 |
| `voltage_v` | Voltase (V) | `Float` | - | 1 | 1 |
| `internal_resistance_mohm` | Internal Resistance (mΩ) | `Float` | - | 1 | 1 |
| `capacity_ah` | Kapasitas Uji (Ah) | `Float` | - | 0 | 1 |
| `pass_fail` | Hasil Uji | `Select` | `Pass\nFail` | 1 | 1 |

- **Server Logic (`battery_cell_qc_batch.py`)**:
  - `validate()`: Hitung `sample_size`, `avg_voltage_v`, dan `avg_internal_resistance_mohm` dari `self.cells`. Validasi toleransi Grade A (`3.25V <= voltage_v <= 3.35V` dan `internal_resistance_mohm <= 0.45`).
  - `on_submit()`: Jika `qc_status == "Pass"`, perbarui `Batch.description` atau status lolos QC agar siap dipindahkan dari `Komponen Impor & Karantina QC - SBRN` ke `Bahan Baku Utama - SBRN`.
- **Permissions**: `System Manager`, `Quality Manager`, `QA Inspector SBRN` (all + submit/cancel), `Stock Manager` (read), `Purchase User` (read).

---

### 3.3. `Field Commissioning Checklist` & Child Table `Field Commissioning Item`
- **Directory**: `field_commissioning_checklist/` & `field_commissioning_item/`
- **Tujuan**: Berita acara resmi uji coba & serah terima instalasi lapangan (*commissioning*) untuk `SuryaRoom 10m³` dan `SuryaBox` proyek B2B/B2G oleh Divisi 8.
- **Settings**: `is_submittable: 1`, `autoname: "naming_series:"` (`FCC-.YYYY.-.####`), `track_changes: 1`
- **Fields Parent (`Field Commissioning Checklist`)**:

| fieldname | label | fieldtype | options | reqd | in_list_view | notes |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `naming_series` | Seri Dokumen | `Select` | `FCC-.YYYY.-.####` | 1 | 0 | Default `FCC-.YYYY.-.####` |
| `project` | Proyek Instalasi | `Link` | `Project` | 0 | 1 | Link ke Project |
| `sales_order` | Sales Order | `Link` | `Sales Order` | 0 | 0 | Link ke SO |
| `delivery_note` | Surat Jalan (DN) | `Link` | `Delivery Note` | 0 | 0 | Link ke DN |
| `customer` | Pelanggan | `Link` | `Customer` | 1 | 1 | `fetch_from: project.customer` |
| `site_location` | Lokasi Pemasangan | `Data` | - | 1 | 0 | Alamat/Pelabuhan/Kebun |
| `col_break_1` | | `Column Break` | - | 0 | 0 | - |
| `lead_engineer` | Engineer Lapangan | `Link` | `Employee` | 1 | 0 | Default `SB-EMP-015` |
| `commissioning_date` | Tanggal Commissioning | `Date` | - | 1 | 1 | Default `Today` |
| `serial_no` | Serial No Unit Utama | `Link` | `Serial No` | 1 | 1 | Unit yang di-commissioning |
| `solar_voc_v` | Tegangan Open-Circuit PV (Voc) | `Float` | - | 1 | 0 | Volt DC |
| `pull_down_time_min` | Waktu Pull-Down (Menit) | `Int` | - | 1 | 0 | Durasi capai suhu target |
| `target_temp_c` | Target Suhu (°C) | `Float` | - | 1 | 0 | Contoh: `-18.0` atau `2.0` |
| `achieved_temp_c` | Suhu Tercapai (°C) | `Float` | - | 1 | 1 | Contoh: `-18.4` |
| `iot_online_verified` | Telemetri IoT Terverifikasi | `Check` | - | 0 | 1 | Default `0` |
| `customer_pic_name` | Nama PIC Pelanggan | `Data` | - | 1 | 0 | Penerima serah terima |
| `sign_off_status` | Status Serah Terima | `Select` | `Draft\nSubmitted for Sign-off\nAccepted\nRevision Needed` | 1 | 1 | Dikelola via Workflow |
| `sec_break_items` | Daftar Poin Pemeriksaan | `Section Break` | - | 0 | 0 | - |
| `checklist_items` | Item Commissioning | `Table` | `Field Commissioning Item` | 1 | 0 | Child table |
| `notes` | Catatan Lapangan | `Text` | - | 0 | 0 | - |

- **Fields Child Table (`Field Commissioning Item` — `istable: 1`)**:

| fieldname | label | fieldtype | options | reqd | in_list_view |
| :--- | :--- | :--- | :--- | :---: | :---: |
| `check_category` | Kategori Uji | `Select` | `Struktur & Insulasi\nSolar PV & MPPT\nBaterai & BMS\nSistem Refrigerasi\nIoT & Sensor` | 1 | 1 |
| `parameter_name` | Parameter Pengujian | `Data` | - | 1 | 1 |
| `standard_value` | Nilai Standar | `Data` | - | 1 | 1 |
| `measured_value` | Nilai Terukur | `Data` | - | 1 | 1 |
| `passed` | Lulus | `Check` | - | 0 | 1 |
| `notes` | Keterangan | `Data` | - | 0 | 0 |

- **Server Logic (`field_commissioning_checklist.py`)**:
  - `validate()`: Pastikan `achieved_temp_c <= target_temp_c + 1.0` sebelum `sign_off_status == "Accepted"`.
  - `on_submit()`: Perbarui `Serial No.custom_commissioning_date = self.commissioning_date` dan `Serial No.custom_commissioning_status = "Commissioned"`.
- **Permissions**: `System Manager`, `Projects User`, `Maintenance User`, `Field IoT Engineer SBRN` (all + submit), `Sales Manager` (read), `Quality Manager` (read).

---

### 3.4. `UMKM Tax Monthly Summary`
- **Directory**: `umkm_tax_monthly_summary/`
- **Tujuan**: Konsolidasi bulanan kewajiban perpajakan Indonesia PT SuryaBeku Rekayasa Nusantara (Divisi 3 Finance & Tax), mendukung transisi dari **PP 55/2022 PPh Final UMKM 0,5%** menuju **PKP (PPN 11% / 12% PMK 131/2024)**, serta pencatatan **PPh 21 TER**, **PPh 23**, dan nomor **NTPN** pembayaran negara.
- **Settings**: `is_submittable: 1`, `autoname: "naming_series:"` (`TAX-SBRN-.YYYY.-.MM.-.##`), `track_changes: 1`
- **Fields**:

| fieldname | label | fieldtype | options | reqd | in_list_view | notes |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| `naming_series` | Seri Dokumen | `Select` | `TAX-SBRN-.YYYY.-.MM.-.##` | 1 | 0 | Default `TAX-SBRN-.YYYY.-.MM.-.##` |
| `company` | Perusahaan | `Link` | `Company` | 1 | 0 | Default `PT SuryaBeku Rekayasa Nusantara` |
| `fiscal_year` | Tahun Fiskal | `Link` | `Fiscal Year` | 1 | 0 | Default `2026` |
| `month` | Bulan Pajak | `Select` | `01-Januari\n02-Februari\n03-Maret\n04-April\n05-Mei\n06-Juni\n07-Juli\n08-Agustus\n09-September\n10-Oktober\n11-November\n12-Desember` | 1 | 1 | - |
| `tax_regime` | Rezim Pajak Aktif | `Select` | `PP 55/2022 Final 0.5% (Non-PKP)\nPKP PPN 11% + PPh Badan\nPKP Transisi PMK 131/2024` | 1 | 1 | Default `PP 55/2022 Final 0.5% (Non-PKP)` |
| `col_break_1` | | `Column Break` | - | 0 | 0 | - |
| `gross_revenue_idr` | Omzet Bruto (IDR) | `Currency` | `Company:company:default_currency` | 1 | 1 | Dihitung dari `Sales Invoice` submitted bulan ybs |
| `taxable_ppn_idr` | DPP PPN (IDR) | `Currency` | `Company:company:default_currency` | 0 | 0 | 0 jika Non-PKP |
| `ppn_output_idr` | PPN Keluaran (IDR) | `Currency` | `Company:company:default_currency` | 0 | 0 | - |
| `ppn_input_idr` | PPN Masukan (IDR) | `Currency` | `Company:company:default_currency` | 0 | 0 | - |
| `pph_final_05_idr` | PPh Final UMKM 0,5% (IDR) | `Currency` | `Company:company:default_currency` | 0 | 1 | `0.005 * gross_revenue_idr` jika PP 55/2022 |
| `pph_21_idr` | Total PPh 21 TER Karyawan (IDR) | `Currency` | `Company:company:default_currency` | 0 | 0 | - |
| `pph_23_idr` | PPh 23 Jasa Dipotong/Disetor (IDR) | `Currency` | `Company:company:default_currency` | 0 | 0 | - |
| `total_tax_payable_idr` | Total Pajak Terutang Bulan Ini (IDR) | `Currency` | `Company:company:default_currency` | 1 | 1 | Read-only (akumulasi komponen pajak) |
| `sec_break_pay` | Bukti Penyetoran & NTPN | `Section Break` | - | 0 | 0 | - |
| `ntpn_number` | Nomor NTPN | `Data` | - | 0 | 1 | 16 karakter NTPN e-Billing |
| `payment_date` | Tanggal Setor | `Date` | - | 0 | 0 | - |
| `payment_entry` | Referensi Payment Entry | `Link` | `Payment Entry` | 0 | 0 | Opsional link ke pembayaran bank |
| `status` | Status Pelaporan | `Select` | `Draft\nCalculated\nPaid & Reported` | 1 | 1 | Default `Draft` |
| `notes` | Catatan Pajak | `Small Text` | - | 0 | 0 | - |

- **Server Logic (`umkm_tax_monthly_summary.py`)**:
  - `validate()`:
    - Ambil omzet bruto bulan terkait dari `Sales Invoice` (`docstatus = 1`, `company = self.company`, rentang tanggal bulan tsb) jika `gross_revenue_idr` kosong/belum terkunci.
    - Jika `tax_regime` diawali `PP 55/2022`: hitung `pph_final_05_idr = round(gross_revenue_idr * 0.005, 0)`.
    - Hitung `net_ppn = max(0, (ppn_output_idr or 0) - (ppn_input_idr or 0))`.
    - Hitung `total_tax_payable_idr = (pph_final_05_idr or 0) + net_ppn + (pph_21_idr or 0) + (pph_23_idr or 0)`.
  - `before_submit()`: Jika `status == "Paid & Reported"`, wajib ada `ntpn_number` (16 karakter) dan `payment_date`.
  - Whitelisted API method `recalculate_from_invoices(docname)` untuk tombol *"Hitung Ulang dari Faktur"* di form JS.
- **Permissions**: `System Manager`, `Accounts Manager` (all + submit/cancel), `Accounts User` (read/write/create), `Director SBRN` (read).

---

## 4. Custom Fields pada DocType Standar ERPNext v15

Dikelola sebagai fixture/skrip setup di `suryabeku_erp/setup/custom_fields.py` dengan `module = "SuryaBeku ERP"`.

| Target DocType (`dt`) | `fieldname` | `label` | `fieldtype` | `options` | `insert_after` | Tujuan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Company` | `custom_nib_number` | Nomor NIB (OSS-RBA) | `Data` | - | `tax_id` | Menyimpan NIB `0220104829175` |
| `Company` | `custom_kbli_primary` | Kode KBLI Utama | `Data` | - | `custom_nib_number` | Menyimpan KBLI `28193` |
| `Company` | `custom_tax_regime` | Rezim Pajak UMKM/PKP | `Select` | `PP 55/2022 Final 0.5%\nPKP PPN 11%\nPKP PMK 131/2024` | `custom_kbli_primary` | Menandai status PP 55/2022 vs PKP |
| `Company` | `custom_umkm_revenue_cap` | Batas Omzet UMKM (IDR) | `Currency` | `default_currency` | `custom_tax_regime` | Default `4800000000` |
| `Item` | `custom_tkdn_percentage` | Sertifikasi TKDN (%) | `Percent` | - | `item_group` | Nilai TKDN Kemenperin untuk tender B2G |
| `Item` | `custom_refrigerant_type` | Jenis Refrigeran | `Select` | `\nR290 (Propane)\nR600a (Isobutane)\nNon-Refrigerant` | `custom_tkdn_percentage` | Klasifikasi unit pendingin |
| `Item` | `custom_target_temp_range` | Rentang Suhu Operasi | `Data` | - | `custom_refrigerant_type` | Contoh `-20°C to +8°C` |
| `Item` | `custom_requires_cell_qc` | Wajib QC Batch Sel Baterai | `Check` | - | `has_batch_no` | Memicu gate `Battery Cell QC Batch` |
| `Sales Order` | `custom_sales_channel` | Kanal Penjualan | `Select` | `B2B Koperasi Nelayan\nB2B Agribisnis\nB2G e-Katalog / Tender\nLogistik Rantai Dingin` | `order_type` | Segmentasi analitik penjualan |
| `Sales Order` | `custom_contract_ref` | Nomor Kontrak / PO B2G | `Data` | - | `po_no` | Referensi SPK / e-Katalog |
| `Sales Order` | `custom_requires_commissioning` | Wajib Field Commissioning | `Check` | - | `custom_contract_ref` | Menandai pesanan perlu `Field Commissioning Checklist` |
| `Work Order` | `custom_qc_gate_status` | Status QC Gate Produksi | `Select` | `Pending QC\nBurn-In Testing\nQC Passed\nQC Failed` | `status` | Mengunci penyelesaian Work Order hingga QC Passed |
| `Work Order` | `custom_thermal_test_temp_c` | Suhu Uji Burn-In Tercapai (°C) | `Float` | - | `custom_qc_gate_status` | Hasil uji ruang termal `WS-QC-THERMAL` |
| `Serial No` | `custom_iot_device_id` | IoT Device / IMEI | `Data` | - | `item_code` | ID telemetri unit |
| `Serial No` | `custom_commissioning_status` | Status Commissioning | `Select` | `Factory Ready\nIn Transit\nCommissioned\nMaintenance Required` | `status` | Diperbarui otomatis saat `Field Commissioning Checklist` disubmit |
| `Serial No` | `custom_commissioning_date` | Tanggal Commissioning | `Date` | - | `custom_commissioning_status` | Tanggal serah terima di lokasi |
| `Serial No` | `custom_last_chamber_temp_c` | Suhu Terakhir IoT (°C) | `Float` | - | `custom_commissioning_date` | Diperbarui otomatis dari `Cold Chain Telemetry Log` |
| `Serial No` | `custom_last_telemetry_at` | Sinkronisasi IoT Terakhir | `Datetime` | - | `custom_last_chamber_temp_c` | Timestamp telemetri terbaru |
| `Maintenance Visit` | `custom_related_telemetry_log` | Log Telemetri Pemicu | `Link` | `Cold Chain Telemetry Log` | `maintenance_type` | Tautan insiden suhu/baterai dari lapangan |
| `Maintenance Visit` | `custom_field_engineer` | Teknisi Lapangan | `Link` | `Employee` | `custom_related_telemetry_log` | Teknisi Divisi 8 pelaksana |

---

## 5. Spesifikasi Workflows (3 Alur Persetujuan Resmi)

Didefinisikan secara terprogram di `suryabeku_erp/setup/workflows.py` agar langsung aktif dan idempoten:

### 5.1. `PO Approval SuryaBeku` (Document Type: `Purchase Order`)
- **Tujuan**: Pembelian bernilai `< Rp 25.000.000` dapat langsung disetujui `Purchase Manager`, sedangkan pembelian komponen impor/besar `>= Rp 25.000.000` wajib disetujui Direktur Utama (`Director SBRN`).
- **States**:
  1. `Draft` (DocStatus `0`, Editable: `Purchase User`, `Purchase Manager`)
  2. `Pending Director Approval` (DocStatus `0`, Editable: `Director SBRN`)
  3. `Approved` (DocStatus `1`, Editable: `Director SBRN`)
  4. `Rejected` (DocStatus `0`, Editable: `Purchase Manager`)
- **Transitions**:
  - `Draft` → `Approve` → `Approved` | Allowed: `Purchase Manager` | Condition: `doc.base_grand_total < 25000000`
  - `Draft` → `Request Director Approval` → `Pending Director Approval` | Allowed: `Purchase User`, `Purchase Manager` | Condition: `doc.base_grand_total >= 25000000`
  - `Pending Director Approval` → `Approve` → `Approved` | Allowed: `Director SBRN`
  - `Pending Director Approval` → `Reject` → `Rejected` | Allowed: `Director SBRN`

### 5.2. `Work Order QC Gate` (Document Type: `Work Order`)
- **Tujuan**: Memastikan setiap `Work Order` produksi tidak ditutup/diselesaikan sebelum `SB-EMP-002` (QA/QC Lead) memverifikasi hasil uji termal/rakitan.
- **States**:
  1. `Draft` (DocStatus `0`, Editable: `Manufacturing Manager`, `Manufacturing User`)
  2. `In Production` (DocStatus `1`, Editable: `Manufacturing User`)
  3. `Pending QC Inspection` (DocStatus `1`, Editable: `Quality Manager`, `QA Inspector SBRN`)
  4. `QC Released` (DocStatus `1`, Editable: `Quality Manager`)
- **Transitions**:
  - `Draft` → `Release to Shop Floor` → `In Production` | Allowed: `Manufacturing Manager`
  - `In Production` → `Submit for QC` → `Pending QC Inspection` | Allowed: `Manufacturing User`, `Manufacturing Manager`
  - `Pending QC Inspection` → `Pass QC` → `QC Released` | Allowed: `Quality Manager`, `QA Inspector SBRN` | Condition: `doc.custom_qc_gate_status == "QC Passed"`

### 5.3. `Field Commissioning Sign-off` (Document Type: `Field Commissioning Checklist`)
- **Tujuan**: Mengatur validasi teknis di lapangan oleh Divisi 8 sebelum disahkan sebagai berita acara serah terima resmi.
- **States**:
  1. `Draft` (DocStatus `0`, Editable: `Field IoT Engineer SBRN`, `Projects User`)
  2. `Submitted for Sign-off` (DocStatus `0`, Editable: `Projects User`, `Sales Manager`)
  3. `Accepted` (DocStatus `1`, Editable: `Projects User`)
  4. `Revision Needed` (DocStatus `0`, Editable: `Field IoT Engineer SBRN`)
- **Transitions**:
  - `Draft` → `Submit for Sign-off` → `Submitted for Sign-off` | Allowed: `Field IoT Engineer SBRN`, `Projects User`
  - `Submitted for Sign-off` → `Accept Handover` → `Accepted` | Allowed: `Projects User`, `Sales Manager`, `System Manager` | Condition: `doc.iot_online_verified == 1`
  - `Submitted for Sign-off` → `Request Revision` → `Revision Needed` | Allowed: `Projects User`, `Sales Manager`
  - `Revision Needed` → `Resubmit` → `Submitted for Sign-off` | Allowed: `Field IoT Engineer SBRN`

---

## 6. Script Reports, Dashboards & 8 Workspaces Divisi

### A. Script Reports (`suryabeku_erp/suryabeku_erp/report/`)

| No | Nama Report | Tipe | Filter | Kolom Utama |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `UMKM Monthly Tax and Margin Summary` | `Script Report` (Ref: `UMKM Tax Monthly Summary`) | `company`, `fiscal_year`, `month` | `Bulan`, `Omzet Bruto (IDR)`, `HPP / COGS (IDR)`, `Laba Kotor (IDR)`, `Margin (%)`, `Rezim Pajak`, `PPh Final 0.5%`, `PPN Net`, `PPh 21+23`, `Total Pajak`, `NTPN`, `Status` |
| 2 | `Cold Chain Telemetry Alerts` | `Script Report` (Ref: `Cold Chain Telemetry Log`) | `from_date`, `to_date`, `customer`, `alert_level` | `Waktu`, `Serial No`, `Produk`, `Pelanggan`, `Device ID`, `Suhu Ruang (°C)`, `SoC Baterai (%)`, `Solar (W)`, `Status Kompresor`, `Alert Level`, `Tiket Issue` |
| 3 | `Manufacturing BOM Cost and WIP` | `Script Report` (Ref: `Work Order`) | `company`, `status`, `production_item` | `Work Order`, `Item Produksi`, `BOM`, `Qty Rencana`, `Qty Selesai`, `Biaya Material BOM (IDR)`, `Biaya Operasi (IDR)`, `Total HPP Unit (IDR)`, `Status QC Gate` |
| 4 | `Field Commissioning and Warranty SLA` | `Script Report` (Ref: `Field Commissioning Checklist`) | `from_date`, `to_date`, `customer`, `sign_off_status` | `Dokumen Commissioning`, `Proyek`, `Pelanggan`, `Serial No`, `Tanggal Commissioning`, `Target Suhu (°C)`, `Suhu Tercapai (°C)`, `Pull-Down (Min)`, `IoT Online`, `Akhir Garansi`, `Status` |

### B. 8 Workspaces Divisi (Format JSON Block `content` Frappe v15)

Setiap workspace dibuat via fixture JSON atau `suryabeku_erp/setup/workspaces.py` dengan `module: "SuryaBeku ERP"`, `public: 1`, serta membatasi akses peran sesuai divisi (`roles` table pada `Workspace`).

| No | Workspace Title (`name`) | Shortcut Utama (Quick List / DocType) | Link Cards | Role Target |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `SuryaBeku Direksi & QA` | `Purchase Order` (Pending Director Approval), `Battery Cell QC Batch`, `Quality Inspection` | Tata Kelola Persetujuan, Inspeksi Mutu & TKDN, Laporan Eksekutif | `Director SBRN`, `Quality Manager`, `QA Inspector SBRN` |
| 2 | `SuryaBeku HR & GA` | `Employee`, `Department`, `Designation`, `Holiday List` | Master Karyawan 8 Divisi, Struktur & Aset Kantor | `HR Manager`, `HR User` |
| 3 | `SuryaBeku Finance & Tax` | `Sales Invoice`, `Purchase Invoice`, `UMKM Tax Monthly Summary`, `Payment Entry` | Buku Besar & Kas Bank, Perpajakan PP 55/2022 & PKP, Report `UMKM Monthly Tax and Margin Summary` | `Accounts Manager`, `Accounts User` |
| 4 | `SuryaBeku Purchasing` | `Material Request`, `Request for Quotation`, `Purchase Order`, `Supplier` | Pengadaan Lokal & Impor, Landed Cost & Vendor | `Purchase Manager`, `Purchase User` |
| 5 | `SuryaBeku Warehouse` | `Purchase Receipt`, `Delivery Note`, `Stock Entry`, `Serial No`, `Item` | Gudang & Karantina QC, Pelacakan Serial & Batch Bundle | `Stock Manager`, `Stock User` |
| 6 | `SuryaBeku Manufacturing` | `Work Order`, `BOM`, `Production Plan`, `Job Card` | Lini Perakitan & Sub-Assembly, Workstation & Routing, Report `Manufacturing BOM Cost and WIP` | `Manufacturing Manager`, `Manufacturing User` |
| 7 | `SuryaBeku Sales & CRM` | `Lead`, `Opportunity`, `Quotation`, `Sales Order`, `Customer` | Pipeline Koperasi & B2G, Daftar Harga & Kontrak | `Sales Manager`, `Sales User` |
| 8 | `SuryaBeku Field & IoT` | `Project`, `Field Commissioning Checklist`, `Cold Chain Telemetry Log`, `Maintenance Visit`, `Issue` | Instalasi & Commissioning, Monitoring Telemetri IoT, Garansi & Pemeliharaan | `Field IoT Engineer SBRN`, `Projects User`, `Maintenance User`, `Support Team` |

---

## 7. Akuntansi Indonesia, Cost Center, Gudang, Daftar Harga & Pajak

### A. Chart of Accounts Indonesia (IDR) — Akun Inti (`Account`)
Menggunakan struktur akun Indonesia yang ringkas, jelas, dan kompatibel dengan pemetaan default `Company` ERPNext v15:
- **1000 - Aset (`Asset`)**
  - `1110 - Kas Kecil Workshop PIER - SBRN` (`Cash`)
  - `1120 - Bank BCA Operasional (IDR) - SBRN` (`Bank`)
  - `1121 - Bank Mandiri B2G & Giro (IDR) - SBRN` (`Bank`)
  - `1130 - Piutang Usaha (Accounts Receivable) - SBRN` (`Receivable`)
  - `1140 - Persediaan Bahan Baku & Komponen - SBRN` (`Stock`)
  - `1141 - Persediaan Barang Dalam Proses (WIP) - SBRN` (`Stock`)
  - `1142 - Persediaan Barang Jadi - SBRN` (`Stock`)
  - `1150 - PPN Masukan (Input VAT) - SBRN` (`Tax`)
  - `1151 - Uang Muka Pembelian Impor - SBRN` (`Current Asset`)
  - `1510 - Mesin & Peralatan Workshop - SBRN` (`Fixed Asset`)
  - `1519 - Akumulasi Penyusutan Mesin - SBRN` (`Accumulated Depreciation`)
- **2000 - Kewajiban (`Liability`)**
  - `2110 - Hutang Usaha (Accounts Payable) - SBRN` (`Payable`)
  - `2115 - Hutang Penerimaan Barang Belum Ditagih (SRNB) - SBRN` (`Stock Received But Not Billed`)
  - `2120 - Uang Muka Penjualan Pelanggan - SBRN` (`Current Liability`)
  - `2130 - Hutang Gaji & Tunjangan - SBRN` (`Payable`)
  - `2131 - Hutang BPJS Kesehatan & Ketenagakerjaan - SBRN` (`Current Liability`)
  - `2140 - Hutang PPh 21 TER Karyawan - SBRN` (`Tax`)
  - `2141 - Hutang PPh Final UMKM 0.5% (PP 55/2022) - SBRN` (`Tax`)
  - `2142 - Hutang PPh 23 Jasa & PPh 22 B2G - SBRN` (`Tax`)
  - `2143 - PPN Keluaran (Output VAT 11%) - SBRN` (`Tax`)
- **3000 - Ekuitas (`Equity`)**
  - `3100 - Modal Disetor Pendiri - SBRN` (`Equity`)
  - `3200 - Laba Ditahan (Retained Earnings) - SBRN` (`Equity`)
- **4000 - Pendapatan (`Income`)**
  - `4110 - Pendapatan Penjualan Unit SuryaBox & SuryaRoom - SBRN` (`Income Account`)
  - `4120 - Pendapatan Penjualan IoT Retrofit Kit - SBRN` (`Income Account`)
  - `4130 - Pendapatan Jasa Instalasi & Commissioning - SBRN` (`Income Account`)
  - `4140 - Pendapatan Kontrak Pemeliharaan & Cloud IoT - SBRN` (`Income Account`)
- **5000 - Beban Pokok Penjualan (`Cost of Goods Sold` & `Expenses`)**
  - `5110 - Harga Pokok Penjualan (COGS) Manufaktur - SBRN` (`Cost of Goods Sold`)
  - `5120 - Penyesuaian Stok & Scrap QC - SBRN` (`Stock Adjustment`)
  - `5130 - Biaya Bea Masuk & Freight Impor - SBRN` (`Expenses Included In Valuation`)
  - `5210 - Biaya Tenaga Kerja Langsung & Operasi Pabrik - SBRN` (`Expense Account`)
  - `6110 - Beban Gaji & Tunjangan Staf Kantor - SBRN` (`Expense Account`)
  - `6120 - Beban Iuran BPJS Perusahaan - SBRN` (`Expense Account`)
  - `6210 - Beban Instalasi Lapangan, Transport & Akomodasi - SBRN` (`Expense Account`)
  - `6220 - Beban R&D IoT, Cloud M2M & Sertifikasi TKDN - SBRN` (`Expense Account`)
  - `6310 - Beban Pajak PPh Final UMKM 0.5% - SBRN` (`Expense Account`)

### B. Cost Centers (1 Root + 8 Divisi)
Root: `PT SuryaBeku Rekayasa Nusantara - SBRN` (Group)
1. `CC-01 Direksi & QA/QC - SBRN`
2. `CC-02 HR & GA - SBRN`
3. `CC-03 Finance & Tax - SBRN`
4. `CC-04 Purchasing - SBRN`
5. `CC-05 Warehouse & Logistics - SBRN`
6. `CC-06 Manufacturing - SBRN`
7. `CC-07 Sales & CRM - SBRN`
8. `CC-08 Field & IoT Support - SBRN`

### C. Warehouses (1 Group + 6 Gudang Operasional)
Root: `All Warehouses - SBRN` (Group)
1. `Bahan Baku Utama - SBRN` (`warehouse_type`: Raw Material)
2. `Komponen Impor & Karantina QC - SBRN` (`warehouse_type`: Transit / QC)
3. `Work In Progress (WIP) - SBRN` (`warehouse_type`: WIP)
4. `Barang Jadi (Finished Goods) - SBRN` (`warehouse_type`: Finished Goods)
5. `Gudang Layanan Lapangan & Sparepart - SBRN` (`warehouse_type`: Field Service)
6. `Karantina Reject / Scrap - SBRN` (`warehouse_type`: Scrap)

### D. Price Lists & Tax Templates
- **Price Lists**:
  - `Standard Buying IDR` (`buying = 1`, `currency = IDR`)
  - `Import Buying USD` (`buying = 1`, `currency = USD`)
  - `Standard Selling B2B IDR` (`selling = 1`, `currency = IDR`)
  - `B2G e-Katalog IDR` (`selling = 1`, `currency = IDR`)
- **Sales & Purchase Taxes and Charges Templates**:
  - `UMKM Non-PKP (0% PPN - PP 55/2022) - SBRN` (Default selama masa UMKM Non-PKP)
  - `PKP PPN 11% Keluaran - SBRN` (Rate `11%` pada akun `2143 - PPN Keluaran (Output VAT 11%) - SBRN`)
  - `PKP PPN 12% PMK 131/2024 (Efektif 11% dari Nilai Lain 11/12) - SBRN` (Rate efektif `11%` dengan deskripsi DPP Nilai Lain 11/12 sesuai PMK 131/2024)
  - `PPN Masukan 11% (Pembelian PKP) - SBRN` (Rate `11%` pada akun `1150 - PPN Masukan (Input VAT) - SBRN`)
  - `Tax Withholding Category`: `PPh 23 Jasa Teknik (2%)` dan `PPh 22 B2G (1.5%)`

---

## 8. Peta File Eksak untuk `@erp-core` dan `@erp-seed`

Pembagian kepemilikan file di bawah ini bersifat mengikat agar **`@erp-core`** dan **`@erp-seed`** dapat bekerja paralel tanpa konflik file (*zero ambiguity*).

### A. Kepemilikan `@infra` (Sudah/Sedang Dibangun — Jangan Ditimpa Tanpa Koordinasi)
- `erpnext-umkm/docker-compose.yml`
- `erpnext-umkm/Dockerfile`
- `erpnext-umkm/apps.json`
- `erpnext-umkm/.env.example`
- `erpnext-umkm/scripts/init-erpnext.ps1` & `init-erpnext.sh`
- `erpnext-umkm/README.md`
- `erpnext-umkm/apps/suryabeku_erp/pyproject.toml`, `MANIFEST.in`, `license.txt`, `README.md`
- `erpnext-umkm/apps/suryabeku_erp/suryabeku_erp/__init__.py`, `modules.txt`, `patches.txt`
- `erpnext-umkm/apps/suryabeku_erp/suryabeku_erp/config/__init__.py`, `desktop.py`

### B. Kepemilikan `@erp-core` (Schema, DocTypes, Overrides, Reports, Workflows, Workspaces)
Seluruh file berada di bawah `erpnext-umkm/apps/suryabeku_erp/suryabeku_erp/`:
1. `hooks.py` *(integrasikan `doc_events`, `after_install`, `after_migrate`, `fixtures` sesuai Bagian 2)*
2. `setup/__init__.py`
3. `setup/install.py` *(orkestrasi `after_install` & `after_migrate`: buat Roles, Custom Fields, Workflows, Workspaces secara idempoten, lalu panggil seeder jika diaktifkan)*
4. `setup/custom_fields.py` *(seluruh Custom Field Bagian 4 via `frappe.custom.doctype.custom_field.custom_field.create_custom_fields`)*
5. `setup/workflows.py` *(Roles kustom + 3 Workflows pada Bagian 5 secara idempoten)*
6. `setup/workspaces.py` *(8 Workspaces Divisi pada Bagian 6B menggunakan JSON `content` block v15)*
7. `overrides/__init__.py`
8. `overrides/stock_events.py` *(validasi batch LiFePO4 ke `Battery Cell QC Batch` pada `Purchase Receipt`)*
9. `overrides/manufacturing_events.py` *(validasi `Work Order QC Gate` sebelum finish manufacture)*
10. `overrides/tax_events.py` *(hook update ringkasan omzet `Sales Invoice`)*
11. `overrides/serial_events.py` *(perhitungan otomatis `warranty_expiry_date` & sinkronisasi commissioning)*
12. `suryabeku_erp/doctype/cold_chain_telemetry_log/` (`__init__.py`, `cold_chain_telemetry_log.json`, `cold_chain_telemetry_log.py`, `cold_chain_telemetry_log.js`)
13. `suryabeku_erp/doctype/battery_cell_qc_reading/` (`__init__.py`, `battery_cell_qc_reading.json`, `battery_cell_qc_reading.py`)
14. `suryabeku_erp/doctype/battery_cell_qc_batch/` (`__init__.py`, `battery_cell_qc_batch.json`, `battery_cell_qc_batch.py`, `battery_cell_qc_batch.js`)
15. `suryabeku_erp/doctype/field_commissioning_item/` (`__init__.py`, `field_commissioning_item.json`, `field_commissioning_item.py`)
16. `suryabeku_erp/doctype/field_commissioning_checklist/` (`__init__.py`, `field_commissioning_checklist.json`, `field_commissioning_checklist.py`, `field_commissioning_checklist.js`)
17. `suryabeku_erp/doctype/umkm_tax_monthly_summary/` (`__init__.py`, `umkm_tax_monthly_summary.json`, `umkm_tax_monthly_summary.py`, `umkm_tax_monthly_summary.js`)
18. `suryabeku_erp/report/umkm_monthly_tax_and_margin_summary/` (`__init__.py`, `umkm_monthly_tax_and_margin_summary.json`, `.py`, `.js`)
19. `suryabeku_erp/report/cold_chain_telemetry_alerts/` (`__init__.py`, `cold_chain_telemetry_alerts.json`, `.py`, `.js`)
20. `suryabeku_erp/report/manufacturing_bom_cost_and_wip/` (`__init__.py`, `manufacturing_bom_cost_and_wip.json`, `.py`, `.js`)
21. `suryabeku_erp/report/field_commissioning_and_warranty_sla/` (`__init__.py`, `field_commissioning_and_warranty_sla.json`, `.py`, `.js`)
22. `api/__init__.py` & `api/telemetry.py` *(endpoint `@frappe.whitelist()` untuk ingest JSON dari perangkat IoT ESP32-S3)*

### C. Kepemilikan `@erp-seed` (Idempotent Master & Transaction Seeder)
Seluruh file berada di bawah `erpnext-umkm/apps/suryabeku_erp/suryabeku_erp/seed/`:
1. `seed/__init__.py`
2. `seed/run_seed.py` *(titik masuk utama `run_all_seeds(force=False)` yang dipanggil via `bench --site suryabeku.localhost execute suryabeku_erp.seed.run_seed.run_all_seeds`; wajib idempoten menggunakan `frappe.db.exists` / get-or-create)*
3. `seed/seed_company_accounts.py` *(Company `PT SuryaBeku Rekayasa Nusantara`, Fiscal Year `2026`, COA Indonesia IDR, 8 Cost Centers, 6 Warehouses, Price Lists, Tax Templates)*
4. `seed/seed_hr_org.py` *(8 Departments, Designations, Holiday List 2026 Indonesia, 16 Employees `SB-EMP-001..016`; plus conditional HRMS `Salary Component` & `Salary Structure` untuk BPJS + PPh 21 TER jika `hrms` terpasang)*
5. `seed/seed_items_bom.py` *(Item Groups, UOMs, 17 Raw Materials, 3 Sub-Assemblies, 4 Finished Goods, 3 Services, 5 Workstations, Operations, Routings, dan 7 Multi-Level BOMs)*
6. `seed/seed_partners.py` *(Supplier Groups, 7 Suppliers `SUP-001..007`, Customer Groups, Territories, 7 Customers `CUST-001..007`)*
7. `seed/seed_transactions.py` *(Skenario transaksi terpadu Bagian 5B `company-profile.md`: Opening Stock Entry, PO + PR + `Battery Cell QC Batch`, Multi-Level `Work Order` + `Quality Inspection` + `Serial No`, `Lead`/`Opportunity`/`Quotation`/`Sales Order`, `Delivery Note`, `Project` + `Field Commissioning Checklist`, `Cold Chain Telemetry Log`, `Issue` + `Maintenance Visit`, `Sales Invoice`, `Payment Entry`, dan `UMKM Tax Monthly Summary`)*

### D. Urutan Eksekusi & Verifikasi End-to-End
1. `bench --site suryabeku.localhost install-app suryabeku_erp` (menjalankan `after_install` milik `@erp-core`: membuat Role, Custom Field, Workflow, Workspace).
2. `bench --site suryabeku.localhost migrate` (sinkronisasi schema seluruh 6 Custom DocTypes & 4 Script Reports).
3. `bench --site suryabeku.localhost execute suryabeku_erp.seed.run_seed.run_all_seeds` (menjalankan seluruh seed `@erp-seed` secara idempoten).
4. Verifikasi ulang `run_all_seeds` ke-2 kali untuk memastikan *zero duplicate errors* (100% idempoten).
