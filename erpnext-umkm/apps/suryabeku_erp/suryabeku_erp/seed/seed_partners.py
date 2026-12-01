"""Idempotent seeder for Supplier Groups, 7 Suppliers, Customer Groups, Territories & 7 Customers."""

from __future__ import annotations

import frappe
from frappe.utils import flt

from suryabeku_erp.seed.seed_company_accounts import COMPANY_NAME

SUPPLIER_GROUPS = [
	"Impor Komponen",
	"Distributor Lokal",
	"Manufaktur Lokal",
]

SUPPLIERS = [
	{
		"supplier_id": "SUP-001",
		"supplier_name": "Shenzhen CoolTech Refrigeration Co., Ltd.",
		"supplier_group": "Impor Komponen",
		"supplier_type": "Company",
		"country": "China",
		"default_currency": "USD",
		"default_price_list": "Import Buying USD",
		"payment_terms_note": "TT 30% DP / 70% BL",
		"lead_time_days": 28,
	},
	{
		"supplier_id": "SUP-002",
		"supplier_name": "GloryPower Battery HK Ltd.",
		"supplier_group": "Impor Komponen",
		"supplier_type": "Company",
		"country": "Hong Kong",
		"default_currency": "USD",
		"default_price_list": "Import Buying USD",
		"payment_terms_note": "TT 50% DP / 50% BL",
		"lead_time_days": 21,
	},
	{
		"supplier_id": "SUP-003",
		"supplier_name": "PT Surya Energi Jatim",
		"supplier_group": "Distributor Lokal",
		"supplier_type": "Company",
		"country": "Indonesia",
		"default_currency": "IDR",
		"default_price_list": "Standard Buying IDR",
		"payment_terms_note": "Net 30 Hari",
		"lead_time_days": 5,
	},
	{
		"supplier_id": "SUP-004",
		"supplier_name": "CV DigiPart Elektronika Surabaya",
		"supplier_group": "Distributor Lokal",
		"supplier_type": "Company",
		"country": "Indonesia",
		"default_currency": "IDR",
		"default_price_list": "Standard Buying IDR",
		"payment_terms_note": "Net 14 Hari",
		"lead_time_days": 3,
	},
	{
		"supplier_id": "SUP-005",
		"supplier_name": "PT Insulasi Nusantara Prima",
		"supplier_group": "Manufaktur Lokal",
		"supplier_type": "Company",
		"country": "Indonesia",
		"default_currency": "IDR",
		"default_price_list": "Standard Buying IDR",
		"payment_terms_note": "Net 30 Hari",
		"lead_time_days": 7,
	},
	{
		"supplier_id": "SUP-006",
		"supplier_name": "PT Logam Mandiri Pasuruan",
		"supplier_group": "Manufaktur Lokal",
		"supplier_type": "Company",
		"country": "Indonesia",
		"default_currency": "IDR",
		"default_price_list": "Standard Buying IDR",
		"payment_terms_note": "Net 14 Hari",
		"lead_time_days": 4,
	},
	{
		"supplier_id": "SUP-007",
		"supplier_name": "CV Teknik Dingin Sentosa",
		"supplier_group": "Distributor Lokal",
		"supplier_type": "Company",
		"country": "Indonesia",
		"default_currency": "IDR",
		"default_price_list": "Standard Buying IDR",
		"payment_terms_note": "Cash / Net 7 Hari",
		"lead_time_days": 2,
	},
]

CUSTOMER_GROUPS = [
	"Koperasi Nelayan",
	"Agribisnis & Hortikultura",
	"Instansi Pemerintah (B2G)",
	"Logistik Rantai Dingin",
]

TERRITORIES = [
	"Jawa Timur",
	"Jawa Tengah",
	"Sulawesi Selatan",
]

CUSTOMERS = [
	{
		"customer_id": "CUST-001",
		"customer_name": "Koperasi Nelayan Mina Bahari Brondong",
		"customer_group": "Koperasi Nelayan",
		"customer_type": "Company",
		"territory": "Jawa Timur",
		"default_price_list": "Standard Selling B2B IDR",
		"credit_limit": 150000000,
	},
	{
		"customer_id": "CUST-002",
		"customer_name": "KUD Sumber Laut Muncar",
		"customer_group": "Koperasi Nelayan",
		"customer_type": "Company",
		"territory": "Jawa Timur",
		"default_price_list": "Standard Selling B2B IDR",
		"credit_limit": 100000000,
	},
	{
		"customer_id": "CUST-003",
		"customer_name": "PT Agro Horti Batu Lestari",
		"customer_group": "Agribisnis & Hortikultura",
		"customer_type": "Company",
		"territory": "Jawa Timur",
		"default_price_list": "Standard Selling B2B IDR",
		"credit_limit": 200000000,
	},
	{
		"customer_id": "CUST-004",
		"customer_name": "CV Segar Tani Dieng",
		"customer_group": "Agribisnis & Hortikultura",
		"customer_type": "Company",
		"territory": "Jawa Tengah",
		"default_price_list": "Standard Selling B2B IDR",
		"credit_limit": 75000000,
	},
	{
		"customer_id": "CUST-005",
		"customer_name": "Dinas Kelautan dan Perikanan Prov. Jawa Timur",
		"customer_group": "Instansi Pemerintah (B2G)",
		"customer_type": "Company",
		"territory": "Jawa Timur",
		"default_price_list": "B2G e-Katalog IDR",
		"credit_limit": 500000000,
	},
	{
		"customer_id": "CUST-006",
		"customer_name": "PT Rantai Dingin Nusantara Logistik",
		"customer_group": "Logistik Rantai Dingin",
		"customer_type": "Company",
		"territory": "Sulawesi Selatan",
		"default_price_list": "Standard Selling B2B IDR",
		"credit_limit": 180000000,
	},
	{
		"customer_id": "CUST-007",
		"customer_name": "Koperasi Susu Sapi Perah Pujon Makmur",
		"customer_group": "Agribisnis & Hortikultura",
		"customer_type": "Company",
		"territory": "Jawa Timur",
		"default_price_list": "Standard Selling B2B IDR",
		"credit_limit": 60000000,
	},
]


def _ensure_countries() -> None:
	for name, code in (("China", "cn"), ("Hong Kong", "hk"), ("Indonesia", "id")):
		if not frappe.db.exists("Country", name):
			frappe.get_doc({"doctype": "Country", "country_name": name, "code": code}).insert(
				ignore_permissions=True
			)


def _ensure_supplier_groups() -> None:
	parent = (
		frappe.db.get_value("Supplier Group", {"is_group": 1}, "name")
		or "All Supplier Groups"
	)
	if not frappe.db.exists("Supplier Group", "All Supplier Groups"):
		frappe.get_doc(
			{"doctype": "Supplier Group", "supplier_group_name": "All Supplier Groups", "is_group": 1}
		).insert(ignore_permissions=True)
		parent = "All Supplier Groups"

	for sg in SUPPLIER_GROUPS:
		if not frappe.db.exists("Supplier Group", sg):
			frappe.get_doc(
				{
					"doctype": "Supplier Group",
					"supplier_group_name": sg,
					"parent_supplier_group": parent,
					"is_group": 0,
				}
			).insert(ignore_permissions=True)


def _ensure_suppliers() -> list[str]:
	_ensure_countries()
	_ensure_supplier_groups()
	created = []

	for s in SUPPLIERS:
		sup_id = s["supplier_id"]
		existing = frappe.db.exists("Supplier", sup_id) or frappe.db.get_value(
			"Supplier", {"supplier_name": s["supplier_name"]}, "name"
		)
		if existing:
			if existing != sup_id and not frappe.db.exists("Supplier", sup_id):
				frappe.rename_doc("Supplier", existing, sup_id, merge=False, force=True)
			created.append(sup_id)
			continue

		doc = frappe.get_doc(
			{
				"doctype": "Supplier",
				"supplier_name": s["supplier_name"],
				"supplier_group": s["supplier_group"],
				"supplier_type": s["supplier_type"],
				"country": s["country"],
				"default_currency": s["default_currency"],
				"default_price_list": s["default_price_list"],
			}
		)
		doc.insert(ignore_permissions=True)
		if doc.name != sup_id:
			frappe.rename_doc("Supplier", doc.name, sup_id, merge=False, force=True)
		created.append(sup_id)

	return created


def _ensure_customer_groups() -> None:
	parent = (
		frappe.db.get_value("Customer Group", {"is_group": 1}, "name")
		or "All Customer Groups"
	)
	if not frappe.db.exists("Customer Group", "All Customer Groups"):
		frappe.get_doc(
			{"doctype": "Customer Group", "customer_group_name": "All Customer Groups", "is_group": 1}
		).insert(ignore_permissions=True)
		parent = "All Customer Groups"

	for cg in CUSTOMER_GROUPS:
		if not frappe.db.exists("Customer Group", cg):
			frappe.get_doc(
				{
					"doctype": "Customer Group",
					"customer_group_name": cg,
					"parent_customer_group": parent,
					"is_group": 0,
				}
			).insert(ignore_permissions=True)


def _ensure_territories() -> None:
	root = (
		frappe.db.get_value("Territory", {"is_group": 1}, "name")
		or "All Territories"
	)
	if not frappe.db.exists("Territory", "All Territories"):
		frappe.get_doc(
			{"doctype": "Territory", "territory_name": "All Territories", "is_group": 1}
		).insert(ignore_permissions=True)
		root = "All Territories"

	if not frappe.db.exists("Territory", "Indonesia"):
		frappe.get_doc(
			{
				"doctype": "Territory",
				"territory_name": "Indonesia",
				"parent_territory": root,
				"is_group": 1,
			}
		).insert(ignore_permissions=True)

	for terr in TERRITORIES:
		if not frappe.db.exists("Territory", terr):
			frappe.get_doc(
				{
					"doctype": "Territory",
					"territory_name": terr,
					"parent_territory": "Indonesia",
					"is_group": 0,
				}
			).insert(ignore_permissions=True)


def _ensure_customers() -> list[str]:
	_ensure_customer_groups()
	_ensure_territories()
	created = []

	for c in CUSTOMERS:
		cust_id = c["customer_id"]
		existing = frappe.db.exists("Customer", cust_id) or frappe.db.get_value(
			"Customer", {"customer_name": c["customer_name"]}, "name"
		)
		if existing:
			if existing != cust_id and not frappe.db.exists("Customer", cust_id):
				frappe.rename_doc("Customer", existing, cust_id, merge=False, force=True)
			created.append(cust_id)
			continue

		doc = frappe.get_doc(
			{
				"doctype": "Customer",
				"customer_name": c["customer_name"],
				"customer_group": c["customer_group"],
				"customer_type": c["customer_type"],
				"territory": c["territory"],
				"default_currency": "IDR",
				"default_price_list": c["default_price_list"],
				"credit_limits": [
					{
						"company": COMPANY_NAME,
						"credit_limit": flt(c["credit_limit"]),
					}
				],
			}
		)
		doc.insert(ignore_permissions=True)
		if doc.name != cust_id:
			frappe.rename_doc("Customer", doc.name, cust_id, merge=False, force=True)
		created.append(cust_id)

	return created


def seed_partners(force: bool = False) -> dict:
	"""Seed Supplier Groups, 7 Suppliers, Customer Groups, Territories & 7 Customers."""
	suppliers = _ensure_suppliers()
	customers = _ensure_customers()
	return {
		"suppliers_count": len(suppliers),
		"customers_count": len(customers),
		"suppliers": suppliers,
		"customers": customers,
	}
