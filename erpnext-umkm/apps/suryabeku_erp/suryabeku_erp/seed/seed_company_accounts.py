"""Idempotent seeder for Company, Fiscal Year 2026, Indonesian COA, Cost Centers, Warehouses, Price Lists & Tax Templates."""

from __future__ import annotations

import frappe
from frappe.utils import flt

COMPANY_NAME = "PT SuryaBeku Rekayasa Nusantara"
COMPANY_ABBR = "SBRN"
FISCAL_YEAR = "2026"
DEFAULT_CURRENCY = "IDR"

ROOT_COST_CENTER = f"{COMPANY_NAME} - {COMPANY_ABBR}"
ROOT_WAREHOUSE = f"All Warehouses - {COMPANY_ABBR}"

# 8 Division Cost Centers matching company-profile.md & erpnext-blueprint.md
COST_CENTERS = [
	"CC-01 Direksi & QA/QC",
	"CC-02 HR & GA",
	"CC-03 Finance & Tax",
	"CC-04 Purchasing",
	"CC-05 Warehouse & Logistics",
	"CC-06 Manufacturing",
	"CC-07 Sales & CRM",
	"CC-08 Field & IoT Support",
]

# 6 Operational Warehouses
WAREHOUSE_TYPES = [
	"Raw Material",
	"Transit",
	"WIP",
	"Finished Goods",
	"Field Service",
	"Scrap",
]

WAREHOUSES = [
	{"warehouse_name": "Bahan Baku Utama", "warehouse_type": "Raw Material"},
	{"warehouse_name": "Komponen Impor & Karantina QC", "warehouse_type": "Transit"},
	{"warehouse_name": "Work In Progress (WIP)", "warehouse_type": "WIP"},
	{"warehouse_name": "Barang Jadi (Finished Goods)", "warehouse_type": "Finished Goods"},
	{"warehouse_name": "Gudang Layanan Lapangan & Sparepart", "warehouse_type": "Field Service"},
	{"warehouse_name": "Karantina Reject / Scrap", "warehouse_type": "Scrap"},
]

# Indonesian Chart of Accounts (IDR) — Blueprint Section 7A
CHART_OF_ACCOUNTS = [
	# 1000 - Assets
	{"number": "1110", "name": "Kas Kecil Workshop PIER", "root_type": "Asset", "account_type": "Cash"},
	{"number": "1120", "name": "Bank BCA Operasional (IDR)", "root_type": "Asset", "account_type": "Bank"},
	{"number": "1121", "name": "Bank Mandiri B2G & Giro (IDR)", "root_type": "Asset", "account_type": "Bank"},
	{"number": "1130", "name": "Piutang Usaha (Accounts Receivable)", "root_type": "Asset", "account_type": "Receivable"},
	{"number": "1140", "name": "Persediaan Bahan Baku & Komponen", "root_type": "Asset", "account_type": "Stock"},
	{"number": "1141", "name": "Persediaan Barang Dalam Proses (WIP)", "root_type": "Asset", "account_type": "Stock"},
	{"number": "1142", "name": "Persediaan Barang Jadi", "root_type": "Asset", "account_type": "Stock"},
	{"number": "1150", "name": "PPN Masukan (Input VAT)", "root_type": "Asset", "account_type": "Tax"},
	{"number": "1151", "name": "Uang Muka Pembelian Impor", "root_type": "Asset", "account_type": "Current Asset"},
	{"number": "1510", "name": "Mesin & Peralatan Workshop", "root_type": "Asset", "account_type": "Fixed Asset"},
	{"number": "1519", "name": "Akumulasi Penyusutan Mesin", "root_type": "Asset", "account_type": "Accumulated Depreciation"},
	# 2000 - Liabilities
	{"number": "2110", "name": "Hutang Usaha (Accounts Payable)", "root_type": "Liability", "account_type": "Payable"},
	{"number": "2115", "name": "Hutang Penerimaan Barang Belum Ditagih (SRNB)", "root_type": "Liability", "account_type": "Stock Received But Not Billed"},
	{"number": "2120", "name": "Uang Muka Penjualan Pelanggan", "root_type": "Liability", "account_type": "Current Liability"},
	{"number": "2130", "name": "Hutang Gaji & Tunjangan", "root_type": "Liability", "account_type": "Payable"},
	{"number": "2131", "name": "Hutang BPJS Kesehatan & Ketenagakerjaan", "root_type": "Liability", "account_type": "Current Liability"},
	{"number": "2140", "name": "Hutang PPh 21 TER Karyawan", "root_type": "Liability", "account_type": "Tax"},
	{"number": "2141", "name": "Hutang PPh Final UMKM 0.5% (PP 55/2022)", "root_type": "Liability", "account_type": "Tax"},
	{"number": "2142", "name": "Hutang PPh 23 Jasa & PPh 22 B2G", "root_type": "Liability", "account_type": "Tax"},
	{"number": "2143", "name": "PPN Keluaran (Output VAT 11%)", "root_type": "Liability", "account_type": "Tax"},
	# 3000 - Equity
	{"number": "3100", "name": "Modal Disetor Pendiri", "root_type": "Equity", "account_type": "Equity"},
	{"number": "3200", "name": "Laba Ditahan (Retained Earnings)", "root_type": "Equity", "account_type": "Equity"},
	# 4000 - Income
	{"number": "4110", "name": "Pendapatan Penjualan Unit SuryaBox & SuryaRoom", "root_type": "Income", "account_type": "Income Account"},
	{"number": "4120", "name": "Pendapatan Penjualan IoT Retrofit Kit", "root_type": "Income", "account_type": "Income Account"},
	{"number": "4130", "name": "Pendapatan Jasa Instalasi & Commissioning", "root_type": "Income", "account_type": "Income Account"},
	{"number": "4140", "name": "Pendapatan Kontrak Pemeliharaan & Cloud IoT", "root_type": "Income", "account_type": "Income Account"},
	# 5000/6000 - COGS & Expenses
	{"number": "5110", "name": "Harga Pokok Penjualan (COGS) Manufaktur", "root_type": "Expense", "account_type": "Cost of Goods Sold"},
	{"number": "5120", "name": "Penyesuaian Stok & Scrap QC", "root_type": "Expense", "account_type": "Stock Adjustment"},
	{"number": "5130", "name": "Biaya Bea Masuk & Freight Impor", "root_type": "Expense", "account_type": "Expenses Included In Valuation"},
	{"number": "5210", "name": "Biaya Tenaga Kerja Langsung & Operasi Pabrik", "root_type": "Expense", "account_type": "Expense Account"},
	{"number": "6110", "name": "Beban Gaji & Tunjangan Staf Kantor", "root_type": "Expense", "account_type": "Expense Account"},
	{"number": "6120", "name": "Beban Iuran BPJS Perusahaan", "root_type": "Expense", "account_type": "Expense Account"},
	{"number": "6210", "name": "Beban Instalasi Lapangan, Transport & Akomodasi", "root_type": "Expense", "account_type": "Expense Account"},
	{"number": "6220", "name": "Beban R&D IoT, Cloud M2M & Sertifikasi TKDN", "root_type": "Expense", "account_type": "Expense Account"},
	{"number": "6310", "name": "Beban Pajak PPh Final UMKM 0.5%", "root_type": "Expense", "account_type": "Expense Account"},
]

PRICE_LISTS = [
	{"price_list_name": "Standard Buying IDR", "currency": "IDR", "buying": 1, "selling": 0},
	{"price_list_name": "Import Buying USD", "currency": "USD", "buying": 1, "selling": 0},
	{"price_list_name": "Standard Selling B2B IDR", "currency": "IDR", "buying": 0, "selling": 1},
	{"price_list_name": "B2G e-Katalog IDR", "currency": "IDR", "buying": 0, "selling": 1},
]


def account_docname(number: str, name: str) -> str:
	return f"{number} - {name} - {COMPANY_ABBR}"


def cost_center_docname(cc_label: str) -> str:
	return f"{cc_label} - {COMPANY_ABBR}"


def warehouse_docname(wh_name: str) -> str:
	return f"{wh_name} - {COMPANY_ABBR}"


def _ensure_country_indonesia() -> None:
	if not frappe.db.exists("Country", "Indonesia"):
		frappe.get_doc({"doctype": "Country", "country_name": "Indonesia", "code": "id"}).insert(
			ignore_permissions=True
		)


def _ensure_currency(currency_name: str, symbol: str, fraction: str = "Sen") -> None:
	if not frappe.db.exists("Currency", currency_name):
		frappe.get_doc(
			{
				"doctype": "Currency",
				"currency_name": currency_name,
				"enabled": 1,
				"symbol": symbol,
				"fraction": fraction,
				"fraction_units": 100,
			}
		).insert(ignore_permissions=True)
	else:
		frappe.db.set_value("Currency", currency_name, "enabled", 1)


def _ensure_company(force: bool = False) -> str:
	_ensure_country_indonesia()
	_ensure_currency("IDR", "Rp", "Sen")
	_ensure_currency("USD", "$", "Cent")

	if not frappe.db.exists("Company", COMPANY_NAME):
		doc = frappe.get_doc(
			{
				"doctype": "Company",
				"company_name": COMPANY_NAME,
				"abbr": COMPANY_ABBR,
				"default_currency": DEFAULT_CURRENCY,
				"country": "Indonesia",
				"domain": "Manufacturing",
				"tax_id": "0918472651423000",
				"phone_no": "+62 343-842-1908",
				"email": "halo@suryabeku.co.id",
				"website": "https://suryabeku.co.id",
				"enable_perpetual_inventory": 1,
			}
		)
		_set_company_custom_fields(doc)
		doc.insert(ignore_permissions=True)
	elif force:
		doc = frappe.get_doc("Company", COMPANY_NAME)
		doc.tax_id = "0918472651423000"
		doc.enable_perpetual_inventory = 1
		_set_company_custom_fields(doc)
		doc.save(ignore_permissions=True)
	else:
		# Ensure custom fields are populated even if company existed before custom fields
		doc = frappe.get_doc("Company", COMPANY_NAME)
		if _set_company_custom_fields(doc):
			doc.save(ignore_permissions=True)

	# Set global defaults safely
	frappe.db.set_default("company", COMPANY_NAME)
	frappe.db.set_default("currency", DEFAULT_CURRENCY)
	return COMPANY_NAME


def _set_company_custom_fields(doc) -> bool:
	changed = False
	meta = frappe.get_meta("Company")
	custom_vals = {
		"custom_nib_number": "0220104829175",
		"custom_kbli_primary": "28193",
		"custom_tax_regime": "PP 55/2022 Final 0.5%",
		"custom_umkm_revenue_cap": 4800000000,
	}
	for fieldname, value in custom_vals.items():
		if meta.has_field(fieldname) and doc.get(fieldname) != value:
			doc.set(fieldname, value)
			changed = True
	return changed


def _ensure_fiscal_year() -> str:
	if not frappe.db.exists("Fiscal Year", FISCAL_YEAR):
		fy = frappe.get_doc(
			{
				"doctype": "Fiscal Year",
				"year": FISCAL_YEAR,
				"year_start_date": "2026-01-01",
				"year_end_date": "2026-12-31",
				"companies": [{"company": COMPANY_NAME}],
			}
		)
		fy.insert(ignore_permissions=True)
	else:
		fy = frappe.get_doc("Fiscal Year", FISCAL_YEAR)
		existing_companies = {row.company for row in (fy.companies or [])}
		if COMPANY_NAME not in existing_companies:
			fy.append("companies", {"company": COMPANY_NAME})
			fy.save(ignore_permissions=True)

	frappe.db.set_default("fiscal_year", FISCAL_YEAR)
	return FISCAL_YEAR


def _find_root_account(root_type: str) -> str:
	root = frappe.db.get_value(
		"Account",
		{
			"company": COMPANY_NAME,
			"root_type": root_type,
			"is_group": 1,
			"parent_account": ["in", ["", None]],
		},
		"name",
	)
	if root:
		return root

	# Fallback: any group account of that root_type
	root = frappe.db.get_value(
		"Account",
		{"company": COMPANY_NAME, "root_type": root_type, "is_group": 1},
		"name",
	)
	if root:
		return root

	# Create root group account if company had none
	root_names = {
		"Asset": "1000 - Aset",
		"Liability": "2000 - Kewajiban",
		"Equity": "3000 - Ekuitas",
		"Income": "4000 - Pendapatan",
		"Expense": "5000 - Beban",
	}
	doc = frappe.get_doc(
		{
			"doctype": "Account",
			"account_name": root_names[root_type],
			"company": COMPANY_NAME,
			"root_type": root_type,
			"is_group": 1,
		}
	)
	doc.flags.ignore_mandatory = True
	doc.insert(ignore_permissions=True)
	return doc.name


def _ensure_chart_of_accounts() -> dict[str, str]:
	created = {}
	root_cache: dict[str, str] = {}

	for acct in CHART_OF_ACCOUNTS:
		expected_name = account_docname(acct["number"], acct["name"])
		if frappe.db.exists("Account", expected_name):
			created[acct["number"]] = expected_name
			continue

		by_num = frappe.db.get_value(
			"Account",
			{"company": COMPANY_NAME, "account_number": acct["number"]},
			"name",
		)
		if by_num:
			created[acct["number"]] = by_num
			continue

		root_type = acct["root_type"]
		if root_type not in root_cache:
			root_cache[root_type] = _find_root_account(root_type)

		doc = frappe.get_doc(
			{
				"doctype": "Account",
				"account_number": acct["number"],
				"account_name": acct["name"],
				"company": COMPANY_NAME,
				"parent_account": root_cache[root_type],
				"root_type": root_type,
				"account_type": acct["account_type"],
				"account_currency": DEFAULT_CURRENCY,
				"is_group": 0,
			}
		)
		doc.insert(ignore_permissions=True)
		created[acct["number"]] = doc.name

	return created


def _ensure_cost_centers() -> list[str]:
	if not frappe.db.exists("Cost Center", ROOT_COST_CENTER):
		frappe.get_doc(
			{
				"doctype": "Cost Center",
				"cost_center_name": COMPANY_NAME,
				"company": COMPANY_NAME,
				"is_group": 1,
			}
		).insert(ignore_permissions=True)

	names = []
	for cc_label in COST_CENTERS:
		expected = cost_center_docname(cc_label)
		if not frappe.db.exists("Cost Center", expected):
			frappe.get_doc(
				{
					"doctype": "Cost Center",
					"cost_center_name": cc_label,
					"parent_cost_center": ROOT_COST_CENTER,
					"company": COMPANY_NAME,
					"is_group": 0,
				}
			).insert(ignore_permissions=True)
		names.append(expected)
	return names


def _ensure_warehouses() -> list[str]:
	for wh_type in WAREHOUSE_TYPES:
		if not frappe.db.exists("Warehouse Type", wh_type):
			frappe.get_doc({"doctype": "Warehouse Type", "name": wh_type}).insert(
				ignore_permissions=True
			)

	if not frappe.db.exists("Warehouse", ROOT_WAREHOUSE):
		frappe.get_doc(
			{
				"doctype": "Warehouse",
				"warehouse_name": "All Warehouses",
				"company": COMPANY_NAME,
				"is_group": 1,
			}
		).insert(ignore_permissions=True)

	names = []
	for wh in WAREHOUSES:
		expected = warehouse_docname(wh["warehouse_name"])
		if not frappe.db.exists("Warehouse", expected):
			frappe.get_doc(
				{
					"doctype": "Warehouse",
					"warehouse_name": wh["warehouse_name"],
					"parent_warehouse": ROOT_WAREHOUSE,
					"warehouse_type": wh["warehouse_type"],
					"company": COMPANY_NAME,
					"is_group": 0,
				}
			).insert(ignore_permissions=True)
		names.append(expected)
	return names


def _update_company_default_accounts(accounts: dict[str, str]) -> None:
	updates = {
		"default_cash_account": accounts.get("1110"),
		"default_bank_account": accounts.get("1120"),
		"default_receivable_account": accounts.get("1130"),
		"default_inventory_account": accounts.get("1140"),
		"default_payable_account": accounts.get("2110"),
		"stock_received_but_not_billed": accounts.get("2115"),
		"default_income_account": accounts.get("4110"),
		"cost_of_goods_sold_account": accounts.get("5110"),
		"default_expense_account": accounts.get("5110"),
		"stock_adjustment_account": accounts.get("5120"),
		"expenses_included_in_valuation": accounts.get("5130"),
		"cost_center": cost_center_docname("CC-06 Manufacturing"),
		"default_work_in_progress_warehouse": warehouse_docname("Work In Progress (WIP)"),
		"default_finished_goods_warehouse": warehouse_docname("Barang Jadi (Finished Goods)"),
	}
	valid_updates = {k: v for k, v in updates.items() if v}
	if valid_updates:
		frappe.db.set_value("Company", COMPANY_NAME, valid_updates)


def _ensure_modes_of_payment(accounts: dict[str, str]) -> None:
	modes = [
		{"mode_of_payment": "Cash", "type": "Cash", "account": accounts.get("1110")},
		{"mode_of_payment": "Transfer Bank BCA", "type": "Bank", "account": accounts.get("1120")},
		{"mode_of_payment": "Transfer Bank Mandiri B2G", "type": "Bank", "account": accounts.get("1121")},
	]
	for m in modes:
		if not frappe.db.exists("Mode of Payment", m["mode_of_payment"]):
			doc = frappe.get_doc(
				{
					"doctype": "Mode of Payment",
					"mode_of_payment": m["mode_of_payment"],
					"type": m["type"],
					"enabled": 1,
					"accounts": [
						{"company": COMPANY_NAME, "default_account": m["account"]}
					]
					if m["account"]
					else [],
				}
			)
			doc.insert(ignore_permissions=True)
		elif m["account"]:
			doc = frappe.get_doc("Mode of Payment", m["mode_of_payment"])
			if not any(row.company == COMPANY_NAME for row in (doc.accounts or [])):
				doc.append("accounts", {"company": COMPANY_NAME, "default_account": m["account"]})
				doc.save(ignore_permissions=True)


def _ensure_price_lists() -> None:
	for pl in PRICE_LISTS:
		if not frappe.db.exists("Price List", pl["price_list_name"]):
			frappe.get_doc(
				{
					"doctype": "Price List",
					"price_list_name": pl["price_list_name"],
					"currency": pl["currency"],
					"buying": pl["buying"],
					"selling": pl["selling"],
					"enabled": 1,
				}
			).insert(ignore_permissions=True)


def _ensure_currency_exchange() -> None:
	if not frappe.db.exists(
		"Currency Exchange",
		{"from_currency": "USD", "to_currency": "IDR", "date": "2026-01-01"},
	):
		frappe.get_doc(
			{
				"doctype": "Currency Exchange",
				"date": "2026-01-01",
				"from_currency": "USD",
				"to_currency": "IDR",
				"exchange_rate": 16000.0,
				"for_buying": 1,
				"for_selling": 1,
			}
		).insert(ignore_permissions=True)


def _ensure_tax_templates(accounts: dict[str, str]) -> None:
	ppn_out_acct = accounts.get("2143") or account_docname("2143", "PPN Keluaran (Output VAT 11%)")
	ppn_in_acct = accounts.get("1150") or account_docname("1150", "PPN Masukan (Input VAT)")
	pph_23_22_acct = accounts.get("2142") or account_docname("2142", "Hutang PPh 23 Jasa & PPh 22 B2G")

	sales_templates = [
		{
			"title": "UMKM Non-PKP (0% PPN - PP 55/2022)",
			"is_default": 1,
			"taxes": [
				{
					"charge_type": "On Net Total",
					"account_head": ppn_out_acct,
					"description": "PP 55/2022 UMKM Non-PKP (PPN 0%)",
					"rate": 0.0,
				}
			],
		},
		{
			"title": "PKP PPN 11% Keluaran",
			"is_default": 0,
			"taxes": [
				{
					"charge_type": "On Net Total",
					"account_head": ppn_out_acct,
					"description": "PPN Keluaran 11%",
					"rate": 11.0,
				}
			],
		},
		{
			"title": "PKP PPN 12% PMK 131/2024 (Efektif 11% dari Nilai Lain 11/12)",
			"is_default": 0,
			"taxes": [
				{
					"charge_type": "On Net Total",
					"account_head": ppn_out_acct,
					"description": "PPN 12% DPP Nilai Lain 11/12 (PMK 131/2024 - Tarif Efektif 11%)",
					"rate": 11.0,
				}
			],
		},
	]

	for tpl in sales_templates:
		name = f"{tpl['title']} - {COMPANY_ABBR}"
		if not frappe.db.exists("Sales Taxes and Charges Template", name):
			frappe.get_doc(
				{
					"doctype": "Sales Taxes and Charges Template",
					"title": tpl["title"],
					"company": COMPANY_NAME,
					"is_default": tpl["is_default"],
					"taxes": tpl["taxes"],
				}
			).insert(ignore_permissions=True)

	purchase_name = f"PPN Masukan 11% (Pembelian PKP) - {COMPANY_ABBR}"
	if not frappe.db.exists("Purchase Taxes and Charges Template", purchase_name):
		frappe.get_doc(
			{
				"doctype": "Purchase Taxes and Charges Template",
				"title": "PPN Masukan 11% (Pembelian PKP)",
				"company": COMPANY_NAME,
				"is_default": 0,
				"taxes": [
					{
						"charge_type": "On Net Total",
						"account_head": ppn_in_acct,
						"description": "PPN Masukan 11%",
						"rate": 11.0,
					}
				],
			}
		).insert(ignore_permissions=True)

	withholding_categories = [
		{
			"category_name": "PPh 23 Jasa Teknik (2%)",
			"tax_withholding_rate": 2.0,
			"single_threshold": 0.0,
		},
		{
			"category_name": "PPh 22 B2G (1.5%)",
			"tax_withholding_rate": 1.5,
			"single_threshold": 2000000.0,
		},
	]
	for cat in withholding_categories:
		if not frappe.db.exists("Tax Withholding Category", cat["category_name"]):
			frappe.get_doc(
				{
					"doctype": "Tax Withholding Category",
					"category_name": cat["category_name"],
					"round_off_tax_amount": 1,
					"rates": [
						{
							"from_date": "2026-01-01",
							"to_date": "2026-12-31",
							"tax_withholding_rate": cat["tax_withholding_rate"],
							"single_threshold": cat["single_threshold"],
							"cumulative_threshold": 0.0,
						}
					],
					"accounts": [
						{
							"company": COMPANY_NAME,
							"account": pph_23_22_acct,
						}
					],
				}
			).insert(ignore_permissions=True)


def seed_company_accounts(force: bool = False) -> dict:
	"""Create/verify Company, Fiscal Year, COA, Cost Centers, Warehouses, Price Lists, and Tax Templates."""
	_ensure_company(force=force)
	_ensure_fiscal_year()
	accounts = _ensure_chart_of_accounts()
	cost_centers = _ensure_cost_centers()
	warehouses = _ensure_warehouses()
	_update_company_default_accounts(accounts)
	_ensure_modes_of_payment(accounts)
	_ensure_price_lists()
	_ensure_currency_exchange()
	_ensure_tax_templates(accounts)
	return {
		"company": COMPANY_NAME,
		"fiscal_year": FISCAL_YEAR,
		"accounts_count": len(accounts),
		"cost_centers_count": len(cost_centers),
		"warehouses_count": len(warehouses),
	}
