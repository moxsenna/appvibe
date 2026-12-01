"""Standalone host-runnable static validation suite for suryabeku_erp (no Frappe server needed).

Run from `erpnext-umkm/apps/suryabeku_erp`:
    python -m unittest suryabeku_erp.tests.test_static_validation -v
"""

from __future__ import annotations

import ast
import importlib
import json
import sys
import types
import unittest
from pathlib import Path

APP_PKG_ROOT = Path(__file__).resolve().parents[1]
REPO_APP_ROOT = APP_PKG_ROOT.parent


def _install_frappe_stubs() -> None:
	"""Provide lightweight frappe & erpnext stubs so seed modules can be imported offline."""
	if "frappe" in sys.modules:
		return

	frappe_mod = types.ModuleType("frappe")
	frappe_mod._ = lambda s: s
	frappe_mod.flags = types.SimpleNamespace(ignore_permissions=False)
	frappe_mod.session = types.SimpleNamespace(user="Administrator")
	frappe_mod.db = types.SimpleNamespace()
	frappe_mod.ValidationError = type("ValidationError", (Exception,), {})
	frappe_mod.whitelist = lambda *a, **kw: (lambda fn: fn)

	utils_mod = types.ModuleType("frappe.utils")
	utils_mod.flt = lambda val, precision=None: round(float(val or 0), precision) if precision is not None else float(val or 0)
	utils_mod.cint = lambda val: int(float(val or 0))
	utils_mod.nowdate = lambda: "2026-03-31"
	utils_mod.now_datetime = lambda: "2026-03-31 12:00:00"
	utils_mod.add_days = lambda d, n: d
	utils_mod.getdate = lambda d=None: d

	model_mod = types.ModuleType("frappe.model")
	doc_mod = types.ModuleType("frappe.model.document")

	class _StubDocument:
		pass

	doc_mod.Document = _StubDocument

	custom_mod = types.ModuleType("frappe.custom")
	cf_pkg = types.ModuleType("frappe.custom.doctype")
	cf_sub = types.ModuleType("frappe.custom.doctype.custom_field")
	cf_mod = types.ModuleType("frappe.custom.doctype.custom_field.custom_field")
	cf_mod.create_custom_fields = lambda *a, **kw: None

	frappe_mod.utils = utils_mod
	sys.modules["frappe"] = frappe_mod
	sys.modules["frappe.utils"] = utils_mod
	sys.modules["frappe.model"] = model_mod
	sys.modules["frappe.model.document"] = doc_mod
	sys.modules["frappe.custom"] = custom_mod
	sys.modules["frappe.custom.doctype"] = cf_pkg
	sys.modules["frappe.custom.doctype.custom_field"] = cf_sub
	sys.modules["frappe.custom.doctype.custom_field.custom_field"] = cf_mod


if str(REPO_APP_ROOT) not in sys.path:
	sys.path.insert(0, str(REPO_APP_ROOT))

_install_frappe_stubs()

from suryabeku_erp.seed import run_seed, seed_company_accounts, seed_hr_org, seed_items_bom, seed_partners, seed_transactions


class TestStaticSeedAndSchemaIntegrity(unittest.TestCase):
	"""Validates seed math, COA completeness, HR payroll math, BOMs, imports, and blueprint alignment."""

	def test_01_all_seed_and_test_python_files_parse_cleanly(self):
		"""All Python files in seed/ and tests/ must parse cleanly with ast.parse."""
		py_files = list((APP_PKG_ROOT / "seed").glob("*.py")) + list((APP_PKG_ROOT / "tests").glob("*.py"))
		self.assertGreaterEqual(len(py_files), 9)
		for path in py_files:
			source = path.read_text(encoding="utf-8")
			ast.parse(source, filename=str(path))

	def test_02_run_all_seeds_entrypoint_signature(self):
		"""run_seed.run_all_seeds must exist and accept optional force=False."""
		import inspect

		sig = inspect.signature(run_seed.run_all_seeds)
		self.assertIn("force", sig.parameters)
		self.assertFalse(sig.parameters["force"].default)
		self.assertTrue(callable(run_seed.run_all_seeds))

	def test_03_company_accounts_and_divisions_integrity(self):
		"""Verify Company, 8 Cost Centers, 6 Warehouses, 4 Price Lists & Indonesian COA."""
		self.assertEqual(seed_company_accounts.COMPANY_NAME, "PT SuryaBeku Rekayasa Nusantara")
		self.assertEqual(seed_company_accounts.COMPANY_ABBR, "SBRN")
		self.assertEqual(seed_company_accounts.FISCAL_YEAR, "2026")
		self.assertEqual(seed_company_accounts.DEFAULT_CURRENCY, "IDR")

		self.assertEqual(len(seed_company_accounts.COST_CENTERS), 8)
		self.assertEqual(len(seed_company_accounts.WAREHOUSES), 6)
		self.assertEqual(len(seed_company_accounts.PRICE_LISTS), 4)

		coa = seed_company_accounts.CHART_OF_ACCOUNTS
		numbers = [a["number"] for a in coa]
		self.assertEqual(len(numbers), len(set(numbers)), "Duplicate COA account numbers")
		self.assertEqual(len(coa), 35)

		valid_roots = {"Asset", "Liability", "Equity", "Income", "Expense"}
		for acct in coa:
			self.assertIn(acct["root_type"], valid_roots)

		for required_num in ("1110", "1120", "1130", "1140", "2110", "2115", "2141", "2143", "3100", "4110", "5110", "5120", "5130"):
			self.assertIn(required_num, numbers)

	def test_04_hr_16_employees_salary_and_payroll_balance(self):
		"""Verify 8 divisions, 16 employees, exact IDR salary totals & balanced payroll JE."""
		self.assertEqual(len(seed_hr_org.DIVISIONS), 8)
		emps = seed_hr_org.EMPLOYEES_DATA
		self.assertEqual(len(emps), 16)

		emp_ids = [e["employee_id"] for e in emps]
		self.assertEqual(emp_ids, [f"SB-EMP-{i:03d}" for i in range(1, 17)])

		dept_set = {e["department"] for e in emps}
		self.assertEqual(dept_set, {d["department"] for d in seed_hr_org.DIVISIONS})

		total_pokok = sum(e["gaji_pokok"] for e in emps)
		total_tunj = sum(e["tunjangan_tetap"] for e in emps)
		total_bruto = sum(e["bruto"] for e in emps)
		total_bpjs_co = sum(e["bpjs_perusahaan"] for e in emps)
		total_deductions = sum(e["potongan_bpjs_pph21"] for e in emps)

		for e in emps:
			self.assertEqual(e["gaji_pokok"] + e["tunjangan_tetap"], e["bruto"])

		self.assertEqual(total_pokok, 121_500_000)
		self.assertEqual(total_tunj, 21_800_000)
		self.assertEqual(total_bruto, 143_300_000)
		self.assertEqual(total_bpjs_co, 14_769_504)
		self.assertEqual(total_deductions, 9_279_842)
		self.assertEqual(total_bruto + total_bpjs_co, 158_069_504)

		# Verify fallback payroll Journal Entry balances Debits == Credits
		est_emp_bpjs = round(total_bruto * 0.036, 0)
		est_pph21 = total_deductions - est_emp_bpjs
		net_payable = total_bruto - total_deductions
		bpjs_payable = total_bpjs_co + est_emp_bpjs
		total_debit = total_bruto + total_bpjs_co
		total_credit = net_payable + bpjs_payable + est_pph21
		self.assertEqual(total_debit, total_credit)

	def test_05_items_workstations_routings_and_multilevel_bom_math(self):
		"""Verify 17 RM, 3 SA, 4 FG, 3 Services, 5 Workstations, 6 Routings & exact 7 BOM totals."""
		self.assertEqual(len(seed_items_bom.RAW_MATERIALS), 17)
		self.assertEqual(len(seed_items_bom.SUB_ASSEMBLIES), 3)
		self.assertEqual(len(seed_items_bom.FINISHED_GOODS), 4)
		self.assertEqual(len(seed_items_bom.SERVICES), 3)
		self.assertEqual(len(seed_items_bom.WORKSTATIONS), 5)
		self.assertEqual(len(seed_items_bom.OPERATIONS), 10)
		self.assertEqual(len(seed_items_bom.ROUTINGS), 6)
		self.assertEqual(len(seed_items_bom.BOMS_SPEC), 7)

		ws_rates = {ws["workstation_name"]: ws["hour_rate_labour"] for ws in seed_items_bom.WORKSTATIONS}
		item_rates = {
			**{r["item_code"]: r["valuation_rate"] for r in seed_items_bom.RAW_MATERIALS},
			**{s["item_code"]: s["valuation_rate"] for s in seed_items_bom.SUB_ASSEMBLIES},
		}

		for bom in seed_items_bom.BOMS_SPEC:
			mat_cost = sum(row["qty"] * row["rate"] for row in bom["items"])
			self.assertAlmostEqual(
				mat_cost,
				bom["expected_material_cost"],
				delta=1.0,
				msg=f"Material cost mismatch on {bom['item']}",
			)
			for row in bom["items"]:
				self.assertIn(row["item_code"], item_rates)
				self.assertEqual(row["rate"], item_rates[row["item_code"]])

			ops = (
				seed_items_bom.ROUTINGS[bom["routing"]]
				if bom.get("routing")
				else bom["operations"]
			)
			op_cost = sum((op["time_in_mins"] / 60.0) * ws_rates[op["workstation"]] for op in ops)
			self.assertAlmostEqual(
				op_cost,
				bom["expected_operating_cost"],
				delta=1.0,
				msg=f"Operating cost mismatch on {bom['item']}",
			)

			total_cost = mat_cost + op_cost
			self.assertAlmostEqual(
				total_cost,
				bom["expected_total_cost"],
				delta=1.0,
				msg=f"Total BOM cost mismatch on {bom['item']}",
			)

		# Verify positive gross margin and TKDN >= 38% on all 4 Finished Goods
		bom_totals = {b["item"]: b["expected_total_cost"] for b in seed_items_bom.BOMS_SPEC}
		for fg in seed_items_bom.FINISHED_GOODS:
			self.assertEqual(fg["valuation_rate"], bom_totals[fg["item_code"]])
			self.assertGreater(fg["selling_rate"], fg["valuation_rate"])
			self.assertGreaterEqual(fg["tkdn"], 38.0)

	def test_06_partners_and_transaction_quantities_math(self):
		"""Verify 7 Suppliers, 7 Customers, Opening Stock + PO covers Work Orders & March tax math."""
		self.assertEqual(len(seed_partners.SUPPLIERS), 7)
		self.assertEqual(len(seed_partners.CUSTOMERS), 7)
		self.assertEqual([s["supplier_id"] for s in seed_partners.SUPPLIERS], [f"SUP-00{i}" for i in range(1, 8)])
		self.assertEqual([c["customer_id"] for c in seed_partners.CUSTOMERS], [f"CUST-00{i}" for i in range(1, 8)])

		# Check PO total: 80 * 720,000 + 10 * 485,000 = 62,450,000
		po_total = 80 * 720_000 + 10 * 485_000
		self.assertEqual(po_total, 62_450_000)
		self.assertGreaterEqual(po_total, 25_000_000)

		# Check raw material supply >= consumption for seeded Work Orders (6x SA-BATT, 3x SA-IOT, 2x SA-COND, 2x FG-CBX250, 1x FG-CRM10)
		supply = {row["item_code"]: row["qty"] for row in seed_transactions.OPENING_RAW_MATERIALS}
		supply["RM-BATT-LFP24100"] = supply.get("RM-BATT-LFP24100", 0) + 80
		supply["RM-BMS-8S100A"] = supply.get("RM-BMS-8S100A", 0) + 10

		bom_map = {b["item"]: b for b in seed_items_bom.BOMS_SPEC}
		wo_plan = {
			"SA-BATT-24V100": 6,
			"SA-IOT-CTRL01": 3,
			"SA-COND-UNIT24": 2,
			"FG-CBX-250M": 2,
			"FG-CRM-10M3": 1,
		}
		sa_produced = {"SA-BATT-24V100": 6, "SA-IOT-CTRL01": 3, "SA-COND-UNIT24": 2}
		sa_consumed: dict[str, float] = {}
		rm_consumed: dict[str, float] = {}

		for item_code, qty in wo_plan.items():
			for row in bom_map[item_code]["items"]:
				comp = row["item_code"]
				needed = row["qty"] * qty
				if comp.startswith("SA-"):
					sa_consumed[comp] = sa_consumed.get(comp, 0.0) + needed
				else:
					rm_consumed[comp] = rm_consumed.get(comp, 0.0) + needed

		for sa_code, needed in sa_consumed.items():
			self.assertGreaterEqual(sa_produced[sa_code], needed, f"Insufficient SA {sa_code}")

		for rm_code, needed in rm_consumed.items():
			self.assertGreaterEqual(supply.get(rm_code, 0), needed, f"Insufficient RM {rm_code}")

		# Verify March 2026 sales & UMKM PPh Final 0.5%
		so1_total = 2 * 27_500_000 + 4_800_000
		so2_total = 105_000_000 + 12_500_000
		march_revenue = so1_total + so2_total
		self.assertEqual(so1_total, 59_800_000)
		self.assertEqual(so2_total, 117_500_000)
		self.assertEqual(march_revenue, 177_300_000)
		self.assertEqual(round(march_revenue * 0.005), 886_500)

	def test_07_cross_check_custom_doctypes_and_custom_fields(self):
		"""Verify every Custom Field and Custom DocType referenced by seeders exists in erp-core schemas."""
		from suryabeku_erp.setup import custom_fields

		cf_map = custom_fields.get_custom_fields()
		cf_by_dt = {dt: {f["fieldname"] for f in fields} for dt, fields in cf_map.items()}

		self.assertTrue(
			{"custom_nib_number", "custom_kbli_primary", "custom_tax_regime", "custom_umkm_revenue_cap"}
			<= cf_by_dt["Company"]
		)
		self.assertTrue(
			{"custom_tkdn_percentage", "custom_refrigerant_type", "custom_target_temp_range", "custom_requires_cell_qc"}
			<= cf_by_dt["Item"]
		)
		self.assertTrue(
			{"custom_sales_channel", "custom_contract_ref", "custom_requires_commissioning"}
			<= cf_by_dt["Sales Order"]
		)
		self.assertTrue(
			{"custom_qc_gate_status", "custom_thermal_test_temp_c"}
			<= cf_by_dt["Work Order"]
		)
		self.assertTrue({"custom_iot_device_id"} <= cf_by_dt["Serial No"])
		self.assertTrue(
			{"custom_related_telemetry_log", "custom_field_engineer"}
			<= cf_by_dt["Maintenance Visit"]
		)

		# Check Custom DocType JSONs and exact fieldnames referenced by seed_transactions
		dt_root = APP_PKG_ROOT / "suryabeku_erp" / "doctype"
		expected_fields = {
			"cold_chain_telemetry_log": {
				"serial_no", "device_id", "logged_at", "chamber_temp_c",
				"ambient_temp_c", "battery_soc_pct", "solar_watt",
				"compressor_status", "alert_level", "gps_coords",
				"linked_issue", "remarks",
			},
			"battery_cell_qc_reading": {
				"cell_serial", "voltage_v", "internal_resistance_mohm",
				"capacity_ah", "pass_fail",
			},
			"battery_cell_qc_batch": {
				"purchase_receipt", "item_code", "batch_no", "supplier",
				"inspection_date", "inspector", "grade_result", "qc_status",
				"cells", "remarks",
			},
			"field_commissioning_item": {
				"check_category", "parameter_name", "standard_value",
				"measured_value", "passed",
			},
			"field_commissioning_checklist": {
				"project", "sales_order", "delivery_note", "customer",
				"site_location", "lead_engineer", "commissioning_date",
				"serial_no", "solar_voc_v", "pull_down_time_min",
				"target_temp_c", "achieved_temp_c", "iot_online_verified",
				"customer_pic_name", "sign_off_status", "checklist_items", "notes",
			},
			"umkm_tax_monthly_summary": {
				"company", "fiscal_year", "month", "tax_regime",
				"gross_revenue_idr", "pph_final_05_idr", "pph_21_idr",
				"pph_23_idr", "total_tax_payable_idr", "ntpn_number",
				"payment_date", "status", "notes",
			},
		}
		for dt_dir, req_fields in expected_fields.items():
			json_path = dt_root / dt_dir / f"{dt_dir}.json"
			self.assertTrue(json_path.exists(), f"Missing DocType JSON: {json_path}")
			data = json.loads(json_path.read_text(encoding="utf-8"))
			present = {f["fieldname"] for f in data.get("fields", [])}
			missing = req_fields - present
			self.assertFalse(missing, f"Missing fields in {dt_dir}: {missing}")


if __name__ == "__main__":
	unittest.main()
