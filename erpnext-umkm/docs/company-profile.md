# Profil Perusahaan: PT SuryaBeku Rekayasa Nusantara

> Dokumen ini merupakan profil bisnis, struktur organisasi, master data rantai pasok, rekayasa manufaktur, dan prosedur operasional standar untuk **PT SuryaBeku Rekayasa Nusantara** (*Brand*: **SuryaBeku**) yang menjadi dasar implementasi sistem **ERPNext v15** (`frappe/erpnext`).

---

## 1. Identitas Perusahaan

| Atribut | Detail |
| :--- | :--- |
| **Nama Resmi** | PT SuryaBeku Rekayasa Nusantara |
| **Singkatan / Kode Perusahaan** | `SBRN` |
| **Nama Merek (Brand)** | SuryaBeku |
| **Bidang Usaha** | Manufaktur & Layanan Rekayasa Sistem Pendingin Tenaga Surya (*Solar-Powered Cold-Chain*) serta Kontroler Telemetri IoT |
| **Produk & Layanan Inti** | Solar Portable Cold Box (120L & 250L), Off-Grid Modular Cold Room (10m³), IoT Cold-Chain Telemetry Kit, serta Jasa Instalasi, Kalibrasi & Kontrak Pemeliharaan |
| **Skala Usaha** | UMKM / Industri Kecil-Menengah Teknologi Terapan (16 Karyawan, 8 Divisi) |
| **Alamat Pabrik & Workshop** | Kawasan Industri PIER (*Pasuruan Industrial Estate Rembang*), Jl. Rembang Industri II No. 18, Kab. Pasuruan, Jawa Timur 67152 |
| **Alamat Kantor Pemasaran & Lab IoT** | Ruko Gateway Blok B-09, Jl. Raya Waru, Sidoarjo / Surabaya Selatan, Jawa Timur 61256 |
| **Tahun Berdiri** | 2022 (Transformasi Badan Hukum PT Perorangan/Perseroan Terbatas Tahun 2024) |
| **Kontak Resmi** | `halo@suryabeku.co.id` \| `+62 343-842-1908` \| `https://suryabeku.co.id` |
| **Mata Uang Dasar & Tahun Buku** | `IDR` (Rupiah Indonesia) \| Tahun Fiskal `2026` (`2026-01-01` s.d. `2026-12-31`) |

### Visi & Misi
- **Visi**: Menjadi penyedia solusi rantai dingin tenaga surya (*off-grid solar cold-chain*) dan telemetri IoT terdepan di Indonesia untuk memperkuat ketahanan pangan nelayan pesisir, agribisnis hortikultura, dan logistik daerah 3T.
- **Misi**:
  1. Merancang dan merakit unit pendingin DC bertenaga surya dengan efisiensi tinggi menggunakan baterai LiFePO4 yang andal dan ramah lingkungan (refrigeran hidrokarbon R290/R600a).
  2. Menghadirkan transparansi suhu *real-time* berbasis IoT (*Cloud Telemetry*) guna menekan susut panen (*post-harvest loss*) koperasi perikanan dan pertanian.
  3. Membangun layanan purna jual dan *field commissioning* yang responsif serta transparan melalui tata kelola ERP terintegrasi.

### Profil Legalitas, Sertifikasi & Perpajakan UMKM
| Dokumen / Atribut | Nomor / Keterangan | Relevansi ERPNext |
| :--- | :--- | :--- |
| **NIB (OSS-RBA)** | `0220104829175` | Identitas legal perusahaan pada dokumen B2G/ekspor |
| **KBLI Utama** | `28193` (Industri Mesin Pendingin & Pengkondisi Udara) | Klasifikasi manufaktur utama |
| **KBLI Pendukung** | `27111` (Sistem Tenaga Surya/Baterai), `26511` (Alat Kontrol & IoT), `43224` (Instalasi Pendingin) | Segmentasi pendapatan manufaktur vs jasa instalasi |
| **NPWP (16 Digit / Lama)** | `0918472651423000` (`91.847.265.1-423.000`) | `Company.tax_id` dan faktur pajak/bukti potong |
| **Sertifikasi TKDN & SNI** | TKDN Kemenperin: `42,8%` (`FG-CBX-120S`), `38,5%` (`FG-CRM-10M3`); SNI IEC 60335-2-24; ISO 9001:2015 Readiness | *Custom Field* TKDN % pada master `Item` untuk tender B2G/e-Katalog |
| **Rezim Pajak UMKM** | **PP No. 55 Tahun 2022** — PPh Final UMKM **0,5%** dari peredaran bruto bulanan (batas omzet Rp 4,8 Miliar/tahun) | Rekap otomatis melalui DocType `UMKM Tax Monthly Summary` & pelaporan NTPN |
| **Kesiapan PKP & B2G** | Proyeksi omzet 2026 mendekati/melewati ambang Rp 4,8 M → siap **PKP PPN 11%** (serta dukungan penyesuaian DPP Nilai Lain 11/12 sesuai PMK 131/2024), pemungutan **PPh 22 B2G (1,5%)**, **PPh 23 Jasa Teknik (2%)**, dan **PPh 21 TER (PP 58/2023)** | *Sales/Purchase Taxes and Charges Template*, *Tax Withholding Category* |

---

## 2. Struktur Organisasi (8 Divisi) & Daftar 16 Karyawan

PT SuryaBeku Rekayasa Nusantara beroperasi dengan **16 karyawan** yang terstruktur secara jelas ke dalam **8 divisi fungsional**. Setiap divisi dipetakan ke `Department` dan `Cost Center` tersendiri di ERPNext v15 untuk pengendalian anggaran (*budgeting*) dan analisis profitabilitas per divisi.

### A. Ringkasan 8 Divisi & Pusat Biaya (*Cost Center*)
| No | Kode Divisi | Nama Divisi (`Department` ERPNext) | Kode Cost Center | Jumlah SDM | Fungsi Utama |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | `DIV-01` | Direksi & QA/QC | `CC-01 Direksi & QA/QC - SBRN` | 2 | Tata kelola strategis, persetujuan PO besar, inspeksi QC material & produk jadi, kepatuhan TKDN/SNI |
| 2 | `DIV-02` | HR & General Affairs | `CC-02 HR & GA - SBRN` | 1 | Manajemen karyawan, kontrak, absensi/cuti, BPJS Kesehatan & Ketenagakerjaan, K3 workshop |
| 3 | `DIV-03` | Finance, Accounting & Tax | `CC-03 Finance & Tax - SBRN` | 2 | Pembukuan IDR, arus kas, piutang/hutang, penggajian, PPh Final 0,5% / PPN / PPh 21 TER |
| 4 | `DIV-04` | Purchasing & Vendor Mgmt | `CC-04 Purchasing - SBRN` | 1 | Pengadaan lokal & impor komponen DC/LiFePO4, RFQ, negosiasi vendor, landed cost impor |
| 5 | `DIV-05` | Warehouse & Cold-Chain Logistics | `CC-05 Warehouse & Logistics - SBRN` | 2 | Penerimaan barang, pelacakan Batch/Serial No, stok minimum, pengiriman unit & alat lapangan |
| 6 | `DIV-06` | Manufacturing & Assembly | `CC-06 Manufacturing - SBRN` | 4 | Fabrikasi bodi insulasi, perakitan baterai BMS, sistem refrigerasi R290, kontroler IoT |
| 7 | `DIV-07` | Sales, B2B/B2G & CRM | `CC-07 Sales & CRM - SBRN` | 2 | Akuisisi koperasi nelayan/agribisnis, tender B2G/e-Katalog, pipeline CRM, kontrak AMC |
| 8 | `DIV-08` | Field Installation & IoT Support | `CC-08 Field & IoT Support - SBRN` | 2 | Instalasi *off-grid cold room*, *commissioning* lapangan, pemeliharaan berkala, pemantauan telemetri IoT |

### B. Daftar Lengkap 16 Karyawan (`Employee` Master)

*Catatan Perhitungan PPh 21 & BPJS (2026):*
- **BPJS Kesehatan (5%)**: `4%` ditanggung perusahaan, `1%` dipotong karyawan (batas upah Rp 12.000.000).
- **BPJS Ketenagakerjaan**: JKK (`0,89%` risiko manufaktur sedang-rendah) + JKM (`0,30%`) + JHT (`3,7%` perusahaan / `2%` karyawan) + JP (`2%` perusahaan / `1%` karyawan, batas upah Rp 10.042.300).
- **PPh 21**: Menggunakan skema Tarif Efektif Rata-Rata (**TER Bulanan** sesuai PP 58/2023) berdasarkan status PTKP (`TK/0`, `K/0`, `K/1`, `K/2`).

| No | ID Karyawan | Nama Lengkap | Divisi (`Department`) | Jabatan (`Designation`) | Status & PTKP | Gaji Pokok (IDR) | Tunjangan Tetap (IDR) | Total Bruto/Bln (IDR) | BPJS Perusahaan (IDR) | Est. Potongan BPJS + PPh21 TER (IDR) |
| :---: | :--- | :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| 1 | `SB-EMP-001` | Ir. Baskoro Adi Nugroho, S.T., M.T. | Direksi & QA/QC | Direktur Utama | Tetap (`K/2`) | 18.000.000 | 4.000.000 | 22.000.000 | 1.756.246 | 2.660.423 |
| 2 | `SB-EMP-002` | Ratih Kusuma Wardhani, S.T. | Direksi & QA/QC | QA/QC & Compliance Lead | Tetap (`K/1`) | 8.500.000 | 1.500.000 | 10.000.000 | 1.089.000 | 575.000 |
| 3 | `SB-EMP-003` | Citra Dewi Anggraini, S.Psi. | HR & General Affairs | HR & GA Officer | Tetap (`TK/0`) | 6.500.000 | 1.000.000 | 7.500.000 | 816.750 | 400.000 |
| 4 | `SB-EMP-004` | Hendrawan Putra, S.E., BKP | Finance, Accounting & Tax | Finance & Tax Lead | Tetap (`K/1`) | 9.000.000 | 1.500.000 | 10.500.000 | 1.119.346 | 615.423 |
| 5 | `SB-EMP-005` | Nabila Putri Rahmawati, A.Md.Ak. | Finance, Accounting & Tax | Accounting & AR/AP Staff | Tetap (`TK/0`) | 5.500.000 | 800.000 | 6.300.000 | 686.070 | 299.250 |
| 6 | `SB-EMP-006` | Teguh Santoso | Purchasing & Vendor Mgmt | Purchasing & Import Specialist | Tetap (`K/1`) | 7.500.000 | 1.200.000 | 8.700.000 | 947.430 | 478.500 |
| 7 | `SB-EMP-007` | Bagus Prasetyo | Warehouse & Cold-Chain Logistics | Warehouse & Inventory Supervisor | Tetap (`K/0`) | 6.200.000 | 1.000.000 | 7.200.000 | 784.080 | 378.000 |
| 8 | `SB-EMP-008` | Fajar Ramadhan | Warehouse & Cold-Chain Logistics | Logistics & Material Handler | Tetap (`TK/0`) | 4.800.000 | 700.000 | 5.500.000 | 598.950 | 233.750 |
| 9 | `SB-EMP-009` | Eko Wahyudi, S.T. | Manufacturing & Assembly | Production & Engineering Manager | Tetap (`K/2`) | 10.500.000 | 2.000.000 | 12.500.000 | 1.253.146 | 790.423 |
| 10 | `SB-EMP-010` | Dimas Setiawan | Manufacturing & Assembly | Refrigeration & Piping Technician | Tetap (`K/0`) | 5.800.000 | 900.000 | 6.700.000 | 729.630 | 335.000 |
| 11 | `SB-EMP-011` | Rizal Kurniawan | Manufacturing & Assembly | Solar Electrical & BMS Assembler | Tetap (`TK/0`) | 5.800.000 | 900.000 | 6.700.000 | 729.630 | 335.000 |
| 12 | `SB-EMP-012` | Wahyu Hidayat | Manufacturing & Assembly | Sheet Metal & Insulation Fabricator | Kontrak (`TK/0`) | 5.200.000 | 800.000 | 6.000.000 | 653.400 | 270.000 |
| 13 | `SB-EMP-013` | Aditya Pratama, S.Kom. | Sales, B2B/B2G & CRM | B2B & B2G Sales Manager | Tetap (`K/1`) | 9.500.000 | 2.000.000 | 11.500.000 | 1.188.246 | 745.423 |
| 14 | `SB-EMP-014` | Maya Puspitasari | Sales, B2B/B2G & CRM | Inside Sales & CRM Executive | Tetap (`TK/0`) | 5.500.000 | 1.000.000 | 6.500.000 | 707.850 | 318.500 |
| 15 | `SB-EMP-015` | Yoga Permana, S.T. | Field Installation & IoT Support | Field Commissioning & IoT Engineer | Tetap (`K/0`) | 7.800.000 | 1.500.000 | 9.300.000 | 1.012.770 | 534.750 |
| 16 | `SB-EMP-016` | Arifin Hidayatullah | Field Installation & IoT Support | Field Maintenance Technician | Kontrak (`TK/0`) | 5.400.000 | 1.000.000 | 6.400.000 | 696.960 | 310.400 |
| **TOTAL** | **16 Orang** | | **8 Divisi** | | | **121.500.000** | **21.800.000** | **143.300.000** | **14.769.504** | **9.279.842** |

*Catatan: Beban gaji + tunjangan bruto bulanan = **Rp 143.300.000**, beban iuran BPJS perusahaan = **Rp 14.769.504**, sehingga total biaya tenaga kerja langsung & tidak langsung (CTC) per bulan adalah **Rp 158.069.504**.*

---

## 3. Master Produk, Bahan Baku, BOM, Workstation & Routing

### A. Bahan Baku & Komponen Utama (`Raw Materials` — 17 Item)

Semua item di bawah memiliki `is_stock_item = 1` dan metode valuasi **Moving Average**. Komponen kritis (kompresor, baterai LiFePO4, kontroler IoT, sensor, refrigeran) diwajibkan menggunakan pelacakan **Batch** (`has_batch_no = 1`).

| Kode Item (`item_code`) | Nama Item | Item Group | UoM | Batch / Serial | Reorder Level (`Min Qty`) | Reorder Qty | Harga Beli Rata-rata (IDR) | Pemasok Utama |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | ---: | :--- |
| `RM-COMP-DC24` | Kompresor DC Brushless 24V R600a/R290 | `Komponen Refrigerasi` | `Nos` | Batch | 15 | 25 | 2.150.000 | `SUP-001` (Shenzhen CoolTech) |
| `RM-COMP-BLDC48` | Kompresor Inverter BLDC 48V 1.5HP R290 | `Komponen Refrigerasi` | `Nos` | Batch | 5 | 8 | 6.800.000 | `SUP-001` (Shenzhen CoolTech) |
| `RM-SOLAR-450W` | Panel Surya Monocrystalline 450Wp Half-Cell | `Komponen Energi Surya` | `Nos` | Batch | 10 | 20 | 1.450.000 | `SUP-003` (PT Surya Energi Jatim) |
| `RM-SOLAR-150W` | Panel Surya Monocrystalline 150Wp Portable | `Komponen Energi Surya` | `Nos` | Batch | 16 | 30 | 620.000 | `SUP-003` (PT Surya Energi Jatim) |
| `RM-BATT-LFP24100` | Sel Baterai LiFePO4 Prismatic 3.2V 100Ah Grade-A | `Komponen Baterai & BMS` | `Nos` | Batch + QC | 80 | 160 | 720.000 | `SUP-002` (CATL/EVE Distributor HK) |
| `RM-BMS-8S100A` | Smart BMS 8S 24V 100A UART/RS485 | `Komponen Baterai & BMS` | `Nos` | Batch | 12 | 20 | 485.000 | `SUP-002` (CATL/EVE Distributor HK) |
| `RM-MPPT-40A` | Solar Charge Controller MPPT 40A 12V/24V | `Komponen Energi Surya` | `Nos` | Batch | 10 | 20 | 950.000 | `SUP-003` (PT Surya Energi Jatim) |
| `RM-MPPT-60A48V` | Hybrid Solar MPPT Inverter Controller 48V 60A | `Komponen Energi Surya` | `Nos` | Batch | 4 | 6 | 3.850.000 | `SUP-003` (PT Surya Energi Jatim) |
| `RM-MCU-ESP32S3` | Modul Mikrokontroler ESP32-S3 + LoRa/4G Cat-1 | `Komponen IoT & Elektronik` | `Nos` | Batch | 20 | 40 | 310.000 | `SUP-004` (CV DigiPart Surabaya) |
| `RM-SENS-TEMP2` | Sensor Suhu & Kelembaban Industri PT100/SHT35 | `Komponen IoT & Elektronik` | `Nos` | Batch | 30 | 60 | 165.000 | `SUP-004` (CV DigiPart Surabaya) |
| `RM-INS-PU50` | Panel Insulasi Polyurethane (PU) Sandwich 50mm | `Material Struktur & Insulasi` | `Square Meter` | Batch | 40 | 80 | 285.000 | `SUP-005` (PT Insulasi Nusantara) |
| `RM-INS-PU100` | Panel Insulasi Polyurethane (PU) Cam-Lock 100mm | `Material Struktur & Insulasi` | `Square Meter` | Batch | 60 | 120 | 440.000 | `SUP-005` (PT Insulasi Nusantara) |
| `RM-ALU-SHEET` | Plat Aluminium Marine-Grade 5052 1.5mm | `Material Struktur & Insulasi` | `Square Meter` | Non-Batch | 30 | 60 | 240.000 | `SUP-006` (PT Logam Mandiri Pasuruan) |
| `RM-EVAP-COIL` | Evaporator Copper Coil & Roll-Bond Plate | `Komponen Refrigerasi` | `Nos` | Non-Batch | 15 | 25 | 520.000 | `SUP-007` (CV Teknik Dingin Sentosa) |
| `RM-COND-FAN` | Kondensor Finned Tube + Kipas Axial DC 24V | `Komponen Refrigerasi` | `Nos` | Non-Batch | 15 | 25 | 460.000 | `SUP-007` (CV Teknik Dingin Sentosa) |
| `RM-REF-R290` | Refrigeran Hidrokarbon R290/R600a Food-Grade | `Material Habis Pakai` | `Kg` | Batch | 20 | 40 | 185.000 | `SUP-007` (CV Teknik Dingin Sentosa) |
| `RM-ELEC-HARNESS` | Kabel Surya PV 6mm², Konektor MC4, MCB DC & Box IP65 | `Komponen IoT & Elektronik` | `Set` | Non-Batch | 20 | 40 | 340.000 | `SUP-004` (CV DigiPart Surabaya) |

### B. Sub-Assemblies (`Sub-Rakitan / WIP` — 3 Item)

Seluruh *Sub-Assembly* diproduksi melalui `Work Order` internal sebelum dirakit ke produk jadi (`FG`) dan dilacak dengan **Serial No** tersendiri untuk kemudahan garansi dan penggantian modul di lapangan.

| Kode Item | Nama Sub-Assembly | Item Group | UoM | Pelacakan | Biaya Material BOM (IDR) | Est. Biaya Operasi (IDR) | Total HPP Standar (IDR) |
| :--- | :--- | :--- | :--- | :---: | ---: | ---: | ---: |
| `SA-BATT-24V100` | Modul Baterai LiFePO4 24V 100Ah (2,56 kWh) | `Sub-Assembly` | `Nos` | Serial + Batch | 6.415.000 | 185.000 | 6.600.000 |
| `SA-IOT-CTRL01` | SuryaBeku IoT Cold-Chain Telemetry Controller v2 | `Sub-Assembly` | `Nos` | Serial | 810.000 | 90.000 | 900.000 |
| `SA-COND-UNIT24` | Unit Kondensasi DC 24V Terpadu | `Sub-Assembly` | `Nos` | Serial | 3.222.500 | 177.500 | 3.400.000 |

### C. Produk Jadi (`Finished Goods` — 4 Flagship SKU)

Seluruh produk jadi wajib memiliki **Serial No** (`has_serial_no = 1`) dan masa garansi (`warranty_period` dalam hari) agar Divisi 8 (`Field Installation & IoT Support`) dapat melacak riwayat unit di pelanggan.

| Kode Item | Nama Produk Jadi | Item Group | UoM | Pelacakan | Garansi | TKDN (%) | HPP Target (IDR) | Harga Jual B2B (IDR) | Est. Margin Kotor |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | ---: | ---: | :---: |
| `FG-CBX-120S` | SuryaBox 120L Solar Portable Cold Box | `Produk Jadi` | `Nos` | Serial No | 730 hari (24 bln) | 42,8% | 14.375.000 | 21.500.000 | 33,1% |
| `FG-CBX-250M` | SuryaBox 250L Marine Fisher Cold Chest | `Produk Jadi` | `Nos` | Serial No | 730 hari (24 bln) | 41,2% | 17.345.000 | 27.500.000 | 36,9% |
| `FG-CRM-10M3` | SuryaRoom 10m³ Off-Grid Modular Cold Room | `Produk Jadi` | `Nos` | Serial No | 1.095 hari (36 bln) | 38,5% | 68.365.000 | 105.000.000 | 34,9% |
| `FG-IOT-KIT01` | SuryaSense Cold-Chain IoT Retrofit Kit | `Produk Jadi` | `Nos` | Serial No | 365 hari (12 bln) | 52,0% | 1.325.000 | 2.950.000 | 55,1% |

### D. Layanan Rekayasa & Purna Jual (`Services` — 3 Item Non-Stok)

Seluruh layanan memiliki `is_stock_item = 0` dan ditautkan dengan proyek (`Project`), jadwal pemeliharaan (`Maintenance Schedule`), atau kunjungan lapangan (`Maintenance Visit`).

| Kode Item | Nama Layanan | Item Group | UoM | Harga Jual Standar (IDR) | Keterangan |
| :--- | :--- | :--- | :--- | ---: | :--- |
| `SRV-INST-CRM` | Jasa Instalasi & Commissioning Off-Grid Cold Room | `Layanan Rekayasa` | `Nos` | 12.500.000 | Pekerjaan sipil ringan, pemasangan panel cam-lock, instalasi PV & commissioning 48 jam |
| `SRV-AMC-IOT` | Kontrak Pemeliharaan Tahunan & Cloud IoT Telemetry | `Layanan Purna Jual` | `Nos` | 4.800.000 | Kunjungan preventif 2×/tahun + kuota SIM M2M & dashboard alert 12 bulan |
| `SRV-CAL-FIELD` | Jasa Kalibrasi Sensor & Servis Lapangan On-Site | `Layanan Purna Jual` | `Nos` | 1.850.000 | Kalibrasi sensor PT100, cek tekanan refrigeran & inspeksi BMS di lokasi pelanggan |

### E. Workstations, Operations & Routings

| Kode Workstation | Nama Workstation (`Workstation` ERPNext) | Lokasi | Tarif Operasi / Jam (IDR) | Kapasitas (Unit/Hari) |
| :--- | :--- | :--- | ---: | :---: |
| `WS-FAB-METAL` | Meja Fabrikasi Metal & Insulasi PU | Workshop PIER Blok A | 120.000 | 4 |
| `WS-BMS-ELEC` | Stasiun Perakitan Baterai LiFePO4 & BMS | Workshop PIER Blok B | 110.000 | 6 |
| `WS-REFRIG-VAC` | Stasiun Pemipaan Tembaga, Vakum & Pengisian R290 | Workshop PIER Blok B | 115.000 | 4 |
| `WS-IOT-CALIB` | Lab Kalibrasi IoT, Firmware & Telemetri | Lab Sidoarjo / PIER | 90.000 | 10 |
| `WS-QC-THERMAL` | Ruang Uji Beban Termal & Solar Burn-In 24 Jam | Workshop PIER Blok C | 100.000 | 4 |

**Operations & Routings Utama:**
1. **`RT-SA-BATT` (`SA-BATT-24V100`)**:
   - `OP-CELL-SORT` (Sorting & Matching Sel LiFePO4 3.2V @ `WS-BMS-ELEC`, 45 menit = Rp 82.500)
   - `OP-BMS-WELD` (Busbar Welding, Pemasangan Smart BMS & Test Beban @ `WS-BMS-ELEC`, 55 menit = Rp 102.500) → Total Operasi: **Rp 185.000**.
2. **`RT-SA-IOT` (`SA-IOT-CTRL01`)**:
   - `OP-IOT-FLASH` (Flashing Firmware ESP32-S3, Uji LoRa/4G & Kalibrasi Sensor @ `WS-IOT-CALIB`, 60 menit = Rp 90.000).
3. **`RT-SA-COND` (`SA-COND-UNIT24`)**:
   - `OP-REFRIG-BRAZE` (Brazing Pipa Tembaga, Uji Tekan Nitrogen, Vakum & Charging R290 @ `WS-REFRIG-VAC`, 93 menit ≈ Rp 177.500).
4. **`RT-FG-CBX120` (`FG-CBX-120S`)**:
   - `OP-FAB-BOX120` (Pemotongan Aluminium & Injeksi/Panel PU 50mm @ `WS-FAB-METAL`, 180 menit = Rp 360.000)
   - `OP-ASM-FINAL` (Integrasi Unit Kondensasi, Baterai 24V, MPPT & IoT @ `WS-REFRIG-VAC`, 150 menit = Rp 287.500)
   - `OP-QC-BURN24` (Uji Pull-Down Suhu -20°C & Verifikasi Telemetri @ `WS-QC-THERMAL`, 180 menit = Rp 300.000) → Total Operasi: **Rp 947.500**.
5. **`RT-FG-CBX250` (`FG-CBX-250M`)**:
   - `OP-FAB-BOX250` (240 menit @ `WS-FAB-METAL` = Rp 480.000) + `OP-ASM-FINAL` (180 menit @ `WS-REFRIG-VAC` = Rp 345.000) + `OP-QC-BURN24` (180 menit @ `WS-QC-THERMAL` = Rp 300.000) → Total Operasi: **Rp 1.125.000**.
6. **`RT-FG-CRM10` (`FG-CRM-10M3`)**:
   - `OP-FAB-CRM10` (360 menit @ `WS-FAB-METAL` = Rp 720.000) + `OP-ASM-CRM10` (420 menit @ `WS-REFRIG-VAC` = Rp 805.000) + `OP-QC-BURN24` (300 menit @ `WS-QC-THERMAL` = Rp 500.000) → Total Operasi: **Rp 2.025.000**.

### F. Multi-Level Bill of Materials (BOM)

#### Level 1 — BOM Sub-Assembly
1. **`BOM-SA-BATT-24V100-001`** (Menghasilkan `1 Nos SA-BATT-24V100`):
   - `RM-BATT-LFP24100` × `8 Nos` (@ Rp 720.000 = Rp 5.760.000)
   - `RM-BMS-8S100A` × `1 Nos` (@ Rp 485.000 = Rp 485.000)
   - `RM-ELEC-HARNESS` × `0,5 Set` (@ Rp 340.000 = Rp 170.000)
   - *Biaya Material:* Rp 6.415.000 + *Operasi `RT-SA-BATT`*: Rp 185.000 = **Total HPP Rp 6.600.000**

2. **`BOM-SA-IOT-CTRL01-001`** (Menghasilkan `1 Nos SA-IOT-CTRL01`):
   - `RM-MCU-ESP32S3` × `1 Nos` (@ Rp 310.000 = Rp 310.000)
   - `RM-SENS-TEMP2` × `2 Nos` (@ Rp 165.000 = Rp 330.000)
   - `RM-ELEC-HARNESS` × `0,5 Set` (@ Rp 340.000 = Rp 170.000)
   - *Biaya Material:* Rp 810.000 + *Operasi `RT-SA-IOT`*: Rp 90.000 = **Total HPP Rp 900.000**

3. **`BOM-SA-COND-UNIT24-001`** (Menghasilkan `1 Nos SA-COND-UNIT24`):
   - `RM-COMP-DC24` × `1 Nos` (@ Rp 2.150.000 = Rp 2.150.000)
   - `RM-EVAP-COIL` × `1 Nos` (@ Rp 520.000 = Rp 520.000)
   - `RM-COND-FAN` × `1 Nos` (@ Rp 460.000 = Rp 460.000)
   - `RM-REF-R290` × `0,5 Kg` (@ Rp 185.000 = Rp 92.500)
   - *Biaya Material:* Rp 3.222.500 + *Operasi `RT-SA-COND`*: Rp 177.500 = **Total HPP Rp 3.400.000**

#### Level 2 — BOM Produk Jadi (Multi-Level)
4. **`BOM-FG-CBX-120S-001`** (Menghasilkan `1 Nos FG-CBX-120S` — SuryaBox 120L):
   - `SA-COND-UNIT24` × `1 Nos` (Sub-BOM = Rp 3.400.000)
   - `SA-BATT-24V100` × `1 Nos` (Sub-BOM = Rp 6.600.000)
   - `SA-IOT-CTRL01` × `1 Nos` (Sub-BOM = Rp 900.000)
   - `RM-SOLAR-150W` × `1 Nos` (@ Rp 620.000 = Rp 620.000)
   - `RM-MPPT-40A` × `1 Nos` (@ Rp 950.000 = Rp 950.000)
   - `RM-INS-PU50` × `1,5 Square Meter` (@ Rp 285.000 = Rp 427.500)
   - `RM-ALU-SHEET` × `1,5 Square Meter` (@ Rp 240.000 = Rp 360.000)
   - `RM-ELEC-HARNESS` × `0,5 Set` (@ Rp 340.000 = Rp 170.000)
   - *Biaya Material & Sub-Assembly:* Rp 13.427.500 + *Operasi `RT-FG-CBX120`*: Rp 947.500 = **Total HPP Rp 14.375.000**

5. **`BOM-FG-CBX-250M-001`** (Menghasilkan `1 Nos FG-CBX-250M` — SuryaBox 250L Marine):
   - `SA-COND-UNIT24` × `1 Nos` (Sub-BOM = Rp 3.400.000)
   - `SA-BATT-24V100` × `1 Nos` (Sub-BOM = Rp 6.600.000)
   - `SA-IOT-CTRL01` × `1 Nos` (Sub-BOM = Rp 900.000)
   - `RM-SOLAR-150W` × `2 Nos` (@ Rp 620.000 = Rp 1.240.000)
   - `RM-MPPT-40A` × `1 Nos` (@ Rp 950.000 = Rp 950.000)
   - `RM-INS-PU50` × `6 Square Meter` (@ Rp 285.000 = Rp 1.710.000)
   - `RM-ALU-SHEET` × `4,5 Square Meter` (@ Rp 240.000 = Rp 1.080.000)
   - `RM-ELEC-HARNESS` × `1 Set` (@ Rp 340.000 = Rp 340.000)
   - *Biaya Material & Sub-Assembly:* **Rp 16.220.000** + *Operasi `RT-FG-CBX250`*: **Rp 1.125.000** = **Total HPP Rp 17.345.000** (Margin Kotor vs Rp 27.500.000 = **36,9%**).

6. **`BOM-FG-CRM-10M3-001`** (Menghasilkan `1 Nos FG-CRM-10M3` — SuryaRoom 10m³ Off-Grid):
   - `SA-BATT-24V100` × `4 Nos` (Seri-Paralel 48V 200Ah / 10,24 kWh = Rp 26.400.000)
   - `SA-IOT-CTRL01` × `1 Nos` (Rp 900.000)
   - `RM-COMP-BLDC48` × `1 Nos` (Rp 6.800.000)
   - `RM-EVAP-COIL` × `2 Nos` (Rp 1.040.000)
   - `RM-COND-FAN` × `2 Nos` (Rp 920.000)
   - `RM-REF-R290` × `2 Kg` (Rp 370.000)
   - `RM-SOLAR-450W` × `6 Nos` (2,7 kWp array = Rp 8.700.000)
   - `RM-MPPT-60A48V` × `1 Nos` (Rp 3.850.000)
   - `RM-INS-PU100` × `32 Square Meter` (Rp 14.080.000)
   - `RM-ALU-SHEET` × `8 Square Meter` (Rp 1.920.000)
   - `RM-ELEC-HARNESS` × `4 Set` (Rp 1.360.000)
   - *Total Material & Sub-Assembly:* **Rp 66.340.000** + *Operasi `RT-FG-CRM10`*: **Rp 2.025.000** = **Total HPP Rp 68.365.000** (Margin Kotor vs Rp 105.000.000 = **34,9%**).

7. **`BOM-FG-IOT-KIT01-001`** (Menghasilkan `1 Nos FG-IOT-KIT01` — SuryaSense IoT Retrofit Kit):
   - `SA-IOT-CTRL01` × `1 Nos` (Rp 900.000)
   - `RM-SENS-TEMP2` × `1 Nos` (sensor cadangan/eksternal = Rp 165.000)
   - `RM-ELEC-HARNESS` × `0,5 Set` (Rp 170.000)
   - *Total Material & Sub-Assembly:* **Rp 1.235.000** + *Operasi QC & Packaging (`OP-IOT-FLASH` / Final Test)*: **Rp 90.000** = **Total HPP Rp 1.325.000**.

*(Catatan konsistensi: Mari pastikan pada Tabel Bagian 3C nilai HPP `FG-CBX-250M` = `17.345.000` (margin 36,9%) dan `FG-CRM-10M3` = `68.365.000` (margin 34,9%) seragam di seluruh dokumen!)*

---

## 4. Rantai Pasok (`Suppliers`) & Pelanggan (`Customers`)

### A. Daftar Pemasok Lokal & Impor (`Supplier` — 7 Mitra)

| Kode Supplier | Nama Pemasok | Tipe / Grup | Negara / Kota | Barang yang Dipasok | Termin & Mata Uang | Lead Time |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `SUP-001` | Shenzhen CoolTech Refrigeration Co., Ltd. | Impor Komponen | Tiongkok (Shenzhen) | Kompresor DC 24V & BLDC 48V | TT 30% DP / 70% BL (`USD` → `IDR`) | 28 hari |
| `SUP-002` | GloryPower Battery HK Ltd. | Impor Komponen | Hong Kong | Sel LiFePO4 3.2V 100Ah & Smart BMS 8S | TT 50% DP / 50% BL (`USD` → `IDR`) | 21 hari |
| `SUP-003` | PT Surya Energi Jatim | Distributor Lokal | Surabaya, Jatim | Panel Surya 150Wp/450Wp & MPPT Controller | Net 30 Hari (`IDR`) | 5 hari |
| `SUP-004` | CV DigiPart Elektronika Surabaya | Distributor Lokal | Surabaya, Jatim | ESP32-S3, Sensor PT100, Kabel PV & Box IP65 | Net 14 Hari (`IDR`) | 3 hari |
| `SUP-005` | PT Insulasi Nusantara Prima | Manufaktur Lokal | Gresik, Jatim | Panel Sandwich PU 50mm & Cam-Lock 100mm | Net 30 Hari (`IDR`) | 7 hari |
| `SUP-006` | PT Logam Mandiri Pasuruan | Manufaktur Lokal | Pasuruan, Jatim | Plat Aluminium Marine-Grade 5052 | Net 14 Hari (`IDR`) | 4 hari |
| `SUP-007` | CV Teknik Dingin Sentosa | Distributor Lokal | Sidoarjo, Jatim | Evaporator, Kondensor DC, Refrigeran R290 | Cash / Net 7 Hari (`IDR`) | 2 hari |

### B. Daftar Pelanggan (`Customer` — 7 Mitra B2B, Koperasi, Agribisnis & B2G)

| Kode Pelanggan | Nama Pelanggan | Customer Group | Kota / Wilayah | Produk/Jasa Utama | Termin & Limit Kredit (IDR) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `CUST-001` | Koperasi Nelayan Mina Bahari Brondong | `Koperasi Nelayan` | Lamongan, Jatim | `FG-CBX-250M`, `FG-CRM-10M3`, `SRV-AMC-IOT` | Net 30 Hari \| Rp 150.000.000 |
| `CUST-002` | KUD Sumber Laut Muncar | `Koperasi Nelayan` | Banyuwangi, Jatim | `FG-CBX-120S`, `FG-CBX-250M`, `SRV-CAL-FIELD` | Net 30 Hari \| Rp 100.000.000 |
| `CUST-003` | PT Agro Horti Batu Lestari | `Agribisnis & Hortikultura` | Kota Batu, Jatim | `FG-CRM-10M3`, `SRV-INST-CRM`, `SRV-AMC-IOT` | 30% DP, Net 30 \| Rp 200.000.000 |
| `CUST-004` | CV Segar Tani Dieng | `Agribisnis & Hortikultura` | Wonosobo, Jateng | `FG-CBX-120S`, `FG-IOT-KIT01` | Net 14 Hari \| Rp 75.000.000 |
| `CUST-005` | Dinas Kelautan dan Perikanan Prov. Jawa Timur | `Instansi Pemerintah (B2G)` | Surabaya, Jatim | `FG-CRM-10M3`, `FG-CBX-250M`, `SRV-INST-CRM` | Termin B2G (SP2D Net 45) \| Rp 500.000.000 |
| `CUST-006` | PT Rantai Dingin Nusantara Logistik | `Logistik Rantai Dingin` | Makassar, Sulsel | `FG-IOT-KIT01`, `FG-CBX-120S`, `SRV-AMC-IOT` | Net 30 Hari \| Rp 180.000.000 |
| `CUST-007` | Koperasi Susu Sapi Perah Pujon Makmur | `Agribisnis & Hortikultura` | Kab. Malang, Jatim | `FG-CBX-120S`, `SRV-CAL-FIELD` | Net 14 Hari \| Rp 60.000.000 |

---

## 5. Alur Operasional End-to-End & Contoh Transaksi 8 Divisi

### A. Siklus Operasional Harian & Bulanan Lintas 8 Divisi

1. **Pengadaan & Kontrol Kualitas Masuk (Divisi 4 → Divisi 5 → Divisi 1)**
   - Saat stok `RM-BATT-LFP24100` menyentuh batas reorder (`80 Nos`), sistem menerbitkan `Material Request`.
   - `SB-EMP-006` (Purchasing) membuat `Request for Quotation` → `Purchase Order (PO)`. Untuk PO bernilai ≥ Rp 25.000.000, berlaku alur persetujuan berjenjang ke `SB-EMP-001` (Direktur Utama).
   - Barang tiba di gudang `Komponen Impor & Karantina QC - SBRN` melalui `Purchase Receipt`. Untuk sel LiFePO4, `SB-EMP-002` (QA/QC Lead) wajib mengisi dan mensubmit **`Battery Cell QC Batch`** (mengukur voltase & internal resistance per sel). Hanya batch berstatus `Pass` yang ditransfer ke `Bahan Baku Utama - SBRN`.
   - Untuk pembelian impor (`SUP-001`, `SUP-002`), Purchasing & Finance mencatat biaya bea masuk dan ongkos kirim melalui `Landed Cost Voucher` agar HPP komponen mencerminkan biaya riil dalam IDR.

2. **Perencanaan Produksi & Perakitan Multi-Level (Divisi 6 → Divisi 5 → Divisi 1)**
   - Berdasarkan `Sales Order` terkonfirmasi atau target stok pengaman, `SB-EMP-009` (Production Manager) menjalankan `Production Plan` untuk menghasilkan `Work Order` Sub-Assembly (`SA-BATT-24V100`, `SA-COND-UNIT24`, `SA-IOT-CTRL01`) dan `Work Order` Produk Jadi (`FG-CBX-120S`, `FG-CRM-10M3`).
   - Staf Gudang (`SB-EMP-007`, `SB-EMP-008`) memindahkan material via `Stock Entry (Material Transfer for Manufacture)` ke `Work In Progress (WIP) - SBRN`.
   - Teknisi (`SB-EMP-010`, `SB-EMP-011`, `SB-EMP-012`) mencatat waktu kerja pada `Job Card`.
   - Sebelum `Work Order` Produk Jadi berstatus selesai (`Manufacture`), sistem memaksa gerbang kualitas (**Work Order QC Gate**): `SB-EMP-002` menerbitkan `Quality Inspection` (uji pull-down suhu 24 jam & verifikasi IoT) sebelum barang masuk ke `Barang Jadi (Finished Goods) - SBRN` dengan nomor seri unik (`Serial No`).

3. **Penjualan B2B/B2G, Pengiriman & Proyek Instalasi (Divisi 7 → Divisi 5 → Divisi 8)**
   - Tim Sales (`SB-EMP-013`, `SB-EMP-014`) mengelola `Lead` dan `Opportunity` di modul CRM, lalu menerbitkan `Quotation` dan `Sales Order`.
   - Untuk pesanan `FG-CRM-10M3` yang mencakup jasa `SRV-INST-CRM`, Sales/Engineering membuat `Project` (mis. `PROJ-CRM-2026-001`) dengan templat `Task` instalasi.
   - Gudang menerbitkan `Delivery Note` (mengalokasikan `Serial No` spesifik melalui `Serial and Batch Bundle` v15) dan memindahkan unit proyek ke lokasi pelanggan.

4. **Field Commissioning, Pemeliharaan & Telemetri IoT (Divisi 8)**
   - Di lokasi pelanggan, `SB-EMP-015` (Field Engineer) melakukan instalasi panel surya dan unit pendingin, lalu melengkapi **`Field Commissioning Checklist`** (mencatat `solar_voc_v`, `pull_down_time_min`, `achieved_temp_c`, `iot_online_verified`, serta tanda tangan PIC pelanggan).
   - Secara periodik atau saat ada anomali suhu/baterai, sistem IoT mencatat **`Cold Chain Telemetry Log`** yang terhubung ke `Serial No`. Jika `alert_level = Critical`, teknisi (`SB-EMP-016`) menindaklanjuti melalui `Issue` atau `Maintenance Visit` berbasis `Maintenance Schedule`.

5. **Keuangan, Penggajian & Pajak Bulanan UMKM (Divisi 2 → Divisi 3)**
   - Setiap tanggal 25, HR (`SB-EMP-003`) memverifikasi data karyawan dan absensi/lembur untuk diteruskan ke Finance (`SB-EMP-004`, `SB-EMP-005`) guna pemrosesan `Payroll Entry` (jika HRMS aktif) atau `Journal Entry` gaji beserta BPJS & PPh 21 TER.
   - Setiap awal bulan berikutnya (maksimal tanggal 15), `SB-EMP-004` membuat dan memverifikasi **`UMKM Tax Monthly Summary`** yang menghitung otomatis omzet bruto dari `Sales Invoice`, PPh Final 0,5% PP 55/2022 (atau PPN Keluaran - PPN Masukan bila status PKP aktif), PPh 21/23, serta mencatat **NTPN** setelah pembayaran bank (`Payment Entry`).

### B. Contoh Skenario Transaksi Terpadu (Studi Kasus Bulan Berjalan)

| Tanggal | Divisi Pelaku | Dokumen ERPNext | Ringkasan Transaksi Nyata | Nilai (IDR) |
| :---: | :--- | :--- | :--- | ---: |
| `02 Mar 2026` | Divisi 4 & 1 | `Purchase Order` (`PUR-ORD-2026-001`) | Order 80 pcs `RM-BATT-LFP24100` & 10 pcs `RM-BMS-8S100A` ke `SUP-002` (Disetujui Direktur Utama `SB-EMP-001`) | 62.450.000 |
| `10 Mar 2026` | Divisi 5 & 1 | `Purchase Receipt` + `Battery Cell QC Batch` | Penerimaan 80 sel LiFePO4 di gudang karantina; uji sampel 10 sel lulus (3,29V; 0,32 mΩ) → transfer ke `Bahan Baku Utama` | 62.450.000 |
| `12 Mar 2026` | Divisi 6 | `Work Order` (`MFG-WO-2026-001..003`) | Perakitan 4 unit `SA-BATT-24V100`, 2 unit `SA-IOT-CTRL01`, dan 2 unit `SA-COND-UNIT24` | 35.000.000 |
| `15 Mar 2026` | Divisi 7 | `Sales Order` (`SAL-ORD-2026-001`) | Pesanan `CUST-001` (Koperasi Mina Bahari): 2× `FG-CBX-250M` + 1× `SRV-AMC-IOT` | 59.800.000 |
| `16 Mar 2026` | Divisi 7 & 8 | `Sales Order` (`SAL-ORD-2026-002`) + `Project` | Kontrak `CUST-003` (PT Agro Horti Batu): 1× `FG-CRM-10M3` + `SRV-INST-CRM` (DP 30% diterima) | 117.500.000 |
| `22 Mar 2026` | Divisi 6 & 1 | `Work Order` + `Quality Inspection` | Penyelesaian produksi 2× `FG-CBX-250M` (`SN-CBX250-2603-001`, `002`) lulus uji burn-in -18°C | 34.690.000 |
| `24 Mar 2026` | Divisi 5 & 8 | `Delivery Note` + `Field Commissioning Checklist` | Pengiriman ke Brondong & Batu; commissioning unit mencapai -18,4°C dalam 95 menit | - |
| `28 Mar 2026` | Divisi 8 | `Cold Chain Telemetry Log` + `Maintenance Visit` | Peringatan suhu tinggi (*Door Open Alert*) pada unit `CUST-001` ditangani teknisi via kunjungan terjadwal | - |
| `31 Mar 2026` | Divisi 3 | `Sales Invoice` + `UMKM Tax Monthly Summary` | Rekap omzet Maret, pemotongan PPh 23 jasa (2%), pencatatan PPh Final UMKM 0,5% & NTPN | 177.300.000 (Omzet) |
