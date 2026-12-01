import frappe
from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

MODULE_NAME = "SuryaBeku ERP"


def get_custom_fields():
	"""Return all SuryaBeku ERP custom fields keyed by DocType."""
	return {
		"Company": [
			{
				"fieldname": "custom_nib_number",
				"label": "Nomor NIB (OSS-RBA)",
				"fieldtype": "Data",
				"insert_after": "tax_id",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_kbli_primary",
				"label": "Kode KBLI Utama",
				"fieldtype": "Data",
				"insert_after": "custom_nib_number",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_tax_regime",
				"label": "Rezim Pajak UMKM/PKP",
				"fieldtype": "Select",
				"options": "PP 55/2022 Final 0.5%\nPKP PPN 11%\nPKP PMK 131/2024",
				"default": "PP 55/2022 Final 0.5%",
				"insert_after": "custom_kbli_primary",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_umkm_revenue_cap",
				"label": "Batas Omzet UMKM (IDR)",
				"fieldtype": "Currency",
				"options": "default_currency",
				"default": "4800000000",
				"insert_after": "custom_tax_regime",
				"module": MODULE_NAME,
			},
		],
		"Item": [
			{
				"fieldname": "custom_tkdn_percentage",
				"label": "Sertifikasi TKDN (%)",
				"fieldtype": "Percent",
				"insert_after": "item_group",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_refrigerant_type",
				"label": "Jenis Refrigeran",
				"fieldtype": "Select",
				"options": "\nR290 (Propane)\nR600a (Isobutane)\nNon-Refrigerant",
				"insert_after": "custom_tkdn_percentage",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_target_temp_range",
				"label": "Rentang Suhu Operasi",
				"fieldtype": "Data",
				"insert_after": "custom_refrigerant_type",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_requires_cell_qc",
				"label": "Wajib QC Batch Sel Baterai",
				"fieldtype": "Check",
				"default": "0",
				"insert_after": "has_batch_no",
				"module": MODULE_NAME,
			},
		],
		"Sales Order": [
			{
				"fieldname": "custom_sales_channel",
				"label": "Kanal Penjualan",
				"fieldtype": "Select",
				"options": (
					"B2B Koperasi Nelayan\n"
					"B2B Agribisnis\n"
					"B2G e-Katalog / Tender\n"
					"Logistik Rantai Dingin"
				),
				"insert_after": "order_type",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_contract_ref",
				"label": "Nomor Kontrak / PO B2G",
				"fieldtype": "Data",
				"insert_after": "po_no",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_requires_commissioning",
				"label": "Wajib Field Commissioning",
				"fieldtype": "Check",
				"default": "0",
				"insert_after": "custom_contract_ref",
				"module": MODULE_NAME,
			},
		],
		"Work Order": [
			{
				"fieldname": "custom_qc_gate_status",
				"label": "Status QC Gate Produksi",
				"fieldtype": "Select",
				"options": "Pending QC\nBurn-In Testing\nQC Passed\nQC Failed",
				"default": "Pending QC",
				"insert_after": "status",
				"allow_on_submit": 1,
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_thermal_test_temp_c",
				"label": "Suhu Uji Burn-In Tercapai (°C)",
				"fieldtype": "Float",
				"precision": "2",
				"insert_after": "custom_qc_gate_status",
				"allow_on_submit": 1,
				"module": MODULE_NAME,
			},
		],
		"Serial No": [
			{
				"fieldname": "custom_iot_device_id",
				"label": "IoT Device / IMEI",
				"fieldtype": "Data",
				"insert_after": "item_code",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_commissioning_status",
				"label": "Status Commissioning",
				"fieldtype": "Select",
				"options": "Factory Ready\nIn Transit\nCommissioned\nMaintenance Required",
				"default": "Factory Ready",
				"insert_after": "status",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_commissioning_date",
				"label": "Tanggal Commissioning",
				"fieldtype": "Date",
				"insert_after": "custom_commissioning_status",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_last_chamber_temp_c",
				"label": "Suhu Terakhir IoT (°C)",
				"fieldtype": "Float",
				"precision": "2",
				"read_only": 1,
				"insert_after": "custom_commissioning_date",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_last_telemetry_at",
				"label": "Sinkronisasi IoT Terakhir",
				"fieldtype": "Datetime",
				"read_only": 1,
				"insert_after": "custom_last_chamber_temp_c",
				"module": MODULE_NAME,
			},
		],
		"Maintenance Visit": [
			{
				"fieldname": "custom_related_telemetry_log",
				"label": "Log Telemetri Pemicu",
				"fieldtype": "Link",
				"options": "Cold Chain Telemetry Log",
				"insert_after": "maintenance_type",
				"module": MODULE_NAME,
			},
			{
				"fieldname": "custom_field_engineer",
				"label": "Teknisi Lapangan",
				"fieldtype": "Link",
				"options": "Employee",
				"insert_after": "custom_related_telemetry_log",
				"module": MODULE_NAME,
			},
		],
	}


def setup_custom_fields():
	"""Idempotently create or update all SuryaBeku ERP custom fields."""
	custom_fields = get_custom_fields()
	create_custom_fields(custom_fields, update=True)
	frappe.clear_cache()
