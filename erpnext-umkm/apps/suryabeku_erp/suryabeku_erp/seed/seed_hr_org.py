"""Idempotent seeder for 8 Departments, Designations, Holiday List 2026, 16 Employees & conditional HRMS/Payroll."""

from __future__ import annotations

import frappe
from frappe.utils import flt

from suryabeku_erp.seed.seed_company_accounts import (
	COMPANY_ABBR,
	COMPANY_NAME,
	account_docname,
	cost_center_docname,
)

HOLIDAY_LIST_NAME = f"Indonesia 2026 - {COMPANY_ABBR}"

# 8 Divisions -> ERPNext Department + Cost Center mapping
DIVISIONS = [
	{"code": "DIV-01", "department": "Direksi & QA/QC", "cost_center": "CC-01 Direksi & QA/QC"},
	{"code": "DIV-02", "department": "HR & General Affairs", "cost_center": "CC-02 HR & GA"},
	{"code": "DIV-03", "department": "Finance, Accounting & Tax", "cost_center": "CC-03 Finance & Tax"},
	{"code": "DIV-04", "department": "Purchasing & Vendor Mgmt", "cost_center": "CC-04 Purchasing"},
	{"code": "DIV-05", "department": "Warehouse & Cold-Chain Logistics", "cost_center": "CC-05 Warehouse & Logistics"},
	{"code": "DIV-06", "department": "Manufacturing & Assembly", "cost_center": "CC-06 Manufacturing"},
	{"code": "DIV-07", "department": "Sales, B2B/B2G & CRM", "cost_center": "CC-07 Sales & CRM"},
	{"code": "DIV-08", "department": "Field Installation & IoT Support", "cost_center": "CC-08 Field & IoT Support"},
]

# Complete 16 Employees matching company-profile.md Section 2B
EMPLOYEES_DATA = [
	{
		"employee_id": "SB-EMP-001",
		"first_name": "Baskoro Adi",
		"last_name": "Nugroho",
		"employee_name": "Ir. Baskoro Adi Nugroho, S.T., M.T.",
		"gender": "Male",
		"date_of_birth": "1978-05-14",
		"date_of_joining": "2022-03-01",
		"department": "Direksi & QA/QC",
		"cost_center": "CC-01 Direksi & QA/QC",
		"designation": "Direktur Utama",
		"employment_type": "Tetap",
		"ptkp": "K/2",
		"gaji_pokok": 18000000,
		"tunjangan_tetap": 4000000,
		"bruto": 22000000,
		"bpjs_perusahaan": 1756246,
		"potongan_bpjs_pph21": 2660423,
	},
	{
		"employee_id": "SB-EMP-002",
		"first_name": "Ratih Kusuma",
		"last_name": "Wardhani",
		"employee_name": "Ratih Kusuma Wardhani, S.T.",
		"gender": "Female",
		"date_of_birth": "1989-08-21",
		"date_of_joining": "2022-06-01",
		"department": "Direksi & QA/QC",
		"cost_center": "CC-01 Direksi & QA/QC",
		"designation": "QA/QC & Compliance Lead",
		"employment_type": "Tetap",
		"ptkp": "K/1",
		"gaji_pokok": 8500000,
		"tunjangan_tetap": 1500000,
		"bruto": 10000000,
		"bpjs_perusahaan": 1089000,
		"potongan_bpjs_pph21": 575000,
	},
	{
		"employee_id": "SB-EMP-003",
		"first_name": "Citra Dewi",
		"last_name": "Anggraini",
		"employee_name": "Citra Dewi Anggraini, S.Psi.",
		"gender": "Female",
		"date_of_birth": "1993-02-11",
		"date_of_joining": "2023-01-15",
		"department": "HR & General Affairs",
		"cost_center": "CC-02 HR & GA",
		"designation": "HR & GA Officer",
		"employment_type": "Tetap",
		"ptkp": "TK/0",
		"gaji_pokok": 6500000,
		"tunjangan_tetap": 1000000,
		"bruto": 7500000,
		"bpjs_perusahaan": 816750,
		"potongan_bpjs_pph21": 400000,
	},
	{
		"employee_id": "SB-EMP-004",
		"first_name": "Hendrawan",
		"last_name": "Putra",
		"employee_name": "Hendrawan Putra, S.E., BKP",
		"gender": "Male",
		"date_of_birth": "1987-11-04",
		"date_of_joining": "2022-09-01",
		"department": "Finance, Accounting & Tax",
		"cost_center": "CC-03 Finance & Tax",
		"designation": "Finance & Tax Lead",
		"employment_type": "Tetap",
		"ptkp": "K/1",
		"gaji_pokok": 9000000,
		"tunjangan_tetap": 1500000,
		"bruto": 10500000,
		"bpjs_perusahaan": 1119346,
		"potongan_bpjs_pph21": 615423,
	},
	{
		"employee_id": "SB-EMP-005",
		"first_name": "Nabila Putri",
		"last_name": "Rahmawati",
		"employee_name": "Nabila Putri Rahmawati, A.Md.Ak.",
		"gender": "Female",
		"date_of_birth": "1997-04-19",
		"date_of_joining": "2024-02-01",
		"department": "Finance, Accounting & Tax",
		"cost_center": "CC-03 Finance & Tax",
		"designation": "Accounting & AR/AP Staff",
		"employment_type": "Tetap",
		"ptkp": "TK/0",
		"gaji_pokok": 5500000,
		"tunjangan_tetap": 800000,
		"bruto": 6300000,
		"bpjs_perusahaan": 686070,
		"potongan_bpjs_pph21": 299250,
	},
	{
		"employee_id": "SB-EMP-006",
		"first_name": "Teguh",
		"last_name": "Santoso",
		"employee_name": "Teguh Santoso",
		"gender": "Male",
		"date_of_birth": "1990-07-23",
		"date_of_joining": "2023-03-01",
		"department": "Purchasing & Vendor Mgmt",
		"cost_center": "CC-04 Purchasing",
		"designation": "Purchasing & Import Specialist",
		"employment_type": "Tetap",
		"ptkp": "K/1",
		"gaji_pokok": 7500000,
		"tunjangan_tetap": 1200000,
		"bruto": 8700000,
		"bpjs_perusahaan": 947430,
		"potongan_bpjs_pph21": 478500,
	},
	{
		"employee_id": "SB-EMP-007",
		"first_name": "Bagus",
		"last_name": "Prasetyo",
		"employee_name": "Bagus Prasetyo",
		"gender": "Male",
		"date_of_birth": "1991-09-12",
		"date_of_joining": "2023-05-01",
		"department": "Warehouse & Cold-Chain Logistics",
		"cost_center": "CC-05 Warehouse & Logistics",
		"designation": "Warehouse & Inventory Supervisor",
		"employment_type": "Tetap",
		"ptkp": "K/0",
		"gaji_pokok": 6200000,
		"tunjangan_tetap": 1000000,
		"bruto": 7200000,
		"bpjs_perusahaan": 784080,
		"potongan_bpjs_pph21": 378000,
	},
	{
		"employee_id": "SB-EMP-008",
		"first_name": "Fajar",
		"last_name": "Ramadhan",
		"employee_name": "Fajar Ramadhan",
		"gender": "Male",
		"date_of_birth": "1998-01-08",
		"date_of_joining": "2024-06-01",
		"department": "Warehouse & Cold-Chain Logistics",
		"cost_center": "CC-05 Warehouse & Logistics",
		"designation": "Logistics & Material Handler",
		"employment_type": "Tetap",
		"ptkp": "TK/0",
		"gaji_pokok": 4800000,
		"tunjangan_tetap": 700000,
		"bruto": 5500000,
		"bpjs_perusahaan": 598950,
		"potongan_bpjs_pph21": 233750,
	},
	{
		"employee_id": "SB-EMP-009",
		"first_name": "Eko",
		"last_name": "Wahyudi",
		"employee_name": "Eko Wahyudi, S.T.",
		"gender": "Male",
		"date_of_birth": "1985-03-27",
		"date_of_joining": "2022-04-01",
		"department": "Manufacturing & Assembly",
		"cost_center": "CC-06 Manufacturing",
		"designation": "Production & Engineering Manager",
		"employment_type": "Tetap",
		"ptkp": "K/2",
		"gaji_pokok": 10500000,
		"tunjangan_tetap": 2000000,
		"bruto": 12500000,
		"bpjs_perusahaan": 1253146,
		"potongan_bpjs_pph21": 790423,
	},
	{
		"employee_id": "SB-EMP-010",
		"first_name": "Dimas",
		"last_name": "Setiawan",
		"employee_name": "Dimas Setiawan",
		"gender": "Male",
		"date_of_birth": "1992-06-15",
		"date_of_joining": "2023-07-01",
		"department": "Manufacturing & Assembly",
		"cost_center": "CC-06 Manufacturing",
		"designation": "Refrigeration & Piping Technician",
		"employment_type": "Tetap",
		"ptkp": "K/0",
		"gaji_pokok": 5800000,
		"tunjangan_tetap": 900000,
		"bruto": 6700000,
		"bpjs_perusahaan": 729630,
		"potongan_bpjs_pph21": 335000,
	},
	{
		"employee_id": "SB-EMP-011",
		"first_name": "Rizal",
		"last_name": "Kurniawan",
		"employee_name": "Rizal Kurniawan",
		"gender": "Male",
		"date_of_birth": "1994-10-03",
		"date_of_joining": "2023-08-01",
		"department": "Manufacturing & Assembly",
		"cost_center": "CC-06 Manufacturing",
		"designation": "Solar Electrical & BMS Assembler",
		"employment_type": "Tetap",
		"ptkp": "TK/0",
		"gaji_pokok": 5800000,
		"tunjangan_tetap": 900000,
		"bruto": 6700000,
		"bpjs_perusahaan": 729630,
		"potongan_bpjs_pph21": 335000,
	},
	{
		"employee_id": "SB-EMP-012",
		"first_name": "Wahyu",
		"last_name": "Hidayat",
		"employee_name": "Wahyu Hidayat",
		"gender": "Male",
		"date_of_birth": "1996-12-17",
		"date_of_joining": "2025-01-10",
		"department": "Manufacturing & Assembly",
		"cost_center": "CC-06 Manufacturing",
		"designation": "Sheet Metal & Insulation Fabricator",
		"employment_type": "Kontrak",
		"ptkp": "TK/0",
		"gaji_pokok": 5200000,
		"tunjangan_tetap": 800000,
		"bruto": 6000000,
		"bpjs_perusahaan": 653400,
		"potongan_bpjs_pph21": 270000,
	},
	{
		"employee_id": "SB-EMP-013",
		"first_name": "Aditya",
		"last_name": "Pratama",
		"employee_name": "Aditya Pratama, S.Kom.",
		"gender": "Male",
		"date_of_birth": "1988-09-30",
		"date_of_joining": "2022-11-01",
		"department": "Sales, B2B/B2G & CRM",
		"cost_center": "CC-07 Sales & CRM",
		"designation": "B2B & B2G Sales Manager",
		"employment_type": "Tetap",
		"ptkp": "K/1",
		"gaji_pokok": 9500000,
		"tunjangan_tetap": 2000000,
		"bruto": 11500000,
		"bpjs_perusahaan": 1188246,
		"potongan_bpjs_pph21": 745423,
	},
	{
		"employee_id": "SB-EMP-014",
		"first_name": "Maya",
		"last_name": "Puspitasari",
		"employee_name": "Maya Puspitasari",
		"gender": "Female",
		"date_of_birth": "1996-05-05",
		"date_of_joining": "2024-03-01",
		"department": "Sales, B2B/B2G & CRM",
		"cost_center": "CC-07 Sales & CRM",
		"designation": "Inside Sales & CRM Executive",
		"employment_type": "Tetap",
		"ptkp": "TK/0",
		"gaji_pokok": 5500000,
		"tunjangan_tetap": 1000000,
		"bruto": 6500000,
		"bpjs_perusahaan": 707850,
		"potongan_bpjs_pph21": 318500,
	},
	{
		"employee_id": "SB-EMP-015",
		"first_name": "Yoga",
		"last_name": "Permana",
		"employee_name": "Yoga Permana, S.T.",
		"gender": "Male",
		"date_of_birth": "1990-02-22",
		"date_of_joining": "2023-04-01",
		"department": "Field Installation & IoT Support",
		"cost_center": "CC-08 Field & IoT Support",
		"designation": "Field Commissioning & IoT Engineer",
		"employment_type": "Tetap",
		"ptkp": "K/0",
		"gaji_pokok": 7800000,
		"tunjangan_tetap": 1500000,
		"bruto": 9300000,
		"bpjs_perusahaan": 1012770,
		"potongan_bpjs_pph21": 534750,
	},
	{
		"employee_id": "SB-EMP-016",
		"first_name": "Arifin",
		"last_name": "Hidayatullah",
		"employee_name": "Arifin Hidayatullah",
		"gender": "Male",
		"date_of_birth": "1995-07-09",
		"date_of_joining": "2025-02-01",
		"department": "Field Installation & IoT Support",
		"cost_center": "CC-08 Field & IoT Support",
		"designation": "Field Maintenance Technician",
		"employment_type": "Kontrak",
		"ptkp": "TK/0",
		"gaji_pokok": 5400000,
		"tunjangan_tetap": 1000000,
		"bruto": 6400000,
		"bpjs_perusahaan": 696960,
		"potongan_bpjs_pph21": 310400,
	},
]

INDONESIA_2026_HOLIDAYS = [
	("2026-01-01", "Tahun Baru 2026 Masehi"),
	("2026-01-16", "Isra Mikraj Nabi Muhammad SAW"),
	("2026-02-17", "Tahun Baru Imlek 2577 Kongzili"),
	("2026-03-19", "Hari Suci Nyepi Tahun Baru Saka 1948"),
	("2026-03-20", "Hari Raya Idul Fitri 1447 H (Hari 1)"),
	("2026-03-21", "Hari Raya Idul Fitri 1447 H (Hari 2)"),
	("2026-04-03", "Wafat Yesus Kristus"),
	("2026-05-01", "Hari Buruh Internasional"),
	("2026-05-14", "Kenaikan Yesus Kristus"),
	("2026-05-27", "Hari Raya Idul Adha 1447 H"),
	("2026-05-31", "Hari Raya Waisak 2570 BE"),
	("2026-06-01", "Hari Lahir Pancasila"),
	("2026-06-16", "Tahun Baru Islam 1448 H"),
	("2026-08-17", "Hari Kemerdekaan Republik Indonesia ke-81"),
	("2026-08-25", "Maulid Nabi Muhammad SAW"),
	("2026-12-25", "Hari Raya Natal"),
]


def department_docname(dept_name: str) -> str:
	return f"{dept_name} - {COMPANY_ABBR}"


def _ensure_genders() -> None:
	for g in ("Male", "Female"):
		if not frappe.db.exists("Gender", g):
			frappe.get_doc({"doctype": "Gender", "gender": g}).insert(ignore_permissions=True)


def _ensure_employment_types() -> None:
	for et in ("Tetap", "Kontrak"):
		if not frappe.db.exists("Employment Type", et):
			frappe.get_doc({"doctype": "Employment Type", "employee_type_name": et}).insert(
				ignore_permissions=True
			)


def _ensure_departments() -> list[str]:
	root_dept = frappe.db.get_value(
		"Department", {"is_group": 1, "parent_department": ["in", ["", None]]}, "name"
	)
	names = []
	for div in DIVISIONS:
		expected = department_docname(div["department"])
		if not frappe.db.exists("Department", expected):
			doc_dict = {
				"doctype": "Department",
				"department_name": div["department"],
				"company": COMPANY_NAME,
				"is_group": 0,
			}
			if root_dept:
				doc_dict["parent_department"] = root_dept
			frappe.get_doc(doc_dict).insert(ignore_permissions=True)
		names.append(expected)
	return names


def _ensure_designations() -> None:
	seen = set()
	for emp in EMPLOYEES_DATA:
		title = emp["designation"]
		if title in seen:
			continue
		seen.add(title)
		if not frappe.db.exists("Designation", title):
			frappe.get_doc({"doctype": "Designation", "designation_name": title}).insert(
				ignore_permissions=True
			)


def _ensure_holiday_list() -> str:
	if not frappe.db.exists("Holiday List", HOLIDAY_LIST_NAME):
		hl = frappe.get_doc(
			{
				"doctype": "Holiday List",
				"holiday_list_name": HOLIDAY_LIST_NAME,
				"from_date": "2026-01-01",
				"to_date": "2026-12-31",
				"weekly_off": "Sunday",
				"holidays": [
					{"holiday_date": d, "description": desc}
					for d, desc in INDONESIA_2026_HOLIDAYS
				],
			}
		)
		hl.get_weekly_off_dates()
		hl.insert(ignore_permissions=True)

	frappe.db.set_value("Company", COMPANY_NAME, "default_holiday_list", HOLIDAY_LIST_NAME)
	return HOLIDAY_LIST_NAME


def _ensure_employees() -> list[str]:
	_ensure_genders()
	_ensure_employment_types()
	emp_meta = frappe.get_meta("Employee")
	created = []

	for emp in EMPLOYEES_DATA:
		emp_id = emp["employee_id"]
		existing = frappe.db.exists("Employee", emp_id) or frappe.db.get_value(
			"Employee", {"employee_number": emp_id}, "name"
		)
		if existing:
			if existing != emp_id and not frappe.db.exists("Employee", emp_id):
				frappe.rename_doc("Employee", existing, emp_id, merge=False, force=True)
			created.append(emp_id)
			continue

		doc_dict = {
			"doctype": "Employee",
			"employee": emp_id,
			"employee_number": emp_id,
			"first_name": emp["first_name"],
			"last_name": emp["last_name"],
			"employee_name": emp["employee_name"],
			"gender": emp["gender"],
			"date_of_birth": emp["date_of_birth"],
			"date_of_joining": emp["date_of_joining"],
			"company": COMPANY_NAME,
			"department": department_docname(emp["department"]),
			"designation": emp["designation"],
			"employment_type": emp["employment_type"],
			"holiday_list": HOLIDAY_LIST_NAME,
			"status": "Active",
			"salary_currency": "IDR",
			"salary_mode": "Bank",
			"ctc": flt(emp["bruto"]) * 12,
			"company_email": f"{emp_id.lower()}@suryabeku.co.id",
		}
		if emp_meta.has_field("payroll_cost_center"):
			doc_dict["payroll_cost_center"] = cost_center_docname(emp["cost_center"])

		doc = frappe.get_doc(doc_dict)
		doc.insert(ignore_permissions=True)
		if doc.name != emp_id:
			frappe.rename_doc("Employee", doc.name, emp_id, merge=False, force=True)
		created.append(emp_id)

	return created


def _ensure_hrms_payroll() -> dict:
	"""Create Salary Components, Salary Structure, and Salary Structure Assignments when HRMS is installed."""
	expense_office = account_docname("6110", "Beban Gaji & Tunjangan Staf Kantor")
	expense_bpjs = account_docname("6120", "Beban Iuran BPJS Perusahaan")
	payable_salary = account_docname("2130", "Hutang Gaji & Tunjangan")
	payable_bpjs = account_docname("2131", "Hutang BPJS Kesehatan & Ketenagakerjaan")
	payable_pph21 = account_docname("2140", "Hutang PPh 21 TER Karyawan")

	components = [
		{
			"name": "Gaji Pokok",
			"abbr": "GP",
			"type": "Earning",
			"account": expense_office,
			"do_not_include_in_total": 0,
		},
		{
			"name": "Tunjangan Tetap",
			"abbr": "TT",
			"type": "Earning",
			"account": expense_office,
			"do_not_include_in_total": 0,
		},
		{
			"name": "BPJS Kesehatan Perusahaan",
			"abbr": "BPJSKES_P",
			"type": "Earning",
			"account": expense_bpjs,
			"do_not_include_in_total": 1,
		},
		{
			"name": "BPJS TK Perusahaan (JKK+JKM+JHT+JP)",
			"abbr": "BPJSTK_P",
			"type": "Earning",
			"account": expense_bpjs,
			"do_not_include_in_total": 1,
		},
		{
			"name": "BPJS Kesehatan Karyawan",
			"abbr": "BPJSKES_K",
			"type": "Deduction",
			"account": payable_bpjs,
			"do_not_include_in_total": 0,
		},
		{
			"name": "BPJS TK Karyawan (JHT+JP)",
			"abbr": "BPJSTK_K",
			"type": "Deduction",
			"account": payable_bpjs,
			"do_not_include_in_total": 0,
		},
		{
			"name": "PPh 21 TER",
			"abbr": "PPH21TER",
			"type": "Deduction",
			"account": payable_pph21,
			"do_not_include_in_total": 0,
		},
	]

	for comp in components:
		if not frappe.db.exists("Salary Component", comp["name"]):
			frappe.get_doc(
				{
					"doctype": "Salary Component",
					"salary_component": comp["name"],
					"salary_component_abbr": comp["abbr"],
					"type": comp["type"],
					"do_not_include_in_total": comp["do_not_include_in_total"],
					"accounts": [
						{"company": COMPANY_NAME, "account": comp["account"]}
					],
				}
			).insert(ignore_permissions=True)

	structure_name = "SuryaBeku Payroll Structure 2026"
	if not frappe.db.exists("Salary Structure", structure_name):
		ss = frappe.get_doc(
			{
				"doctype": "Salary Structure",
				"name": structure_name,
				"company": COMPANY_NAME,
				"currency": "IDR",
				"is_active": "Yes",
				"payroll_frequency": "Monthly",
				"mode_of_payment": "Transfer Bank BCA",
				"payment_account": payable_salary,
				"earnings": [
					{
						"salary_component": "Gaji Pokok",
						"amount_based_on_formula": 1,
						"formula": "base",
					},
					{
						"salary_component": "Tunjangan Tetap",
						"amount_based_on_formula": 1,
						"formula": "variable",
					},
					{
						"salary_component": "BPJS Kesehatan Perusahaan",
						"amount_based_on_formula": 1,
						"formula": "min(base + variable, 12000000) * 0.04",
						"do_not_include_in_total": 1,
					},
					{
						"salary_component": "BPJS TK Perusahaan (JKK+JKM+JHT+JP)",
						"amount_based_on_formula": 1,
						"formula": "(base + variable) * 0.0489 + min(base + variable, 10042300) * 0.02",
						"do_not_include_in_total": 1,
					},
				],
				"deductions": [
					{
						"salary_component": "BPJS Kesehatan Karyawan",
						"amount_based_on_formula": 1,
						"formula": "min(base + variable, 12000000) * 0.01",
					},
					{
						"salary_component": "BPJS TK Karyawan (JHT+JP)",
						"amount_based_on_formula": 1,
						"formula": "(base + variable) * 0.02 + min(base + variable, 10042300) * 0.01",
					},
					{
						"salary_component": "PPh 21 TER",
						"amount_based_on_formula": 1,
						"formula": "(base + variable) * 0.025",
					},
				],
			}
		)
		ss.insert(ignore_permissions=True)
		ss.submit()

	assigned_count = 0
	for emp in EMPLOYEES_DATA:
		emp_id = emp["employee_id"]
		if not frappe.db.exists(
			"Salary Structure Assignment",
			{"employee": emp_id, "salary_structure": structure_name, "docstatus": 1},
		):
			ssa = frappe.get_doc(
				{
					"doctype": "Salary Structure Assignment",
					"employee": emp_id,
					"salary_structure": structure_name,
					"from_date": "2026-01-01",
					"company": COMPANY_NAME,
					"currency": "IDR",
					"base": flt(emp["gaji_pokok"]),
					"variable": flt(emp["tunjangan_tetap"]),
				}
			)
			ssa.insert(ignore_permissions=True)
			ssa.submit()
		assigned_count += 1

	return {
		"mode": "hrms",
		"salary_structure": structure_name,
		"assignments": assigned_count,
	}


def ensure_fallback_payroll_journal_entry(posting_date: str = "2026-03-25") -> str:
	"""Create an idempotent monthly payroll Journal Entry across all 8 division Cost Centers."""
	marker = f"SBRN-PAYROLL-{posting_date[:7]}"
	existing = frappe.db.get_value(
		"Journal Entry", {"company": COMPANY_NAME, "user_remark": marker, "docstatus": ["<", 2]}, "name"
	)
	if existing:
		return existing

	direct_labor_acct = account_docname("5210", "Biaya Tenaga Kerja Langsung & Operasi Pabrik")
	office_salary_acct = account_docname("6110", "Beban Gaji & Tunjangan Staf Kantor")
	bpjs_expense_acct = account_docname("6120", "Beban Iuran BPJS Perusahaan")
	payable_salary = account_docname("2130", "Hutang Gaji & Tunjangan")
	payable_bpjs = account_docname("2131", "Hutang BPJS Kesehatan & Ketenagakerjaan")
	payable_pph21 = account_docname("2140", "Hutang PPh 21 TER Karyawan")

	accounts_rows = []
	total_bruto = 0.0
	total_bpjs_emp_company = 0.0
	total_deductions = 0.0

	# Aggregate by Cost Center
	cc_totals: dict[str, dict[str, float]] = {}
	for emp in EMPLOYEES_DATA:
		cc = emp["cost_center"]
		entry = cc_totals.setdefault(cc, {"bruto": 0.0, "bpjs_co": 0.0})
		entry["bruto"] += flt(emp["bruto"])
		entry["bpjs_co"] += flt(emp["bpjs_perusahaan"])
		total_bruto += flt(emp["bruto"])
		total_bpjs_emp_company += flt(emp["bpjs_perusahaan"])
		total_deductions += flt(emp["potongan_bpjs_pph21"])

	for cc, sums in cc_totals.items():
		cc_doc = cost_center_docname(cc)
		salary_acct = direct_labor_acct if cc.startswith("CC-06") else office_salary_acct
		accounts_rows.append(
			{
				"account": salary_acct,
				"cost_center": cc_doc,
				"debit_in_account_currency": sums["bruto"],
				"credit_in_account_currency": 0.0,
			}
		)
		accounts_rows.append(
			{
				"account": bpjs_expense_acct,
				"cost_center": cc_doc,
				"debit_in_account_currency": sums["bpjs_co"],
				"credit_in_account_currency": 0.0,
			}
		)

	# Split employee deductions approximately into employee BPJS (~3.5% avg) and PPh21 TER remainder
	# Keep exact total_deductions so Debits == Credits down to 1 IDR
	est_emp_bpjs = round(total_bruto * 0.036, 0)
	est_pph21 = total_deductions - est_emp_bpjs
	net_salary_payable = total_bruto - total_deductions
	total_bpjs_payable = total_bpjs_emp_company + est_emp_bpjs

	cc_finance = cost_center_docname("CC-03 Finance & Tax")
	accounts_rows.extend(
		[
			{
				"account": payable_salary,
				"cost_center": cc_finance,
				"debit_in_account_currency": 0.0,
				"credit_in_account_currency": net_salary_payable,
			},
			{
				"account": payable_bpjs,
				"cost_center": cc_finance,
				"debit_in_account_currency": 0.0,
				"credit_in_account_currency": total_bpjs_payable,
			},
			{
				"account": payable_pph21,
				"cost_center": cc_finance,
				"debit_in_account_currency": 0.0,
				"credit_in_account_currency": est_pph21,
			},
		]
	)

	je = frappe.get_doc(
		{
			"doctype": "Journal Entry",
			"voucher_type": "Journal Entry",
			"company": COMPANY_NAME,
			"posting_date": posting_date,
			"user_remark": marker,
			"accounts": accounts_rows,
		}
	)
	je.insert(ignore_permissions=True)
	je.submit()
	return je.name


def seed_hr_org(force: bool = False) -> dict:
	"""Seed 8 Departments, Designations, Holiday List 2026, 16 Employees & conditional HRMS/Payroll."""
	departments = _ensure_departments()
	_ensure_designations()
	_ensure_holiday_list()
	employees = _ensure_employees()

	installed_apps = frappe.get_installed_apps() if hasattr(frappe, "get_installed_apps") else []
	if "hrms" in installed_apps and frappe.db.exists("DocType", "Salary Structure"):
		payroll_info = _ensure_hrms_payroll()
	else:
		je_name = ensure_fallback_payroll_journal_entry()
		payroll_info = {"mode": "journal_entry_fallback", "journal_entry": je_name}

	return {
		"departments_count": len(departments),
		"employees_count": len(employees),
		"holiday_list": HOLIDAY_LIST_NAME,
		"payroll": payroll_info,
	}
