"""FrappeTestCase integration tests for PT SuryaBeku Rekayasa Nusantara (suryabeku_erp)."""

from __future__ import annotations

import frappe
from frappe.tests.utils import FrappeTestCase
from frappe.utils import flt

from suryabeku_erp.seed.run_seed import run_all_seeds
from suryabeku_erp.seed.seed_company_accounts import COMPANY_ABBR, COMPANY_NAME


class TestSuryaBekuERP(FrappeTestCase):
	"""End-to-end integration tests across all 8 divisions, custom DocTypes & idempotent seeding."""

	@classmethod
	def setUpClass(cls):
		super().setUpClass()
		run_all_seeds()

	def test_01_idempotent_seeding_counts(self):
		"""Running run_all_seeds() a second time must be 100% idempotent with exact master counts."""
		run_all_seeds()

		self.assertTrue(frappe.db.exists("Company", COMPANY_NAME))
		self.assertTrue(frappe.db.exists("Fiscal Year", "2026"))

		cc_count = frappe.db.count(
			"Cost Center", {"company": COMPANY_NAME, "is_group": 0, "name": ["like", "CC-%"]}
		)
		self.assertEqual(cc_count, 8)

		wh_count = frappe.db.count(
			"Warehouse", {"company": COMPANY_NAME, "is_group": 0, "name": ["like", f"% - {COMPANY_ABBR}"]}
		)
		self.assertGreaterEqual(wh_count, 6)

		emp_count = frappe.db.count("Employee", {"company": COMPANY_NAME, "name": ["like", "SB-EMP-%"]})
		self.assertEqual(emp_count, 16)

		bom_count = frappe.db.count("BOM", {"company": COMPANY_NAME, "docstatus": 1, "is_default": 1})
		self.assertEqual(bom_count, 7)

		sup_count = frappe.db.count("Supplier", {"name": ["like", "SUP-%"]})
		self.assertEqual(sup_count, 7)

		cust_count = frappe.db.count("Customer", {"name": ["like", "CUST-%"]})
		self.assertEqual(cust_count, 7)

	def test_02_all_8_divisions_transactions_present(self):
		"""Verify seeded end-to-end transactions exist across all 8 divisions."""
		# Div 1 & 4 & 5: PO, PR, Battery Cell QC Batch
		self.assertGreaterEqual(
			frappe.db.count("Battery Cell QC Batch", {"docstatus": 1, "qc_status": "Pass"}), 1
		)
		self.assertGreaterEqual(
			frappe.db.count("Purchase Order", {"company": COMPANY_NAME, "docstatus": 1}), 1
		)
		self.assertGreaterEqual(
			frappe.db.count("Purchase Receipt", {"company": COMPANY_NAME, "docstatus": 1}), 1
		)

		# Div 6: Work Orders & Quality Inspection
		self.assertGreaterEqual(
			frappe.db.count("Work Order", {"company": COMPANY_NAME, "docstatus": 1}), 5
		)
		self.assertGreaterEqual(
			frappe.db.count("Quality Inspection", {"docstatus": 1, "status": "Accepted"}), 1
		)

		# Div 7: Sales Orders & Delivery Notes
		self.assertGreaterEqual(
			frappe.db.count("Sales Order", {"company": COMPANY_NAME, "docstatus": 1}), 2
		)
		self.assertGreaterEqual(
			frappe.db.count("Delivery Note", {"company": COMPANY_NAME, "docstatus": 1}), 2
		)

		# Div 8: Project, Field Commissioning Checklist, Telemetry, Issue, Maintenance Visit
		self.assertGreaterEqual(frappe.db.count("Project", {"company": COMPANY_NAME}), 1)
		self.assertGreaterEqual(
			frappe.db.count("Field Commissioning Checklist", {"docstatus": 1, "sign_off_status": "Accepted"}),
			2,
		)
		self.assertGreaterEqual(
			frappe.db.count("Cold Chain Telemetry Log", {"alert_level": "Critical"}), 1
		)
		self.assertGreaterEqual(frappe.db.count("Issue", {"customer": "CUST-001"}), 1)
		self.assertGreaterEqual(
			frappe.db.count("Maintenance Visit", {"company": COMPANY_NAME, "docstatus": 1}), 1
		)

		# Div 3: Sales Invoices, Payment Entries, UMKM Tax Monthly Summary
		self.assertGreaterEqual(
			frappe.db.count("Sales Invoice", {"company": COMPANY_NAME, "docstatus": 1}), 2
		)
		self.assertGreaterEqual(
			frappe.db.count("Payment Entry", {"company": COMPANY_NAME, "docstatus": 1}), 2
		)
		tax_summary = frappe.db.get_value(
			"UMKM Tax Monthly Summary",
			{"company": COMPANY_NAME, "fiscal_year": "2026", "month": "03-Maret", "docstatus": 1},
			["gross_revenue_idr", "pph_final_05_idr"],
			as_dict=True,
		)
		self.assertIsNotNone(tax_summary)
		self.assertEqual(flt(tax_summary.gross_revenue_idr), 177300000.0)
		self.assertEqual(flt(tax_summary.pph_final_05_idr), 886500.0)

	def test_03_telemetry_alert_classification_and_serial_sync(self):
		"""Cold Chain Telemetry Log validate() classifies alerts and updates Serial No."""
		log = frappe.get_doc(
			{
				"doctype": "Cold Chain Telemetry Log",
				"serial_no": "SN-CBX250-2603-002",
				"device_id": "SB-IOT-TEST-999",
				"logged_at": "2026-03-29 10:00:00",
				"chamber_temp_c": -6.5,
				"ambient_temp_c": 31.0,
				"battery_soc_pct": 15.0,
				"solar_watt": 120.0,
				"compressor_status": "Running",
			}
		)
		log.insert(ignore_permissions=True)
		self.assertEqual(log.alert_level, "Critical")

		last_temp = frappe.db.get_value(
			"Serial No", "SN-CBX250-2603-002", "custom_last_chamber_temp_c"
		)
		self.assertAlmostEqual(flt(last_temp), -6.5, places=2)
		log.delete(ignore_permissions=True)

	def test_04_umkm_tax_calculations_pp55_and_pkp(self):
		"""UMKM Tax Monthly Summary computes PP 55/2022 0.5% and PKP net PPN accurately."""
		doc = frappe.get_doc(
			{
				"doctype": "UMKM Tax Monthly Summary",
				"company": COMPANY_NAME,
				"fiscal_year": "2026",
				"month": "04-April",
				"tax_regime": "PP 55/2022 Final 0.5% (Non-PKP)",
				"gross_revenue_idr": 200000000.0,
				"pph_21_idr": 3000000.0,
				"pph_23_idr": 400000.0,
			}
		)
		doc.validate()
		self.assertEqual(flt(doc.pph_final_05_idr), 1000000.0)
		self.assertEqual(flt(doc.total_tax_payable_idr), 4400000.0)

		doc.tax_regime = "PKP PPN 11% + PPh Badan"
		doc.ppn_output_idr = 22000000.0
		doc.ppn_input_idr = 12000000.0
		doc.pph_final_05_idr = 0.0
		doc.validate()
		self.assertEqual(flt(doc.total_tax_payable_idr), 13400000.0)

	def test_05_work_order_qc_gate_blocks_uninspected_completion(self):
		"""Work Order QC Gate prevents marking a Work Order Completed without QC Passed."""
		wo = frappe.get_doc(
			{
				"doctype": "Work Order",
				"production_item": "FG-IOT-KIT01",
				"bom_no": frappe.db.get_value("BOM", {"item": "FG-IOT-KIT01", "is_default": 1}, "name"),
				"qty": 1,
				"company": COMPANY_NAME,
				"wip_warehouse": f"Work In Progress (WIP) - {COMPANY_ABBR}",
				"fg_warehouse": f"Barang Jadi (Finished Goods) - {COMPANY_ABBR}",
				"source_warehouse": f"Bahan Baku Utama - {COMPANY_ABBR}",
			}
		)
		wo.set_work_order_operations()
		wo.set_required_items()
		wo.docstatus = 1
		wo.status = "Completed"
		wo.produced_qty = 1
		wo.custom_qc_gate_status = "Pending QC"
		with self.assertRaisesRegex(frappe.ValidationError, "Work Order QC Gate"):
			wo.run_method("validate")
