"""Idempotent seeder for Item Groups, UOMs, 17 Raw Materials, 3 Sub-Assemblies, 4 FGs, 3 Services, Workstations, Operations, Routings & 7 Multi-Level BOMs."""

from __future__ import annotations

import frappe
from frappe.utils import flt

from suryabeku_erp.seed.seed_company_accounts import (
	COMPANY_NAME,
	ROOT_WAREHOUSE,
	account_docname,
	warehouse_docname,
)

ITEM_GROUPS = [
	"Komponen Refrigerasi",
	"Komponen Energi Surya",
	"Komponen Baterai & BMS",
	"Komponen IoT & Elektronik",
	"Material Struktur & Insulasi",
	"Material Habis Pakai",
	"Sub-Assembly",
	"Produk Jadi",
	"Layanan Rekayasa",
	"Layanan Purna Jual",
]

UOMS = [
	{"uom_name": "Nos", "must_be_whole_number": 1},
	{"uom_name": "Square Meter", "must_be_whole_number": 0},
	{"uom_name": "Kg", "must_be_whole_number": 0},
	{"uom_name": "Set", "must_be_whole_number": 0},
]

RAW_MATERIALS = [
	{
		"item_code": "RM-COMP-DC24",
		"item_name": "Kompresor DC Brushless 24V R600a/R290",
		"item_group": "Komponen Refrigerasi",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 15,
		"reorder_qty": 25,
		"valuation_rate": 2150000,
	},
	{
		"item_code": "RM-COMP-BLDC48",
		"item_name": "Kompresor Inverter BLDC 48V 1.5HP R290",
		"item_group": "Komponen Refrigerasi",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 5,
		"reorder_qty": 8,
		"valuation_rate": 6800000,
	},
	{
		"item_code": "RM-SOLAR-450W",
		"item_name": "Panel Surya Monocrystalline 450Wp Half-Cell",
		"item_group": "Komponen Energi Surya",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 10,
		"reorder_qty": 20,
		"valuation_rate": 1450000,
	},
	{
		"item_code": "RM-SOLAR-150W",
		"item_name": "Panel Surya Monocrystalline 150Wp Portable",
		"item_group": "Komponen Energi Surya",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 16,
		"reorder_qty": 30,
		"valuation_rate": 620000,
	},
	{
		"item_code": "RM-BATT-LFP24100",
		"item_name": "Sel Baterai LiFePO4 Prismatic 3.2V 100Ah Grade-A",
		"item_group": "Komponen Baterai & BMS",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"requires_cell_qc": 1,
		"reorder_level": 80,
		"reorder_qty": 160,
		"valuation_rate": 720000,
	},
	{
		"item_code": "RM-BMS-8S100A",
		"item_name": "Smart BMS 8S 24V 100A UART/RS485",
		"item_group": "Komponen Baterai & BMS",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 12,
		"reorder_qty": 20,
		"valuation_rate": 485000,
	},
	{
		"item_code": "RM-MPPT-40A",
		"item_name": "Solar Charge Controller MPPT 40A 12V/24V",
		"item_group": "Komponen Energi Surya",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 10,
		"reorder_qty": 20,
		"valuation_rate": 950000,
	},
	{
		"item_code": "RM-MPPT-60A48V",
		"item_name": "Hybrid Solar MPPT Inverter Controller 48V 60A",
		"item_group": "Komponen Energi Surya",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 4,
		"reorder_qty": 6,
		"valuation_rate": 3850000,
	},
	{
		"item_code": "RM-MCU-ESP32S3",
		"item_name": "Modul Mikrokontroler ESP32-S3 + LoRa/4G Cat-1",
		"item_group": "Komponen IoT & Elektronik",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 20,
		"reorder_qty": 40,
		"valuation_rate": 310000,
	},
	{
		"item_code": "RM-SENS-TEMP2",
		"item_name": "Sensor Suhu & Kelembaban Industri PT100/SHT35",
		"item_group": "Komponen IoT & Elektronik",
		"stock_uom": "Nos",
		"has_batch_no": 1,
		"reorder_level": 30,
		"reorder_qty": 60,
		"valuation_rate": 165000,
	},
	{
		"item_code": "RM-INS-PU50",
		"item_name": "Panel Insulasi Polyurethane (PU) Sandwich 50mm",
		"item_group": "Material Struktur & Insulasi",
		"stock_uom": "Square Meter",
		"has_batch_no": 1,
		"reorder_level": 40,
		"reorder_qty": 80,
		"valuation_rate": 285000,
	},
	{
		"item_code": "RM-INS-PU100",
		"item_name": "Panel Insulasi Polyurethane (PU) Cam-Lock 100mm",
		"item_group": "Material Struktur & Insulasi",
		"stock_uom": "Square Meter",
		"has_batch_no": 1,
		"reorder_level": 60,
		"reorder_qty": 120,
		"valuation_rate": 440000,
	},
	{
		"item_code": "RM-ALU-SHEET",
		"item_name": "Plat Aluminium Marine-Grade 5052 1.5mm",
		"item_group": "Material Struktur & Insulasi",
		"stock_uom": "Square Meter",
		"has_batch_no": 0,
		"reorder_level": 30,
		"reorder_qty": 60,
		"valuation_rate": 240000,
	},
	{
		"item_code": "RM-EVAP-COIL",
		"item_name": "Evaporator Copper Coil & Roll-Bond Plate",
		"item_group": "Komponen Refrigerasi",
		"stock_uom": "Nos",
		"has_batch_no": 0,
		"reorder_level": 15,
		"reorder_qty": 25,
		"valuation_rate": 520000,
	},
	{
		"item_code": "RM-COND-FAN",
		"item_name": "Kondensor Finned Tube + Kipas Axial DC 24V",
		"item_group": "Komponen Refrigerasi",
		"stock_uom": "Nos",
		"has_batch_no": 0,
		"reorder_level": 15,
		"reorder_qty": 25,
		"valuation_rate": 460000,
	},
	{
		"item_code": "RM-REF-R290",
		"item_name": "Refrigeran Hidrokarbon R290/R600a Food-Grade",
		"item_group": "Material Habis Pakai",
		"stock_uom": "Kg",
		"has_batch_no": 1,
		"reorder_level": 20,
		"reorder_qty": 40,
		"valuation_rate": 185000,
	},
	{
		"item_code": "RM-ELEC-HARNESS",
		"item_name": "Kabel Surya PV 6mm2, Konektor MC4, MCB DC & Box IP65",
		"item_group": "Komponen IoT & Elektronik",
		"stock_uom": "Set",
		"has_batch_no": 0,
		"reorder_level": 20,
		"reorder_qty": 40,
		"valuation_rate": 340000,
	},
]

SUB_ASSEMBLIES = [
	{
		"item_code": "SA-BATT-24V100",
		"item_name": "Modul Baterai LiFePO4 24V 100Ah (2,56 kWh)",
		"item_group": "Sub-Assembly",
		"stock_uom": "Nos",
		"has_serial_no": 1,
		"serial_no_series": "SN-BATT-.YYMM.-.###",
		"has_batch_no": 1,
		"valuation_rate": 6600000,
	},
	{
		"item_code": "SA-IOT-CTRL01",
		"item_name": "SuryaBeku IoT Cold-Chain Telemetry Controller v2",
		"item_group": "Sub-Assembly",
		"stock_uom": "Nos",
		"has_serial_no": 1,
		"serial_no_series": "SN-IOT-.YYMM.-.###",
		"has_batch_no": 0,
		"valuation_rate": 900000,
	},
	{
		"item_code": "SA-COND-UNIT24",
		"item_name": "Unit Kondensasi DC 24V Terpadu",
		"item_group": "Sub-Assembly",
		"stock_uom": "Nos",
		"has_serial_no": 1,
		"serial_no_series": "SN-COND-.YYMM.-.###",
		"has_batch_no": 0,
		"valuation_rate": 3400000,
	},
]

FINISHED_GOODS = [
	{
		"item_code": "FG-CBX-120S",
		"item_name": "SuryaBox 120L Solar Portable Cold Box",
		"item_group": "Produk Jadi",
		"stock_uom": "Nos",
		"has_serial_no": 1,
		"serial_no_series": "SN-CBX120-.YYMM.-.###",
		"warranty_period": 730,
		"tkdn": 42.8,
		"refrigerant": "R600a (Isobutane)",
		"temp_range": "-20°C to +8°C",
		"valuation_rate": 14375000,
		"selling_rate": 21500000,
		"income_acct_num": "4110",
	},
	{
		"item_code": "FG-CBX-250M",
		"item_name": "SuryaBox 250L Marine Fisher Cold Chest",
		"item_group": "Produk Jadi",
		"stock_uom": "Nos",
		"has_serial_no": 1,
		"serial_no_series": "SN-CBX250-.YYMM.-.###",
		"warranty_period": 730,
		"tkdn": 41.2,
		"refrigerant": "R290 (Propane)",
		"temp_range": "-20°C to +4°C",
		"valuation_rate": 17345000,
		"selling_rate": 27500000,
		"income_acct_num": "4110",
	},
	{
		"item_code": "FG-CRM-10M3",
		"item_name": "SuryaRoom 10m3 Off-Grid Modular Cold Room",
		"item_group": "Produk Jadi",
		"stock_uom": "Nos",
		"has_serial_no": 1,
		"serial_no_series": "SN-CRM10-.YYMM.-.###",
		"warranty_period": 1095,
		"tkdn": 38.5,
		"refrigerant": "R290 (Propane)",
		"temp_range": "-22°C to +10°C",
		"valuation_rate": 68365000,
		"selling_rate": 105000000,
		"income_acct_num": "4110",
	},
	{
		"item_code": "FG-IOT-KIT01",
		"item_name": "SuryaSense Cold-Chain IoT Retrofit Kit",
		"item_group": "Produk Jadi",
		"stock_uom": "Nos",
		"has_serial_no": 1,
		"serial_no_series": "SN-KIT01-.YYMM.-.###",
		"warranty_period": 365,
		"tkdn": 52.0,
		"refrigerant": "Non-Refrigerant",
		"temp_range": "-40°C to +85°C",
		"valuation_rate": 1325000,
		"selling_rate": 2950000,
		"income_acct_num": "4120",
	},
]

SERVICES = [
	{
		"item_code": "SRV-INST-CRM",
		"item_name": "Jasa Instalasi & Commissioning Off-Grid Cold Room",
		"item_group": "Layanan Rekayasa",
		"stock_uom": "Nos",
		"selling_rate": 12500000,
		"income_acct_num": "4130",
	},
	{
		"item_code": "SRV-AMC-IOT",
		"item_name": "Kontrak Pemeliharaan Tahunan & Cloud IoT Telemetry",
		"item_group": "Layanan Purna Jual",
		"stock_uom": "Nos",
		"selling_rate": 4800000,
		"income_acct_num": "4140",
	},
	{
		"item_code": "SRV-CAL-FIELD",
		"item_name": "Jasa Kalibrasi Sensor & Servis Lapangan On-Site",
		"item_group": "Layanan Purna Jual",
		"stock_uom": "Nos",
		"selling_rate": 1850000,
		"income_acct_num": "4140",
	},
]

WORKSTATIONS = [
	{
		"workstation_name": "WS-FAB-METAL",
		"description": "Meja Fabrikasi Metal & Insulasi PU — Workshop PIER Blok A",
		"hour_rate_labour": 120000,
		"production_capacity": 4,
	},
	{
		"workstation_name": "WS-BMS-ELEC",
		"description": "Stasiun Perakitan Baterai LiFePO4 & BMS — Workshop PIER Blok B",
		"hour_rate_labour": 110000,
		"production_capacity": 6,
	},
	{
		"workstation_name": "WS-REFRIG-VAC",
		"description": "Stasiun Pemipaan Tembaga, Vakum & Pengisian R290 — Workshop PIER Blok B",
		"hour_rate_labour": 115000,
		"production_capacity": 4,
	},
	{
		"workstation_name": "WS-IOT-CALIB",
		"description": "Lab Kalibrasi IoT, Firmware & Telemetri — Lab Sidoarjo / PIER",
		"hour_rate_labour": 90000,
		"production_capacity": 10,
	},
	{
		"workstation_name": "WS-QC-THERMAL",
		"description": "Ruang Uji Beban Termal & Solar Burn-In 24 Jam — Workshop PIER Blok C",
		"hour_rate_labour": 100000,
		"production_capacity": 4,
	},
]

OPERATIONS = [
	{"name": "OP-CELL-SORT", "workstation": "WS-BMS-ELEC", "description": "Sorting & Matching Sel LiFePO4 3.2V"},
	{"name": "OP-BMS-WELD", "workstation": "WS-BMS-ELEC", "description": "Busbar Welding, Pemasangan Smart BMS & Test Beban"},
	{"name": "OP-IOT-FLASH", "workstation": "WS-IOT-CALIB", "description": "Flashing Firmware ESP32-S3, Uji LoRa/4G & Kalibrasi Sensor"},
	{"name": "OP-REFRIG-BRAZE", "workstation": "WS-REFRIG-VAC", "description": "Brazing Pipa Tembaga, Uji Tekan Nitrogen, Vakum & Charging R290"},
	{"name": "OP-FAB-BOX120", "workstation": "WS-FAB-METAL", "description": "Pemotongan Aluminium & Panel PU 50mm (120L)"},
	{"name": "OP-ASM-FINAL", "workstation": "WS-REFRIG-VAC", "description": "Integrasi Unit Kondensasi, Baterai 24V, MPPT & IoT"},
	{"name": "OP-QC-BURN24", "workstation": "WS-QC-THERMAL", "description": "Uji Pull-Down Suhu -20C & Verifikasi Telemetri"},
	{"name": "OP-FAB-BOX250", "workstation": "WS-FAB-METAL", "description": "Pemotongan Aluminium & Panel PU 50mm (250L Marine)"},
	{"name": "OP-FAB-CRM10", "workstation": "WS-FAB-METAL", "description": "Fabrikasi Rangka & Pre-Fit Panel Cam-Lock 100mm (10m3)"},
	{"name": "OP-ASM-CRM10", "workstation": "WS-REFRIG-VAC", "description": "Integrasi Kompresor BLDC 48V, Hybrid MPPT & Bank Baterai"},
]

# Exact time_in_mins so hourly_rate * (mins / 60) matches company-profile.md operation costs
ROUTINGS = {
	"RT-SA-BATT": [
		{"operation": "OP-CELL-SORT", "workstation": "WS-BMS-ELEC", "time_in_mins": 45.0},
		{"operation": "OP-BMS-WELD", "workstation": "WS-BMS-ELEC", "time_in_mins": 55.909091},
	],
	"RT-SA-IOT": [
		{"operation": "OP-IOT-FLASH", "workstation": "WS-IOT-CALIB", "time_in_mins": 60.0},
	],
	"RT-SA-COND": [
		{"operation": "OP-REFRIG-BRAZE", "workstation": "WS-REFRIG-VAC", "time_in_mins": 92.608696},
	],
	"RT-FG-CBX120": [
		{"operation": "OP-FAB-BOX120", "workstation": "WS-FAB-METAL", "time_in_mins": 180.0},
		{"operation": "OP-ASM-FINAL", "workstation": "WS-REFRIG-VAC", "time_in_mins": 150.0},
		{"operation": "OP-QC-BURN24", "workstation": "WS-QC-THERMAL", "time_in_mins": 180.0},
	],
	"RT-FG-CBX250": [
		{"operation": "OP-FAB-BOX250", "workstation": "WS-FAB-METAL", "time_in_mins": 240.0},
		{"operation": "OP-ASM-FINAL", "workstation": "WS-REFRIG-VAC", "time_in_mins": 180.0},
		{"operation": "OP-QC-BURN24", "workstation": "WS-QC-THERMAL", "time_in_mins": 180.0},
	],
	"RT-FG-CRM10": [
		{"operation": "OP-FAB-CRM10", "workstation": "WS-FAB-METAL", "time_in_mins": 360.0},
		{"operation": "OP-ASM-CRM10", "workstation": "WS-REFRIG-VAC", "time_in_mins": 420.0},
		{"operation": "OP-QC-BURN24", "workstation": "WS-QC-THERMAL", "time_in_mins": 300.0},
	],
}

# 7 Multi-Level BOM definitions matching company-profile.md Section 3F
BOMS_SPEC = [
	# Level 1: Sub-Assemblies
	{
		"item": "SA-BATT-24V100",
		"routing": "RT-SA-BATT",
		"items": [
			{"item_code": "RM-BATT-LFP24100", "qty": 8.0, "rate": 720000},
			{"item_code": "RM-BMS-8S100A", "qty": 1.0, "rate": 485000},
			{"item_code": "RM-ELEC-HARNESS", "qty": 0.5, "rate": 340000},
		],
		"expected_material_cost": 6415000,
		"expected_operating_cost": 185000,
		"expected_total_cost": 6600000,
	},
	{
		"item": "SA-IOT-CTRL01",
		"routing": "RT-SA-IOT",
		"items": [
			{"item_code": "RM-MCU-ESP32S3", "qty": 1.0, "rate": 310000},
			{"item_code": "RM-SENS-TEMP2", "qty": 2.0, "rate": 165000},
			{"item_code": "RM-ELEC-HARNESS", "qty": 0.5, "rate": 340000},
		],
		"expected_material_cost": 810000,
		"expected_operating_cost": 90000,
		"expected_total_cost": 900000,
	},
	{
		"item": "SA-COND-UNIT24",
		"routing": "RT-SA-COND",
		"items": [
			{"item_code": "RM-COMP-DC24", "qty": 1.0, "rate": 2150000},
			{"item_code": "RM-EVAP-COIL", "qty": 1.0, "rate": 520000},
			{"item_code": "RM-COND-FAN", "qty": 1.0, "rate": 460000},
			{"item_code": "RM-REF-R290", "qty": 0.5, "rate": 185000},
		],
		"expected_material_cost": 3222500,
		"expected_operating_cost": 177500,
		"expected_total_cost": 3400000,
	},
	# Level 2: Finished Goods
	{
		"item": "FG-CBX-120S",
		"routing": "RT-FG-CBX120",
		"items": [
			{"item_code": "SA-COND-UNIT24", "qty": 1.0, "rate": 3400000, "sub_bom_item": "SA-COND-UNIT24"},
			{"item_code": "SA-BATT-24V100", "qty": 1.0, "rate": 6600000, "sub_bom_item": "SA-BATT-24V100"},
			{"item_code": "SA-IOT-CTRL01", "qty": 1.0, "rate": 900000, "sub_bom_item": "SA-IOT-CTRL01"},
			{"item_code": "RM-SOLAR-150W", "qty": 1.0, "rate": 620000},
			{"item_code": "RM-MPPT-40A", "qty": 1.0, "rate": 950000},
			{"item_code": "RM-INS-PU50", "qty": 1.5, "rate": 285000},
			{"item_code": "RM-ALU-SHEET", "qty": 1.5, "rate": 240000},
			{"item_code": "RM-ELEC-HARNESS", "qty": 0.5, "rate": 340000},
		],
		"expected_material_cost": 13427500,
		"expected_operating_cost": 947500,
		"expected_total_cost": 14375000,
	},
	{
		"item": "FG-CBX-250M",
		"routing": "RT-FG-CBX250",
		"items": [
			{"item_code": "SA-COND-UNIT24", "qty": 1.0, "rate": 3400000, "sub_bom_item": "SA-COND-UNIT24"},
			{"item_code": "SA-BATT-24V100", "qty": 1.0, "rate": 6600000, "sub_bom_item": "SA-BATT-24V100"},
			{"item_code": "SA-IOT-CTRL01", "qty": 1.0, "rate": 900000, "sub_bom_item": "SA-IOT-CTRL01"},
			{"item_code": "RM-SOLAR-150W", "qty": 2.0, "rate": 620000},
			{"item_code": "RM-MPPT-40A", "qty": 1.0, "rate": 950000},
			{"item_code": "RM-INS-PU50", "qty": 6.0, "rate": 285000},
			{"item_code": "RM-ALU-SHEET", "qty": 4.5, "rate": 240000},
			{"item_code": "RM-ELEC-HARNESS", "qty": 1.0, "rate": 340000},
		],
		"expected_material_cost": 16220000,
		"expected_operating_cost": 1125000,
		"expected_total_cost": 17345000,
	},
	{
		"item": "FG-CRM-10M3",
		"routing": "RT-FG-CRM10",
		"items": [
			{"item_code": "SA-BATT-24V100", "qty": 4.0, "rate": 6600000, "sub_bom_item": "SA-BATT-24V100"},
			{"item_code": "SA-IOT-CTRL01", "qty": 1.0, "rate": 900000, "sub_bom_item": "SA-IOT-CTRL01"},
			{"item_code": "RM-COMP-BLDC48", "qty": 1.0, "rate": 6800000},
			{"item_code": "RM-EVAP-COIL", "qty": 2.0, "rate": 520000},
			{"item_code": "RM-COND-FAN", "qty": 2.0, "rate": 460000},
			{"item_code": "RM-REF-R290", "qty": 2.0, "rate": 185000},
			{"item_code": "RM-SOLAR-450W", "qty": 6.0, "rate": 1450000},
			{"item_code": "RM-MPPT-60A48V", "qty": 1.0, "rate": 3850000},
			{"item_code": "RM-INS-PU100", "qty": 32.0, "rate": 440000},
			{"item_code": "RM-ALU-SHEET", "qty": 8.0, "rate": 240000},
			{"item_code": "RM-ELEC-HARNESS", "qty": 4.0, "rate": 340000},
		],
		"expected_material_cost": 66340000,
		"expected_operating_cost": 2025000,
		"expected_total_cost": 68365000,
	},
	{
		"item": "FG-IOT-KIT01",
		"routing": None,
		"operations": [
			{"operation": "OP-IOT-FLASH", "workstation": "WS-IOT-CALIB", "time_in_mins": 60.0},
		],
		"items": [
			{"item_code": "SA-IOT-CTRL01", "qty": 1.0, "rate": 900000, "sub_bom_item": "SA-IOT-CTRL01"},
			{"item_code": "RM-SENS-TEMP2", "qty": 1.0, "rate": 165000},
			{"item_code": "RM-ELEC-HARNESS", "qty": 0.5, "rate": 340000},
		],
		"expected_material_cost": 1235000,
		"expected_operating_cost": 90000,
		"expected_total_cost": 1325000,
	},
]


def _ensure_item_groups() -> None:
	parent_group = frappe.db.get_value("Item Group", {"is_group": 1}, "name") or "All Item Groups"
	if not frappe.db.exists("Item Group", "All Item Groups"):
		frappe.get_doc(
			{"doctype": "Item Group", "item_group_name": "All Item Groups", "is_group": 1}
		).insert(ignore_permissions=True)
		parent_group = "All Item Groups"

	for ig in ITEM_GROUPS:
		if not frappe.db.exists("Item Group", ig):
			frappe.get_doc(
				{
					"doctype": "Item Group",
					"item_group_name": ig,
					"parent_item_group": parent_group,
					"is_group": 0,
				}
			).insert(ignore_permissions=True)


def _ensure_uoms() -> None:
	for u in UOMS:
		if not frappe.db.exists("UOM", u["uom_name"]):
			frappe.get_doc(
				{
					"doctype": "UOM",
					"uom_name": u["uom_name"],
					"must_be_whole_number": u["must_be_whole_number"],
				}
			).insert(ignore_permissions=True)
		else:
			frappe.db.set_value("UOM", u["uom_name"], "must_be_whole_number", u["must_be_whole_number"])


def _upsert_item_price(item_code: str, price_list: str, rate: float, uom: str) -> None:
	existing = frappe.db.get_value(
		"Item Price",
		{"item_code": item_code, "price_list": price_list},
		"name",
	)
	if not existing:
		frappe.get_doc(
			{
				"doctype": "Item Price",
				"item_code": item_code,
				"price_list": price_list,
				"price_list_rate": flt(rate),
				"uom": uom,
				"currency": "IDR",
			}
		).insert(ignore_permissions=True)


def _ensure_items() -> dict[str, int]:
	wh_raw = warehouse_docname("Bahan Baku Utama")
	wh_wip = warehouse_docname("Work In Progress (WIP)")
	wh_fg = warehouse_docname("Barang Jadi (Finished Goods)")
	item_meta = frappe.get_meta("Item")

	counts = {"rm": 0, "sa": 0, "fg": 0, "srv": 0}

	for rm in RAW_MATERIALS:
		code = rm["item_code"]
		if not frappe.db.exists("Item", code):
			doc_dict = {
				"doctype": "Item",
				"item_code": code,
				"item_name": rm["item_name"],
				"item_group": rm["item_group"],
				"stock_uom": rm["stock_uom"],
				"is_stock_item": 1,
				"valuation_method": "Moving Average",
				"valuation_rate": flt(rm["valuation_rate"]),
				"standard_rate": flt(rm["valuation_rate"]),
				"has_batch_no": rm["has_batch_no"],
				"create_new_batch": rm["has_batch_no"],
				"batch_number_series": f"B-{code.replace('-', '')[:8]}-.YYYY.-.####" if rm["has_batch_no"] else None,
				"include_item_in_manufacturing": 1,
				"item_defaults": [
					{
						"company": COMPANY_NAME,
						"default_warehouse": wh_raw,
					}
				],
				"reorder_levels": [
					{
						"warehouse_group": ROOT_WAREHOUSE,
						"warehouse": wh_raw,
						"warehouse_reorder_level": flt(rm["reorder_level"]),
						"warehouse_reorder_qty": flt(rm["reorder_qty"]),
						"material_request_type": "Purchase",
					}
				],
			}
			if item_meta.has_field("custom_requires_cell_qc") and rm.get("requires_cell_qc"):
				doc_dict["custom_requires_cell_qc"] = 1
			if item_meta.has_field("custom_refrigerant_type"):
				doc_dict["custom_refrigerant_type"] = (
					"R290 (Propane)" if "R290" in code else "Non-Refrigerant"
				)
			frappe.get_doc(doc_dict).insert(ignore_permissions=True)
		_upsert_item_price(code, "Standard Buying IDR", rm["valuation_rate"], rm["stock_uom"])
		counts["rm"] += 1

	for sa in SUB_ASSEMBLIES:
		code = sa["item_code"]
		if not frappe.db.exists("Item", code):
			frappe.get_doc(
				{
					"doctype": "Item",
					"item_code": code,
					"item_name": sa["item_name"],
					"item_group": sa["item_group"],
					"stock_uom": sa["stock_uom"],
					"is_stock_item": 1,
					"valuation_method": "Moving Average",
					"valuation_rate": flt(sa["valuation_rate"]),
					"has_serial_no": sa["has_serial_no"],
					"serial_no_series": sa["serial_no_series"],
					"has_batch_no": sa["has_batch_no"],
					"create_new_batch": sa["has_batch_no"],
					"batch_number_series": f"B-{code.replace('-', '')[:8]}-.YYYY.-.####" if sa["has_batch_no"] else None,
					"include_item_in_manufacturing": 1,
					"item_defaults": [
						{
							"company": COMPANY_NAME,
							"default_warehouse": wh_wip,
						}
					],
				}
			).insert(ignore_permissions=True)
		counts["sa"] += 1

	for fg in FINISHED_GOODS:
		code = fg["item_code"]
		if not frappe.db.exists("Item", code):
			doc_dict = {
				"doctype": "Item",
				"item_code": code,
				"item_name": fg["item_name"],
				"item_group": fg["item_group"],
				"stock_uom": fg["stock_uom"],
				"is_stock_item": 1,
				"valuation_method": "Moving Average",
				"valuation_rate": flt(fg["valuation_rate"]),
				"standard_rate": flt(fg["selling_rate"]),
				"has_serial_no": fg["has_serial_no"],
				"serial_no_series": fg["serial_no_series"],
				"warranty_period": fg["warranty_period"],
				"include_item_in_manufacturing": 1,
				"item_defaults": [
					{
						"company": COMPANY_NAME,
						"default_warehouse": wh_fg,
						"income_account": account_docname(
							fg["income_acct_num"],
							"Pendapatan Penjualan Unit SuryaBox & SuryaRoom"
							if fg["income_acct_num"] == "4110"
							else "Pendapatan Penjualan IoT Retrofit Kit",
						),
						"expense_account": account_docname("5110", "Harga Pokok Penjualan (COGS) Manufaktur"),
					}
				],
			}
			if item_meta.has_field("custom_tkdn_percentage"):
				doc_dict["custom_tkdn_percentage"] = fg["tkdn"]
			if item_meta.has_field("custom_refrigerant_type"):
				doc_dict["custom_refrigerant_type"] = fg["refrigerant"]
			if item_meta.has_field("custom_target_temp_range"):
				doc_dict["custom_target_temp_range"] = fg["temp_range"]
			frappe.get_doc(doc_dict).insert(ignore_permissions=True)
		_upsert_item_price(code, "Standard Selling B2B IDR", fg["selling_rate"], fg["stock_uom"])
		_upsert_item_price(code, "B2G e-Katalog IDR", fg["selling_rate"], fg["stock_uom"])
		counts["fg"] += 1

	for srv in SERVICES:
		code = srv["item_code"]
		if not frappe.db.exists("Item", code):
			acct_title = (
				"Pendapatan Jasa Instalasi & Commissioning"
				if srv["income_acct_num"] == "4130"
				else "Pendapatan Kontrak Pemeliharaan & Cloud IoT"
			)
			frappe.get_doc(
				{
					"doctype": "Item",
					"item_code": code,
					"item_name": srv["item_name"],
					"item_group": srv["item_group"],
					"stock_uom": srv["stock_uom"],
					"is_stock_item": 0,
					"standard_rate": flt(srv["selling_rate"]),
					"include_item_in_manufacturing": 0,
					"item_defaults": [
						{
							"company": COMPANY_NAME,
							"income_account": account_docname(srv["income_acct_num"], acct_title),
						}
					],
				}
			).insert(ignore_permissions=True)
		_upsert_item_price(code, "Standard Selling B2B IDR", srv["selling_rate"], srv["stock_uom"])
		_upsert_item_price(code, "B2G e-Katalog IDR", srv["selling_rate"], srv["stock_uom"])
		counts["srv"] += 1

	return counts


def _ensure_workstations_and_operations() -> tuple[int, int, int]:
	for ws in WORKSTATIONS:
		if not frappe.db.exists("Workstation", ws["workstation_name"]):
			frappe.get_doc(
				{
					"doctype": "Workstation",
					"workstation_name": ws["workstation_name"],
					"description": ws["description"],
					"hour_rate_labour": flt(ws["hour_rate_labour"]),
					"hour_rate": flt(ws["hour_rate_labour"]),
					"production_capacity": ws["production_capacity"],
				}
			).insert(ignore_permissions=True)

	for op in OPERATIONS:
		if not frappe.db.exists("Operation", op["name"]):
			frappe.get_doc(
				{
					"doctype": "Operation",
					"name": op["name"],
					"workstation": op["workstation"],
					"description": op["description"],
				}
			).insert(ignore_permissions=True)

	for rt_name, ops in ROUTINGS.items():
		if not frappe.db.exists("Routing", rt_name):
			frappe.get_doc(
				{
					"doctype": "Routing",
					"routing_name": rt_name,
					"operations": [
						{
							"sequence_id": idx + 1,
							"operation": row["operation"],
							"workstation": row["workstation"],
							"time_in_mins": row["time_in_mins"],
							"batch_size": 1,
						}
						for idx, row in enumerate(ops)
					],
				}
			).insert(ignore_permissions=True)

	return len(WORKSTATIONS), len(OPERATIONS), len(ROUTINGS)


def _ensure_boms() -> dict[str, str]:
	bom_by_item: dict[str, str] = {}

	for spec in BOMS_SPEC:
		item_code = spec["item"]
		existing = frappe.db.get_value(
			"BOM", {"item": item_code, "is_default": 1, "docstatus": 1}, "name"
		)
		if existing:
			bom_by_item[item_code] = existing
			continue

		if spec.get("routing"):
			ops_rows = [
				{
					"operation": row["operation"],
					"workstation": row["workstation"],
					"time_in_mins": row["time_in_mins"],
					"hour_rate": next(
						ws["hour_rate_labour"]
						for ws in WORKSTATIONS
						if ws["workstation_name"] == row["workstation"]
					),
					"batch_size": 1,
				}
				for row in ROUTINGS[spec["routing"]]
			]
		else:
			ops_rows = [
				{
					"operation": row["operation"],
					"workstation": row["workstation"],
					"time_in_mins": row["time_in_mins"],
					"hour_rate": next(
						ws["hour_rate_labour"]
						for ws in WORKSTATIONS
						if ws["workstation_name"] == row["workstation"]
					),
					"batch_size": 1,
				}
				for row in spec["operations"]
			]

		bom_items = []
		for row in spec["items"]:
			item_row = {
				"item_code": row["item_code"],
				"qty": flt(row["qty"]),
				"rate": flt(row["rate"]),
			}
			if row.get("sub_bom_item") and row["sub_bom_item"] in bom_by_item:
				item_row["bom_no"] = bom_by_item[row["sub_bom_item"]]
			bom_items.append(item_row)

		bom_doc = frappe.get_doc(
			{
				"doctype": "BOM",
				"item": item_code,
				"company": COMPANY_NAME,
				"quantity": 1.0,
				"currency": "IDR",
				"is_active": 1,
				"is_default": 1,
				"with_operations": 1,
				"routing": spec.get("routing"),
				"rm_cost_as_per": "Valuation Rate",
				"items": bom_items,
				"operations": ops_rows,
			}
		)
		bom_doc.insert(ignore_permissions=True)
		bom_doc.submit()
		bom_by_item[item_code] = bom_doc.name

	return bom_by_item


def seed_items_bom(force: bool = False) -> dict:
	"""Seed Item Groups, UOMs, Items, Workstations, Operations, Routings & Multi-Level BOMs."""
	_ensure_item_groups()
	_ensure_uoms()
	item_counts = _ensure_items()
	ws_count, op_count, rt_count = _ensure_workstations_and_operations()
	boms = _ensure_boms()
	return {
		"items": item_counts,
		"workstations_count": ws_count,
		"operations_count": op_count,
		"routings_count": rt_count,
		"boms_count": len(boms),
		"boms": boms,
	}
