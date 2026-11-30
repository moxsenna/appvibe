# Blueprint Implementasi Odoo ERP: CV Nusantara Roastery & Artisan Bakery

Dokumen ini menjadi acuan teknis tunggal bagi tim pengembangan (`@odoo-core` dan `@odoo-data`) untuk membangun modul kustom **`umkm_erp`** di atas Odoo serta menyiapkan data awal (*seed data*) dan pengujian otomatis.

---

## 1. Pemetaan Modul Odoo

### A. Modul Inti Odoo (*Core Modules*)
Modul kustom `umkm_erp` bergantung (*depends*) pada modul inti Odoo berikut:
- `base` — Pengaturan dasar sistem, pengguna, dan perusahaan.
- `contacts` — Master data Pemasok (`SUP-*`) dan Pelanggan B2B/B2C (`CUST-*`).
- `sale_management` — Manajemen penawaran, *Sales Order*, termin pembayaran, dan kanal penjualan.
- `purchase` — Manajemen *Purchase Order* bahan baku/kemasan ke pemasok dan *Vendor Bill*.
- `stock` — Manajemen gudang (`WH/Bahan-Baku`, `WH/Barang-Jadi`, `WH/Karantina-QC`) dan pergerakan stok.
- `mrp` — *Bill of Materials (BOM)*, *Manufacturing Orders (MO)*, dan konsumsi bahan baku.
- `account` — Faktur penjualan/pembelian, jurnal akuntansi, piutang/hutang, dan laporan keuangan.
- `hr` — Data karyawan, jabatan, dan departemen UMKM.

### B. Struktur Modul Kustom (`addons/umkm_erp/`)
```text
addons/umkm_erp/
├── __init__.py
├── __manifest__.py
├── security/
│   ├── umkm_security.xml
│   └── ir.model.access.csv
├── models/
│   ├── __init__.py
│   ├── res_company.py
│   ├── product_template.py
│   ├── sale_order.py
│   ├── mrp_production.py
│   ├── umkm_production_batch.py
│   └── umkm_tax_summary.py
├── views/
│   ├── res_company_views.xml
│   ├── product_views.xml
│   ├── sale_order_views.xml
│   ├── mrp_production_views.xml
│   ├── umkm_production_batch_views.xml
│   ├── umkm_tax_summary_views.xml
│   └── umkm_menus.xml
├── report/
│   ├── umkm_reports.xml
│   ├── umkm_batch_report.xml
│   └── umkm_tax_report.xml
├── data/
│   ├── umkm_sequence_data.xml
│   ├── res_company_data.xml
│   ├── res_partner_data.xml
│   ├── hr_employee_data.xml
│   ├── product_data.xml
│   ├── bom_data.xml
│   └── umkm_operations_data.xml
└── tests/
    ├── __init__.py
    └── test_umkm_erp.py
```

---

## 2. Spesifikasi Model & Field (`@odoo-core`)

### A. Ekstensi Model Inti (`_inherit`)

#### 1. `res.company` (`models/res_company.py`)
Menyimpan identitas legalitas dan rezim pajak UMKM:
- `umkm_nib` (`fields.Char`, string=`"NIB"`)
- `umkm_npwp` (`fields.Char`, string=`"NPWP"`)
- `umkm_halal_cert` (`fields.Char`, string=`"No. Sertifikat Halal"`)
- `umkm_tax_regime` (`fields.Selection`, selection=`[('pp55_final', 'PP 55/2022 - PPh Final 0.5%'), ('pkp_normal', 'PKP Normal (PPN 11%)')]`, default=`'pp55_final'`, string=`"Rezim Pajak UMKM"`)
- `umkm_pph_final_rate` (`fields.Float`, default=`0.5`, string=`"Tarif PPh Final (%)"`)

#### 2. `product.template` (`models/product_template.py`)
Menyimpan SKU standar UMKM, klasifikasi bahan/produk, target HPP, dan estimasi margin:
- `umkm_sku` (`fields.Char`, string=`"Kode SKU UMKM"`, index=True)
- `umkm_category_type` (`fields.Selection`, selection=`[('raw_material', 'Bahan Baku'), ('packaging', 'Kemasan'), ('finished_good', 'Produk Jadi'), ('bundle', 'Paket/Hampers')]`, string=`"Tipe Item UMKM"`)
- `umkm_hpp_target` (`fields.Float`, string=`"Target HPP (IDR)"`, digits=`'Product Price'`)
- `umkm_margin_pct` (`fields.Float`, string=`"Estimasi Margin (%)"`, compute=`'_compute_umkm_margin'`, store=True)
  - Rumus: `((list_price - umkm_hpp_target) / list_price) * 100.0` jika `list_price > 0` else `0.0`.
- `umkm_shelf_life_days` (`fields.Integer`, string=`"Masa Simpan (Hari)"`, default=`90`)

#### 3. `sale.order` (`models/sale_order.py`)
Melacak kanal penjualan B2B/B2C, total HPP order, margin kotor, dan estimasi PPh Final 0,5%:
- `umkm_sales_channel` (`fields.Selection`, selection=`[('b2b_cafe', 'B2B Kafe/Resto'), ('b2b_reseller', 'B2B Reseller'), ('b2c_retail', 'B2C Retail/Online')]`, default=`'b2b_cafe'`, string=`"Kanal Penjualan"`)
- `umkm_total_hpp` (`fields.Monetary`, string=`"Total HPP"`, compute=`'_compute_umkm_margin_tax'`, store=True, currency_field=`'currency_id'`)
  - Dihitung dari jumlah `line.product_uom_qty * (line.product_id.product_tmpl_id.umkm_hpp_target or line.product_id.standard_price)` pada `order_line`.
- `umkm_gross_margin` (`fields.Monetary`, string=`"Margin Kotor"`, compute=`'_compute_umkm_margin_tax'`, store=True, currency_field=`'currency_id'`)
  - Rumus: `amount_untaxed - umkm_total_hpp`.
- `umkm_gross_margin_pct` (`fields.Float`, string=`"Margin Kotor (%)"`, compute=`'_compute_umkm_margin_tax'`, store=True)
  - Rumus: `(umkm_gross_margin / amount_untaxed) * 100.0` jika `amount_untaxed > 0` else `0.0`.
- `umkm_pph_final_est` (`fields.Monetary`, string=`"Estimasi PPh Final (0.5%)"`, compute=`'_compute_umkm_margin_tax'`, store=True, currency_field=`'currency_id'`)
  - Rumus: jika `company_id.umkm_tax_regime == 'pp55_final'`, maka `amount_untaxed * (company_id.umkm_pph_final_rate / 100.0)` else `0.0`.

#### 4. `mrp.production` (`models/mrp_production.py`)
Menghubungkan *Manufacturing Order* dengan batch produksi dan QC UMKM:
- `umkm_batch_id` (`fields.Many2one('umkm.production.batch')`, string=`"Batch Produksi UMKM"`, ondelete=`'set null'`)
- `umkm_roast_profile` (`fields.Selection`, selection=`[('light', 'Light Roast'), ('medium', 'Medium Roast'), ('medium_dark', 'Medium-Dark'), ('dark', 'Dark Roast'), ('non_coffee', 'Non-Kopi / Bakery')]`, default=`'medium'`, string=`"Profil Sangrai / Proses"`)
- `umkm_qc_status` (`fields.Selection`, selection=`[('pending', 'Menunggu QC'), ('passed', 'Lolos QC'), ('rejected', 'Ditolak / Karantina')]`, default=`'pending'`, string=`"Status QC"`)
- `umkm_qc_notes` (`fields.Text`, string=`"Catatan QC"`)
- `umkm_shrinkage_pct` (`fields.Float`, string=`"Susut Produksi (%)"`, default=`0.0`)

---

### B. Model Kustom Baru

#### 1. `umkm.production.batch` (`models/umkm_production_batch.py`)
`_inherit = ['mail.thread', 'mail.activity.mixin']`
Mengelola batch produksi harian dan persetujuan QC:
- `name` (`fields.Char`, required=True, copy=False, readonly=True, default=`'New'`, string=`"No. Batch"`) — menggunakan `ir.sequence` kode `umkm.production.batch` (prefix `BATCH/%(year)s/`).
- `date` (`fields.Date`, required=True, default=`fields.Date.context_today`, string=`"Tanggal Produksi"`)
- `company_id` (`fields.Many2one('res.company')`, required=True, default=`lambda self: self.env.company`)
- `responsible_id` (`fields.Many2one('hr.employee')`, string=`"Penanggung Jawab"`)
- `product_id` (`fields.Many2one('product.product')`, required=True, string=`"Produk Jadi"`)
- `qty_planned` (`fields.Float`, required=True, default=`1.0`, string=`"Target Qty"`)
- `qty_actual` (`fields.Float`, string=`"Qty Aktual Lolos QC"`)
- `qc_status` (`fields.Selection`, selection=`[('draft', 'Draft'), ('in_progress', 'Proses Produksi'), ('qc_pending', 'Menunggu QC'), ('passed', 'Lolos QC'), ('rejected', 'Ditolak')]`, default=`'draft'`, tracking=True, string=`"Status Batch & QC"`)
- `qc_notes` (`fields.Text`, string=`"Catatan Kualitas & Organoleptik"`)
- `production_ids` (`fields.One2many('mrp.production', 'umkm_batch_id')`, string=`"Manufacturing Orders"`)
- **Methods / Workflow Actions**:
  - `action_start()`: ubah `qc_status` -> `'in_progress'`
  - `action_qc_pending()`: ubah `qc_status` -> `'qc_pending'`
  - `action_pass_qc()`: ubah `qc_status` -> `'passed'` (jika `qty_actual == 0`, isi dengan `qty_planned`)
  - `action_reject_qc()`: ubah `qc_status` -> `'rejected'`

#### 2. `umkm.tax.summary` (`models/umkm_tax_summary.py`)
`_inherit = ['mail.thread', 'mail.activity.mixin']`
Rekapitulasi omzet, HPP, laba kotor, dan kewajiban PPh Final 0,5% bulanan:
- `name` (`fields.Char`, required=True, string=`"Periode Pajak"`) — contoh: `"2026-11"`
- `date_start` (`fields.Date`, required=True, string=`"Tanggal Mulai"`)
- `date_end` (`fields.Date`, required=True, string=`"Tanggal Selesai"`)
- `company_id` (`fields.Many2one('res.company')`, required=True, default=`lambda self: self.env.company`)
- `currency_id` (`fields.Many2one('res.currency')`, related=`'company_id.currency_id'`)
- `total_gross_revenue` (`fields.Monetary`, string=`"Total Omzet Bruto"`, compute=`'_compute_tax_summary'`, store=True, currency_field=`'currency_id'`)
- `total_hpp` (`fields.Monetary`, string=`"Total HPP"`, compute=`'_compute_tax_summary'`, store=True, currency_field=`'currency_id'`)
- `total_gross_profit` (`fields.Monetary`, string=`"Laba Kotor"`, compute=`'_compute_tax_summary'`, store=True, currency_field=`'currency_id'`)
- `pph_final_amount` (`fields.Monetary`, string=`"PPh Final UMKM (0.5%)"`, compute=`'_compute_tax_summary'`, store=True, currency_field=`'currency_id'`)
- `state` (`fields.Selection`, selection=`[('draft', 'Draft'), ('confirmed', 'Terkonfirmasi'), ('paid', 'Sudah Lapor & Bayar')]`, default=`'draft'`, tracking=True, string=`"Status"`)
- `payment_date` (`fields.Date`, string=`"Tanggal Setor Pajak"`)
- `ntpn_code` (`fields.Char`, string=`"Kode NTPN"`)
- **Logika `_compute_tax_summary`**:
  - Cari seluruh `sale.order` milik `company_id` dengan `state in ('sale', 'done')` dan `date_order` berada di antara `date_start` s/d `date_end`.
  - Jumlahkan `amount_untaxed` -> `total_gross_revenue`, `umkm_total_hpp` -> `total_hpp`, `total_gross_profit = total_gross_revenue - total_hpp`, dan `pph_final_amount = total_gross_revenue * (company_id.umkm_pph_final_rate / 100.0)` (jika rezim `pp55_final`).
- **Methods**:
  - `action_recompute()`: memicu ulang `_compute_tax_summary()`
  - `action_confirm()`: ubah `state` -> `'confirmed'`
  - `action_mark_paid()`: ubah `state` -> `'paid'`

---

## 3. Keamanan, Tampilan, dan Laporan (`@odoo-core`)

### A. Hak Akses (`security/umkm_security.xml` & `ir.model.access.csv`)
Kategori modul: `module_category_umkm_erp` ("UMKM ERP")
1. `group_umkm_staff_sales_warehouse` ("Staf Penjualan & Gudang"): baca batch produksi, baca ringkasan pajak.
2. `group_umkm_staff_production` ("Staf Produksi & QC"): baca/tulis/buat `umkm.production.batch`, baca ringkasan pajak.
3. `group_umkm_manager` ("Owner / Manajer UMKM", `implied_ids`: kedua grup staf di atas): akses penuh CRUD ke `umkm.production.batch` dan `umkm.tax.summary`.

### B. Struktur Menu (`views/umkm_menus.xml`)
- **Root Menu**: `UMKM ERP` (`menu_umkm_erp_root`)
  - **Ringkasan Pajak & Omzet** (`umkm.tax.summary` — tree, form, graph/pivot)
  - **Batch Produksi & QC** (`umkm.production.batch` — tree, form, kanban)
  - **Katalog Produk & HPP** (`product.template` — action khusus dengan kolom `umkm_sku`, `umkm_hpp_target`, `list_price`, `umkm_margin_pct`)
  - **Order Penjualan & Margin** (`sale.order` — menampilkan `umkm_sales_channel`, `umkm_gross_margin`, `umkm_pph_final_est`)
  - **Konfigurasi Legalitas UMKM** (`res.company`)

### C. Laporan QWeb PDF (`report/`)
1. **Kartu Batch Produksi & QC** (`report_umkm_batch`): mencetak nomor batch, tanggal, produk, target vs aktual, status QC, dan catatan QC.
2. **Laporan Ringkasan Omzet & PPh Final UMKM 0,5%** (`report_umkm_tax_summary`): mencetak periode, omzet bruto, total HPP, laba kotor, nominal PPh Final 0,5%, status setor, dan kode NTPN.

---

## 4. Panduan Seed Data & Pengujian (`@odoo-data`)

`@odoo-data` harus membuat data XML/CSV di `addons/umkm_erp/data/` dan unit test di `addons/umkm_erp/tests/test_umkm_erp.py` yang 100% sinkron dengan `docs/company-profile.md` dan spesifikasi model di atas:
1. **Perusahaan (`res.company`)**: Update `base.main_company` menjadi *CV Nusantara Roastery & Artisan Bakery*, mata uang IDR, `umkm_nib = '1248000918273'`, `umkm_npwp = '91.482.731.8-652.000'`, `umkm_tax_regime = 'pp55_final'`, `umkm_pph_final_rate = 0.5`.
2. **Lokasi Gudang (`stock.location`)**: Tambah lokasi internal `WH/Bahan-Baku`, `WH/Barang-Jadi`, dan `WH/Karantina-QC`.
3. **Karyawan (`hr.employee` & `hr.department`)**: 5 departemen & 10 karyawan (`EMP-001` s/d `EMP-010`).
4. **Partner (`res.partner`)**: 6 Pemasok (`SUP-001` s/d `SUP-006`) dan 8 Pelanggan (`CUST-001` s/d `CUST-008`).
5. **Produk (`product.template`)**: 12 Bahan Baku/Kemasan (`RM-*`) dan 8 Produk Jadi (`FG-*`) lengkap dengan `umkm_sku`, `umkm_category_type`, `umkm_hpp_target`, `standard_price`, dan `list_price`.
6. **BOM (`mrp.bom` & `mrp.bom.line`)**: 8 BOM sesuai rincian pada `docs/company-profile.md` bagian 3.C.
7. **Transaksi Demo**: Minimal 2 `umkm.production.batch`, 2 `sale.order` (1 B2B + 1 B2C) yang terkonfirmasi, dan 1 `umkm.tax.summary` bulanan agar dashboard/laporan langsung terisi saat modul diinstal.
8. **Unit Test (`tests/test_umkm_erp.py`)**:
   - Uji perhitungan `umkm_margin_pct` pada `product.template`.
   - Uji perhitungan `umkm_total_hpp`, `umkm_gross_margin`, dan `umkm_pph_final_est` pada `sale.order`.
   - Uji alur status `umkm.production.batch` (`draft` -> `in_progress` -> `qc_pending` -> `passed`).
   - Uji agregasi `umkm.tax.summary` terhadap `sale.order` terkonfirmasi.
