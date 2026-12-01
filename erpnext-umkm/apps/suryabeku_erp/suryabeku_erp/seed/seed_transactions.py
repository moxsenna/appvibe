"""Idempotent end-to-end sample transaction seeder across all 8 divisions of PT SuryaBeku."""

from __future__ import annotations

from contextlib import contextmanager

import frappe
from frappe.utils import flt

from suryabeku_erp.seed.seed_company_accounts import (
	COMPANY_ABBR,
	COMPANY_NAME,
	FISCAL_YEAR,
	account_docname,
	cost_center_docname,
	warehouse_docname,
)

WORKFLOW_SEED_ROLES = [
	"Purchase Manager",
	"Director SBRN",
	"Manufacturing Manager",
	"Quality Manager",
	"QA Inspector SBRN",
	"Field IoT Engineer SBRN",
	"Projects User",
	"Sales Manager",
]


@contextmanager
def _temporary_workflow_roles():
	"""Temporarily grant workflow roles to the active user so apply_workflow transitions succeed."""
	user = frappe.session.user or "Administrator"
	existing_roles = set(frappe.get_roles(user))
	added_roles = []
	try:
		for role in WORKFLOW_SEED_ROLES:
			if role not in existing_roles and frappe.db.exists("Role", role):
				frappe.get_doc(
					{
						"doctype": "Has Role",
						"parent": user,
						"parenttype": "User",
						"parentfield": "roles",
						"role": role,
					}
				).insert(ignore_permissions=True)
				added_roles.append(role)
		if added_roles:
			frappe.clear_cache(user=user)
		yield
	finally:
		if added_roles:
			frappe.db.delete(
				"Has Role",
				{
					"parent": user,
					"parenttype": "User",
					"role": ["in", added_roles],
				},
			)
			frappe.clear_cache(user=user)


def _apply_workflow_actions(doc, actions: list[str]):
	"""Transition a document through active Frappe Workflow actions, or submit directly if inactive."""
	from frappe.model.workflow import apply_workflow, get_workflow_name

	if not get_workflow_name(doc.doctype):
		if doc.docstatus == 0:
			doc.submit()
		return doc

	with _temporary_workflow_roles():
		for action in actions:
			doc = apply_workflow(doc, action)
	return doc


def _ensure_qi_parameter(parameter_name: str, description: str = "") -> str:
	if not frappe.db.exists("Quality Inspection Parameter", parameter_name):
		frappe.get_doc(
			{
				"doctype": "Quality Inspection Parameter",
				"parameter": parameter_name,
				"description": description or parameter_name,
			}
		).insert(ignore_permissions=True)
	return parameter_name

# Opening Raw Material stock quantities to support multi-level manufacturing & stock alerts
OPENING_RAW_MATERIALS = [
	{"item_code": "RM-COMP-DC24", "qty": 20, "rate": 2150000, "batch": "B-RMCOMP-2026-0001"},
	{"item_code": "RM-COMP-BLDC48", "qty": 8, "rate": 6800000, "batch": "B-RMBLDC-2026-0001"},
	{"item_code": "RM-SOLAR-450W", "qty": 20, "rate": 1450000, "batch": "B-RMSOL450-2026-0001"},
	{"item_code": "RM-SOLAR-150W", "qty": 24, "rate": 620000, "batch": "B-RMSOL150-2026-0001"},
	{"item_code": "RM-BMS-8S100A", "qty": 10, "rate": 485000, "batch": "B-RMBMS-2026-0001"},
	{"item_code": "RM-MPPT-40A", "qty": 16, "rate": 950000, "batch": "B-RMMPPT40-2026-0001"},
	{"item_code": "RM-MPPT-60A48V", "qty": 6, "rate": 3850000, "batch": "B-RMMPPT60-2026-0001"},
	{"item_code": "RM-MCU-ESP32S3", "qty": 30, "rate": 310000, "batch": "B-RMMCU-2026-0001"},
	{"item_code": "RM-SENS-TEMP2", "qty": 50, "rate": 165000, "batch": "B-RMSENS-2026-0001"},
	{"item_code": "RM-INS-PU50", "qty": 60, "rate": 285000, "batch": "B-RMPU50-2026-0001"},
	{"item_code": "RM-INS-PU100", "qty": 80, "rate": 440000, "batch": "B-RMPU100-2026-0001"},
	{"item_code": "RM-ALU-SHEET", "qty": 50, "rate": 240000, "batch": None},
	{"item_code": "RM-EVAP-COIL", "qty": 20, "rate": 520000, "batch": None},
	{"item_code": "RM-COND-FAN", "qty": 20, "rate": 460000, "batch": None},
	{"item_code": "RM-REF-R290", "qty": 30, "rate": 185000, "batch": "B-RMR290-2026-0001"},
	{"item_code": "RM-ELEC-HARNESS", "qty": 30, "rate": 340000, "batch": None},
]


def _ensure_batch(batch_id: str, item_code: str, mfg_date: str = "2026-02-15") -> str:
	if not frappe.db.exists("Batch", batch_id):
		frappe.get_doc(
			{
				"doctype": "Batch",
				"batch_id": batch_id,
				"item": item_code,
				"manufacturing_date": mfg_date,
			}
		).insert(ignore_permissions=True)
	return batch_id


def _ensure_opening_stock() -> str:
	marker = "SBRN-SEED-OPENING-STOCK-2026"
	existing = frappe.db.get_value(
		"Stock Entry",
		{"company": COMPANY_NAME, "remarks": marker, "docstatus": 1},
		"name",
	)
	if existing:
		return existing

	wh_raw = warehouse_docname("Bahan Baku Utama")
	adj_acct = account_docname("5120", "Penyesuaian Stok & Scrap QC")
	cc_wh = cost_center_docname("CC-05 Warehouse & Logistics")

	items = []
	for row in OPENING_RAW_MATERIALS:
		batch_id = None
		if row["batch"]:
			batch_id = _ensure_batch(row["batch"], row["item_code"])
		entry = {
			"item_code": row["item_code"],
			"t_warehouse": wh_raw,
			"qty": flt(row["qty"]),
			"basic_rate": flt(row["rate"]),
			"expense_account": adj_acct,
			"cost_center": cc_wh,
			"use_serial_batch_fields": 1,
		}
		if batch_id:
			entry["batch_no"] = batch_id
		items.append(entry)

	se = frappe.get_doc(
		{
			"doctype": "Stock Entry",
			"stock_entry_type": "Material Receipt",
			"purpose": "Material Receipt",
			"company": COMPANY_NAME,
			"posting_date": "2026-03-01",
			"set_posting_time": 1,
			"remarks": marker,
			"items": items,
		}
	)
	se.insert(ignore_permissions=True)
	se.submit()
	return se.name


def _ensure_purchasing_and_battery_qc() -> dict:
	"""Divisi 4 -> Divisi 5 -> Divisi 1: PO -> PR (Quarantine) -> Battery Cell QC Batch -> Transfer to Main RM."""
	wh_quarantine = warehouse_docname("Komponen Impor & Karantina QC")
	wh_raw = warehouse_docname("Bahan Baku Utama")
	cc_purch = cost_center_docname("CC-04 Purchasing")

	# 1. Purchase Order (62,450,000 IDR >= 25M -> Approved by Director SBRN)
	po_ref = "SBRN-SEED-PO-2026-001"
	po_name = frappe.db.get_value(
		"Purchase Order", {"company": COMPANY_NAME, "remarks": po_ref, "docstatus": 1}, "name"
	)
	if not po_name:
		po_dict = {
			"doctype": "Purchase Order",
			"supplier": "SUP-002",
			"company": COMPANY_NAME,
			"transaction_date": "2026-03-02",
			"schedule_date": "2026-03-10",
			"currency": "IDR",
			"conversion_rate": 1.0,
			"buying_price_list": "Standard Buying IDR",
			"price_list_currency": "IDR",
			"plc_conversion_rate": 1.0,
			"cost_center": cc_purch,
			"set_warehouse": wh_quarantine,
			"remarks": po_ref,
			"items": [
				{
					"item_code": "RM-BATT-LFP24100",
					"qty": 80,
					"rate": 720000,
					"schedule_date": "2026-03-10",
					"warehouse": wh_quarantine,
					"cost_center": cc_purch,
				},
				{
					"item_code": "RM-BMS-8S100A",
					"qty": 10,
					"rate": 485000,
					"schedule_date": "2026-03-10",
					"warehouse": wh_quarantine,
					"cost_center": cc_purch,
				},
			],
		}
		po = frappe.get_doc(po_dict)
		if frappe.get_meta("Purchase Order").has_field("workflow_state"):
			po.workflow_state = "Draft"
		po.insert(ignore_permissions=True)
		po = _apply_workflow_actions(po, ["Request Director Approval", "Approve"])
		po_name = po.name

	# 2. Purchase Receipt into Quarantine Warehouse
	lfp_batch = _ensure_batch("B-LFP24100-2026-0001", "RM-BATT-LFP24100", "2026-02-20")
	bms_batch = _ensure_batch("B-BMS8S-2026-0001", "RM-BMS-8S100A", "2026-02-20")

	pr_ref = "SBRN-SEED-PR-2026-001"
	pr_name = frappe.db.get_value(
		"Purchase Receipt", {"company": COMPANY_NAME, "remarks": pr_ref, "docstatus": 1}, "name"
	)
	if not pr_name:
		from erpnext.buying.doctype.purchase_order.purchase_order import make_purchase_receipt

		pr = make_purchase_receipt(po_name)
		pr.posting_date = "2026-03-10"
		pr.set_posting_time = 1
		pr.remarks = pr_ref
		for item in pr.items:
			item.warehouse = wh_quarantine
			item.use_serial_batch_fields = 1
			if item.item_code == "RM-BATT-LFP24100":
				item.batch_no = lfp_batch
			elif item.item_code == "RM-BMS-8S100A":
				item.batch_no = bms_batch
		pr.insert(ignore_permissions=True)
		pr.submit()
		pr_name = pr.name

	# 3. Battery Cell QC Batch (10 sample cells Grade A Matched -> Pass)
	qc_name = None
	if frappe.db.exists("DocType", "Battery Cell QC Batch"):
		qc_name = frappe.db.get_value(
			"Battery Cell QC Batch",
			{"batch_no": lfp_batch, "docstatus": 1},
			"name",
		)
		if not qc_name:
			readings = []
			for i in range(1, 11):
				readings.append(
					{
						"cell_serial": f"CATL-LFP2603-{i:03d}",
						"voltage_v": round(3.285 + (i % 3) * 0.004, 3),
						"internal_resistance_mohm": round(0.31 + (i % 3) * 0.01, 2),
						"capacity_ah": round(101.2 + (i % 4) * 0.3, 1),
						"pass_fail": "Pass",
					}
				)
			qc = frappe.get_doc(
				{
					"doctype": "Battery Cell QC Batch",
					"purchase_receipt": pr_name,
					"item_code": "RM-BATT-LFP24100",
					"batch_no": lfp_batch,
					"supplier": "SUP-002",
					"inspection_date": "2026-03-10",
					"inspector": "SB-EMP-002",
					"grade_result": "Grade A (Matched)",
					"qc_status": "Pass",
					"cells": readings,
					"remarks": "Uji sampel 10 sel LiFePO4 3.2V 100Ah lulus Grade A; siap transfer ke Bahan Baku Utama.",
				}
			)
			qc.insert(ignore_permissions=True)
			qc.submit()
			qc_name = qc.name

	# 4. Transfer passed cells & BMS from Quarantine to Main Raw Material Warehouse
	xfer_marker = "SBRN-SEED-XFER-QC-2026-001"
	xfer_name = frappe.db.get_value(
		"Stock Entry", {"company": COMPANY_NAME, "remarks": xfer_marker, "docstatus": 1}, "name"
	)
	if not xfer_name:
		xfer = frappe.get_doc(
			{
				"doctype": "Stock Entry",
				"stock_entry_type": "Material Transfer",
				"purpose": "Material Transfer",
				"company": COMPANY_NAME,
				"posting_date": "2026-03-10",
				"set_posting_time": 1,
				"remarks": xfer_marker,
				"items": [
					{
						"item_code": "RM-BATT-LFP24100",
						"s_warehouse": wh_quarantine,
						"t_warehouse": wh_raw,
						"qty": 80,
						"use_serial_batch_fields": 1,
						"batch_no": lfp_batch,
					},
					{
						"item_code": "RM-BMS-8S100A",
						"s_warehouse": wh_quarantine,
						"t_warehouse": wh_raw,
						"qty": 10,
						"use_serial_batch_fields": 1,
						"batch_no": bms_batch,
					},
				],
			}
		)
		xfer.insert(ignore_permissions=True)
		xfer.submit()
		xfer_name = xfer.name

	return {
		"purchase_order": po_name,
		"purchase_receipt": pr_name,
		"battery_qc": qc_name,
		"qc_transfer": xfer_name,
	}


def _complete_work_order(
	item_code: str,
	qty: float,
	target_warehouse: str,
	source_warehouse: str,
	wip_warehouse: str,
	planned_date: str,
	marker: str,
	serial_nos: list[str] | None = None,
	thermal_temp_c: float | None = None,
) -> str:
	"""Create, transfer materials, QC-pass, and manufacture a Work Order idempotently."""
	existing = frappe.db.get_value(
		"Work Order",
		{"company": COMPANY_NAME, "production_item": item_code, "description": marker, "docstatus": 1},
		"name",
	)
	if existing:
		return existing

	from erpnext.manufacturing.doctype.work_order.work_order import make_stock_entry

	bom_no = frappe.db.get_value(
		"BOM", {"item": item_code, "is_default": 1, "docstatus": 1}, "name"
	)
	wo = frappe.get_doc(
		{
			"doctype": "Work Order",
			"production_item": item_code,
			"bom_no": bom_no,
			"qty": flt(qty),
			"company": COMPANY_NAME,
			"wip_warehouse": wip_warehouse,
			"fg_warehouse": target_warehouse,
			"source_warehouse": source_warehouse,
			"planned_start_date": f"{planned_date} 08:00:00",
			"use_multi_level_bom": 0,
			"description": marker,
		}
	)
	wo.set_work_order_operations()
	wo.set_required_items()
	for req in wo.required_items:
		req.source_warehouse = source_warehouse

	if frappe.get_meta("Work Order").has_field("workflow_state"):
		wo.workflow_state = "Draft"
	wo.insert(ignore_permissions=True)
	wo = _apply_workflow_actions(wo, ["Release to Shop Floor"])

	# Step 1: Material Transfer for Manufacture
	transfer_dict = make_stock_entry(wo.name, "Material Transfer for Manufacture", qty=flt(qty))
	transfer_se = frappe.get_doc(transfer_dict)
	transfer_se.posting_date = planned_date
	transfer_se.set_posting_time = 1
	for row in transfer_se.items:
		row.use_serial_batch_fields = 1
		if frappe.db.get_value("Item", row.item_code, "has_batch_no") and not row.batch_no:
			batch = frappe.db.get_value("Batch", {"item": row.item_code}, "name")
			if batch:
				row.batch_no = batch
		if frappe.db.get_value("Item", row.item_code, "has_serial_no") and not row.serial_no:
			available = frappe.get_all(
				"Serial No",
				filters={
					"item_code": row.item_code,
					"warehouse": row.s_warehouse,
				},
				pluck="name",
				limit=int(row.qty),
			)
			if available:
				row.serial_no = "\n".join(available)
	transfer_se.insert(ignore_permissions=True)
	transfer_se.submit()

	# Step 2: QA/QC Gate Pass (Divisi 1)
	wo.reload()
	if frappe.get_meta("Work Order").has_field("custom_qc_gate_status"):
		wo.db_set("custom_qc_gate_status", "QC Passed", update_modified=False)
	if thermal_temp_c is not None and frappe.get_meta("Work Order").has_field("custom_thermal_test_temp_c"):
		wo.db_set("custom_thermal_test_temp_c", flt(thermal_temp_c), update_modified=False)
	wo.reload()
	wo = _apply_workflow_actions(wo, ["Submit for QC", "Pass QC"])

	# Step 3: Manufacture Finish
	mfg_dict = make_stock_entry(wo.name, "Manufacture", qty=flt(qty))
	mfg_se = frappe.get_doc(mfg_dict)
	mfg_se.posting_date = planned_date
	mfg_se.set_posting_time = 1
	for row in mfg_se.items:
		row.use_serial_batch_fields = 1
		if row.is_finished_item and serial_nos:
			row.serial_no = "\n".join(serial_nos)
		elif row.s_warehouse and frappe.db.get_value("Item", row.item_code, "has_batch_no") and not row.batch_no:
			batch = frappe.db.get_value("Batch", {"item": row.item_code}, "name")
			if batch:
				row.batch_no = batch
		elif row.s_warehouse and frappe.db.get_value("Item", row.item_code, "has_serial_no") and not row.serial_no:
			available = frappe.get_all(
				"Serial No",
				filters={"item_code": row.item_code, "warehouse": row.s_warehouse},
				pluck="name",
				limit=int(row.qty),
			)
			if available:
				row.serial_no = "\n".join(available)
	mfg_se.insert(ignore_permissions=True)
	mfg_se.submit()

	return wo.name


def _ensure_manufacturing_and_qc() -> dict:
	"""Divisi 6 & 1: Sub-Assembly Work Orders + FG Work Orders + Quality Inspection + Serial Nos."""
	wh_raw = warehouse_docname("Bahan Baku Utama")
	wh_wip = warehouse_docname("Work In Progress (WIP)")
	wh_fg = warehouse_docname("Barang Jadi (Finished Goods)")

	# Sub-Assemblies built on 2026-03-12 (stored in Bahan Baku Utama for FG consumption)
	wo_sa_batt = _complete_work_order(
		item_code="SA-BATT-24V100",
		qty=6,
		target_warehouse=wh_raw,
		source_warehouse=wh_raw,
		wip_warehouse=wh_wip,
		planned_date="2026-03-12",
		marker="SBRN-SEED-WO-SA-BATT-001",
		serial_nos=[f"SN-BATT-2603-{i:03d}" for i in range(1, 7)],
	)
	wo_sa_iot = _complete_work_order(
		item_code="SA-IOT-CTRL01",
		qty=3,
		target_warehouse=wh_raw,
		source_warehouse=wh_raw,
		wip_warehouse=wh_wip,
		planned_date="2026-03-12",
		marker="SBRN-SEED-WO-SA-IOT-001",
		serial_nos=[f"SN-IOT-2603-{i:03d}" for i in range(1, 4)],
	)
	wo_sa_cond = _complete_work_order(
		item_code="SA-COND-UNIT24",
		qty=2,
		target_warehouse=wh_raw,
		source_warehouse=wh_raw,
		wip_warehouse=wh_wip,
		planned_date="2026-03-12",
		marker="SBRN-SEED-WO-SA-COND-001",
		serial_nos=[f"SN-COND-2603-{i:03d}" for i in range(1, 3)],
	)

	# Finished Goods built on 2026-03-22
	wo_fg_cbx250 = _complete_work_order(
		item_code="FG-CBX-250M",
		qty=2,
		target_warehouse=wh_fg,
		source_warehouse=wh_raw,
		wip_warehouse=wh_wip,
		planned_date="2026-03-22",
		marker="SBRN-SEED-WO-FG-CBX250-001",
		serial_nos=["SN-CBX250-2603-001", "SN-CBX250-2603-002"],
		thermal_temp_c=-18.4,
	)
	wo_fg_crm10 = _complete_work_order(
		item_code="FG-CRM-10M3",
		qty=1,
		target_warehouse=wh_fg,
		source_warehouse=wh_raw,
		wip_warehouse=wh_wip,
		planned_date="2026-03-22",
		marker="SBRN-SEED-WO-FG-CRM10-001",
		serial_nos=["SN-CRM10-2603-001"],
		thermal_temp_c=-19.1,
	)

	# Tag IoT Device IDs on the Serial Nos
	serial_device_map = {
		"SN-CBX250-2603-001": "SB-IOT-2603-001",
		"SN-CBX250-2603-002": "SB-IOT-2603-002",
		"SN-CRM10-2603-001": "SB-IOT-2603-003",
	}
	if frappe.get_meta("Serial No").has_field("custom_iot_device_id"):
		for sn, dev_id in serial_device_map.items():
			if frappe.db.exists("Serial No", sn):
				frappe.db.set_value("Serial No", sn, "custom_iot_device_id", dev_id)

	# Quality Inspection for FG-CBX-250M Work Order
	qi_param = _ensure_qi_parameter(
		"Suhu Pull-Down 24 Jam (<= -18 C)",
		"Uji performa pull-down termal ruang pendingin selama 24 jam pada WS-QC-THERMAL.",
	)
	qi_name = frappe.db.get_value(
		"Quality Inspection",
		{"reference_type": "Work Order", "reference_name": wo_fg_cbx250, "docstatus": 1},
		"name",
	)
	if not qi_name:
		qi = frappe.get_doc(
			{
				"doctype": "Quality Inspection",
				"report_date": "2026-03-22",
				"inspection_type": "In Process",
				"reference_type": "Work Order",
				"reference_name": wo_fg_cbx250,
				"item_code": "FG-CBX-250M",
				"sample_size": 2,
				"inspected_by": frappe.session.user or "Administrator",
				"status": "Accepted",
				"readings": [
					{
						"specification": qi_param,
						"numeric": 1,
						"min_value": -25.0,
						"max_value": -18.0,
						"reading_value": "-18.4",
						"reading_1": "-18.4",
						"status": "Accepted",
					}
				],
			}
		)
		qi.insert(ignore_permissions=True)
		qi.submit()
		qi_name = qi.name

	return {
		"wo_sa": [wo_sa_batt, wo_sa_iot, wo_sa_cond],
		"wo_fg": [wo_fg_cbx250, wo_fg_crm10],
		"quality_inspection": qi_name,
	}


def _ensure_crm_and_sales() -> dict:
	"""Divisi 7: Lead -> Opportunity -> Quotation -> Sales Orders (CUST-001 & CUST-003)."""
	cc_sales = cost_center_docname("CC-07 Sales & CRM")
	tax_tpl = f"UMKM Non-PKP (0% PPN - PP 55/2022) - {COMPANY_ABBR}"

	# Lead
	lead_name = frappe.db.get_value(
		"Lead", {"email_id": "pengadaan@minabahari-brondong.coop"}, "name"
	)
	if not lead_name:
		lead = frappe.get_doc(
			{
				"doctype": "Lead",
				"first_name": "H. Ahmad Fauzi",
				"company_name": "Koperasi Nelayan Mina Bahari Brondong",
				"email_id": "pengadaan@minabahari-brondong.coop",
				"mobile_no": "+62 812-3401-8899",
				"status": "Converted",
				"customer": "CUST-001",
			}
		)
		lead.insert(ignore_permissions=True)
		lead_name = lead.name

	# Opportunity
	opp_title = "Pengadaan 2 Unit SuryaBox 250M & AMC IoT - Mina Bahari"
	opp_name = frappe.db.get_value("Opportunity", {"title": opp_title}, "name")
	if not opp_name:
		opp = frappe.get_doc(
			{
				"doctype": "Opportunity",
				"opportunity_from": "Customer",
				"party_name": "CUST-001",
				"title": opp_title,
				"company": COMPANY_NAME,
				"currency": "IDR",
				"opportunity_amount": 59800000,
				"transaction_date": "2026-03-08",
				"status": "Converted",
				"items": [
					{"item_code": "FG-CBX-250M", "qty": 2, "rate": 27500000},
					{"item_code": "SRV-AMC-IOT", "qty": 1, "rate": 4800000},
				],
			}
		)
		opp.insert(ignore_permissions=True)
		opp_name = opp.name

	# Quotation
	qt_ref = "SBRN-SEED-QT-2026-001"
	qt_name = frappe.db.get_value(
		"Quotation", {"company": COMPANY_NAME, "order_type": "Sales", "title": qt_ref, "docstatus": 1}, "name"
	)
	if not qt_name:
		qt = frappe.get_doc(
			{
				"doctype": "Quotation",
				"quotation_to": "Customer",
				"party_name": "CUST-001",
				"title": qt_ref,
				"company": COMPANY_NAME,
				"transaction_date": "2026-03-11",
				"valid_till": "2026-04-11",
				"currency": "IDR",
				"selling_price_list": "Standard Selling B2B IDR",
				"taxes_and_charges": tax_tpl,
				"items": [
					{"item_code": "FG-CBX-250M", "qty": 2, "rate": 27500000},
					{"item_code": "SRV-AMC-IOT", "qty": 1, "rate": 4800000},
				],
			}
		)
		qt.insert(ignore_permissions=True)
		qt.submit()
		qt_name = qt.name

	# Sales Order 1: CUST-001 (Rp 59.800.000)
	so1_po_no = "PO-KMB-2026-0315"
	so1_name = frappe.db.get_value(
		"Sales Order", {"company": COMPANY_NAME, "po_no": so1_po_no, "docstatus": 1}, "name"
	)
	if not so1_name:
		so1 = frappe.get_doc(
			{
				"doctype": "Sales Order",
				"customer": "CUST-001",
				"company": COMPANY_NAME,
				"transaction_date": "2026-03-15",
				"delivery_date": "2026-03-24",
				"po_no": so1_po_no,
				"currency": "IDR",
				"selling_price_list": "Standard Selling B2B IDR",
				"taxes_and_charges": tax_tpl,
				"cost_center": cc_sales,
				"items": [
					{
						"item_code": "FG-CBX-250M",
						"qty": 2,
						"rate": 27500000,
						"delivery_date": "2026-03-24",
						"warehouse": warehouse_docname("Barang Jadi (Finished Goods)"),
						"cost_center": cc_sales,
					},
					{
						"item_code": "SRV-AMC-IOT",
						"qty": 1,
						"rate": 4800000,
						"delivery_date": "2026-03-24",
						"cost_center": cc_sales,
					},
				],
			}
		)
		so_meta = frappe.get_meta("Sales Order")
		if so_meta.has_field("custom_sales_channel"):
			so1.custom_sales_channel = "B2B Koperasi Nelayan"
		if so_meta.has_field("custom_contract_ref"):
			so1.custom_contract_ref = so1_po_no
		if so_meta.has_field("custom_requires_commissioning"):
			so1.custom_requires_commissioning = 1
		so1.insert(ignore_permissions=True)
		so1.submit()
		so1_name = so1.name

	# Sales Order 2: CUST-003 (Rp 117.500.000)
	so2_po_no = "SPK-AHB-2026-0316"
	so2_name = frappe.db.get_value(
		"Sales Order", {"company": COMPANY_NAME, "po_no": so2_po_no, "docstatus": 1}, "name"
	)
	if not so2_name:
		so2 = frappe.get_doc(
			{
				"doctype": "Sales Order",
				"customer": "CUST-003",
				"company": COMPANY_NAME,
				"transaction_date": "2026-03-16",
				"delivery_date": "2026-03-24",
				"po_no": so2_po_no,
				"currency": "IDR",
				"selling_price_list": "Standard Selling B2B IDR",
				"taxes_and_charges": tax_tpl,
				"cost_center": cc_sales,
				"items": [
					{
						"item_code": "FG-CRM-10M3",
						"qty": 1,
						"rate": 105000000,
						"delivery_date": "2026-03-24",
						"warehouse": warehouse_docname("Barang Jadi (Finished Goods)"),
						"cost_center": cc_sales,
					},
					{
						"item_code": "SRV-INST-CRM",
						"qty": 1,
						"rate": 12500000,
						"delivery_date": "2026-03-24",
						"cost_center": cc_sales,
					},
				],
			}
		)
		so_meta = frappe.get_meta("Sales Order")
		if so_meta.has_field("custom_sales_channel"):
			so2.custom_sales_channel = "B2B Agribisnis"
		if so_meta.has_field("custom_contract_ref"):
			so2.custom_contract_ref = so2_po_no
		if so_meta.has_field("custom_requires_commissioning"):
			so2.custom_requires_commissioning = 1
		so2.insert(ignore_permissions=True)
		so2.submit()
		so2_name = so2.name

	return {
		"lead": lead_name,
		"opportunity": opp_name,
		"quotation": qt_name,
		"sales_order_1": so1_name,
		"sales_order_2": so2_name,
	}


def _ensure_delivery_project_commissioning(sales_info: dict) -> dict:
	"""Divisi 5 & 8: Delivery Notes, Project + Tasks & Field Commissioning Checklist."""
	from erpnext.selling.doctype.sales_order.sales_order import make_delivery_note

	wh_fg = warehouse_docname("Barang Jadi (Finished Goods)")
	cc_field = cost_center_docname("CC-08 Field & IoT Support")

	# Delivery Note 1 for CUST-001 (2x FG-CBX-250M)
	dn1_marker = "SBRN-SEED-DN-2026-001"
	dn1_name = frappe.db.get_value(
		"Delivery Note", {"company": COMPANY_NAME, "instructions": dn1_marker, "docstatus": 1}, "name"
	)
	if not dn1_name:
		dn1 = make_delivery_note(sales_info["sales_order_1"])
		dn1.posting_date = "2026-03-24"
		dn1.set_posting_time = 1
		dn1.instructions = dn1_marker
		for row in dn1.items:
			if row.item_code == "FG-CBX-250M":
				row.warehouse = wh_fg
				row.use_serial_batch_fields = 1
				row.serial_no = "SN-CBX250-2603-001\nSN-CBX250-2603-002"
		dn1.insert(ignore_permissions=True)
		dn1.submit()
		dn1_name = dn1.name

	# Delivery Note 2 for CUST-003 (1x FG-CRM-10M3)
	dn2_marker = "SBRN-SEED-DN-2026-002"
	dn2_name = frappe.db.get_value(
		"Delivery Note", {"company": COMPANY_NAME, "instructions": dn2_marker, "docstatus": 1}, "name"
	)
	if not dn2_name:
		dn2 = make_delivery_note(sales_info["sales_order_2"])
		dn2.posting_date = "2026-03-24"
		dn2.set_posting_time = 1
		dn2.instructions = dn2_marker
		for row in dn2.items:
			if row.item_code == "FG-CRM-10M3":
				row.warehouse = wh_fg
				row.use_serial_batch_fields = 1
				row.serial_no = "SN-CRM10-2603-001"
		dn2.insert(ignore_permissions=True)
		dn2.submit()
		dn2_name = dn2.name

	# Project + Tasks for CUST-003 SuryaRoom 10m3 installation
	proj_title = "PROJ-CRM-2026-001 - Instalasi SuryaRoom 10m3 PT Agro Horti Batu"
	proj_name = frappe.db.get_value("Project", {"project_name": proj_title}, "name")
	if not proj_name:
		proj = frappe.get_doc(
			{
				"doctype": "Project",
				"project_name": proj_title,
				"company": COMPANY_NAME,
				"customer": "CUST-003",
				"sales_order": sales_info["sales_order_2"],
				"cost_center": cc_field,
				"status": "Completed",
				"expected_start_date": "2026-03-20",
				"expected_end_date": "2026-03-26",
				"percent_complete_method": "Task Completion",
			}
		)
		proj.insert(ignore_permissions=True)
		proj_name = proj.name

	task_subjects = [
		"Persiapan Lantai & Perakitan Panel Cam-Lock 100mm",
		"Instalasi Array PV 2.7 kWp, Inverter MPPT 48V & Kompresor BLDC",
		"Uji Pull-Down Suhu -18C & Commissioning Telemetri IoT",
	]
	task_names = []
	for subj in task_subjects:
		t_name = frappe.db.get_value(
			"Task", {"project": proj_name, "subject": subj}, "name"
		)
		if not t_name:
			t = frappe.get_doc(
				{
					"doctype": "Task",
					"subject": subj,
					"project": proj_name,
					"company": COMPANY_NAME,
					"status": "Completed",
					"progress": 100,
					"exp_start_date": "2026-03-20",
					"exp_end_date": "2026-03-25",
				}
			)
			t.insert(ignore_permissions=True)
			t_name = t.name
		task_names.append(t_name)

	# Field Commissioning Checklist (Submitted / Accepted)
	fcc_names = []
	if frappe.db.exists("DocType", "Field Commissioning Checklist"):
		fcc_specs = [
			{
				"serial_no": "SN-CRM10-2603-001",
				"customer": "CUST-003",
				"project": proj_name,
				"sales_order": sales_info["sales_order_2"],
				"delivery_note": dn2_name,
				"site_location": "Kebun Hortikultura Bumiaji, Kota Batu, Jawa Timur",
				"solar_voc_v": 148.5,
				"pull_down_time_min": 95,
				"target_temp_c": -18.0,
				"achieved_temp_c": -18.4,
				"customer_pic_name": "Bapak Wahyu Kusuma (Manajer Kebun)",
			},
			{
				"serial_no": "SN-CBX250-2603-001",
				"customer": "CUST-001",
				"project": None,
				"sales_order": sales_info["sales_order_1"],
				"delivery_note": dn1_name,
				"site_location": "TPI Pelabuhan Perikanan Brondong, Lamongan, Jawa Timur",
				"solar_voc_v": 43.2,
				"pull_down_time_min": 82,
				"target_temp_c": -18.0,
				"achieved_temp_c": -18.6,
				"customer_pic_name": "H. Ahmad Fauzi (Ketua Koperasi)",
			},
		]
		for spec in fcc_specs:
			existing_fcc = frappe.db.get_value(
				"Field Commissioning Checklist",
				{"serial_no": spec["serial_no"], "docstatus": 1},
				"name",
			)
			if existing_fcc:
				fcc_names.append(existing_fcc)
				continue

			fcc = frappe.get_doc(
				{
					"doctype": "Field Commissioning Checklist",
					"project": spec["project"],
					"sales_order": spec["sales_order"],
					"delivery_note": spec["delivery_note"],
					"customer": spec["customer"],
					"site_location": spec["site_location"],
					"lead_engineer": "SB-EMP-015",
					"commissioning_date": "2026-03-24",
					"serial_no": spec["serial_no"],
					"solar_voc_v": spec["solar_voc_v"],
					"pull_down_time_min": spec["pull_down_time_min"],
					"target_temp_c": spec["target_temp_c"],
					"achieved_temp_c": spec["achieved_temp_c"],
					"iot_online_verified": 1,
					"customer_pic_name": spec["customer_pic_name"],
					"sign_off_status": "Draft",
					"checklist_items": [
						{
							"check_category": "Struktur & Insulasi",
							"parameter_name": "Kerapatan Gasket Pintu & Cam-Lock",
							"standard_value": "Kedap Udara / Nol Kondensasi",
							"measured_value": "Lulus Inspeksi Visual",
							"passed": 1,
						},
						{
							"check_category": "Solar PV & MPPT",
							"parameter_name": "Tegangan Open-Circuit PV (Voc)",
							"standard_value": ">= 40 V DC",
							"measured_value": f"{spec['solar_voc_v']} V DC",
							"passed": 1,
						},
						{
							"check_category": "Baterai & BMS",
							"parameter_name": "Tegangan Pack & Balance Sel LiFePO4",
							"standard_value": "Delta Sel <= 15 mV",
							"measured_value": "Delta Sel 6 mV (Normal)",
							"passed": 1,
						},
						{
							"check_category": "Sistem Refrigerasi",
							"parameter_name": "Suhu Pull-Down Target",
							"standard_value": f"<= {spec['target_temp_c']} C",
							"measured_value": f"{spec['achieved_temp_c']} C ({spec['pull_down_time_min']} min)",
							"passed": 1,
						},
						{
							"check_category": "IoT & Sensor",
							"parameter_name": "Heartbeat LoRa/4G & Akurasi PT100",
							"standard_value": "Online < 60 detik",
							"measured_value": "Online 18 detik, Deviasi 0.1 C",
							"passed": 1,
						},
					],
					"notes": "Serah terima commissioning berjalan lancar dan diverifikasi oleh PIC pelanggan.",
				}
			)
			fcc.insert(ignore_permissions=True)
			fcc = _apply_workflow_actions(fcc, ["Submit for Sign-off", "Accept Handover"])
			fcc_names.append(fcc.name)

	return {
		"delivery_note_1": dn1_name,
		"delivery_note_2": dn2_name,
		"project": proj_name,
		"tasks": task_names,
		"commissioning_checklists": fcc_names,
	}


def _ensure_telemetry_and_support() -> dict:
	"""Divisi 8: Cold Chain Telemetry Logs (Normal/Warning/Critical) + Issue + Maintenance Visit."""
	issue_subj = "Door Open & Compressor Fault Alert - SN-CBX250-2603-001"
	issue_name = frappe.db.get_value("Issue", {"subject": issue_subj}, "name")
	if not issue_name:
		issue = frappe.get_doc(
			{
				"doctype": "Issue",
				"subject": issue_subj,
				"customer": "CUST-001",
				"status": "Closed",
				"priority": "High",
				"opening_date": "2026-03-28",
				"description": (
					"Peringatan telemetri Critical pada unit SN-CBX250-2603-001 di Brondong: "
					"suhu naik ke -4.2 C, SoC baterai 18%, status kompresor Fault. "
					"Ditindaklanjuti oleh SB-EMP-016 (Arifin Hidayatullah)."
				),
				"resolution_details": "Pintu cold box dirapatkan ulang, konektor MC4 dibersihkan, dan restart BMS selesai.",
			}
		)
		issue.insert(ignore_permissions=True)
		issue_name = issue.name

	logs_created = []
	critical_log_name = None
	if frappe.db.exists("DocType", "Cold Chain Telemetry Log"):
		telemetry_samples = [
			{
				"serial_no": "SN-CRM10-2603-001",
				"device_id": "SB-IOT-2603-003",
				"logged_at": "2026-03-28 08:00:00",
				"chamber_temp_c": -18.4,
				"ambient_temp_c": 24.5,
				"battery_soc_pct": 92.0,
				"solar_watt": 1850.0,
				"compressor_status": "Running",
				"gps_coords": "-7.8671,112.5239",
				"linked_issue": None,
				"remarks": "Operasi normal kebun hortikultura Batu.",
			},
			{
				"serial_no": "SN-CBX250-2603-002",
				"device_id": "SB-IOT-2603-002",
				"logged_at": "2026-03-28 09:30:00",
				"chamber_temp_c": -12.5,
				"ambient_temp_c": 32.1,
				"battery_soc_pct": 32.0,
				"solar_watt": 180.0,
				"compressor_status": "Running",
				"gps_coords": "-6.8856,112.2814",
				"linked_issue": None,
				"remarks": "Cuaca mendung di pesisir Brondong; baterai pada level Warning.",
			},
			{
				"serial_no": "SN-CBX250-2603-001",
				"device_id": "SB-IOT-2603-001",
				"logged_at": "2026-03-28 11:15:00",
				"chamber_temp_c": -4.2,
				"ambient_temp_c": 33.4,
				"battery_soc_pct": 18.0,
				"solar_watt": 45.0,
				"compressor_status": "Fault",
				"gps_coords": "-6.8842,112.2801",
				"linked_issue": issue_name,
				"remarks": "Door Open Alert & Compressor Fault — memicu tiket Issue dan Maintenance Visit.",
			},
			{
				"serial_no": "SN-CBX250-2603-001",
				"device_id": "SB-IOT-2603-001",
				"logged_at": "2026-03-28 15:45:00",
				"chamber_temp_c": -18.1,
				"ambient_temp_c": 30.2,
				"battery_soc_pct": 88.0,
				"solar_watt": 260.0,
				"compressor_status": "Running",
				"gps_coords": "-6.8842,112.2801",
				"linked_issue": issue_name,
				"remarks": "Pemulihan suhu normal pasca kunjungan teknisi lapangan.",
			},
		]
		for sample in telemetry_samples:
			existing_log = frappe.db.get_value(
				"Cold Chain Telemetry Log",
				{"device_id": sample["device_id"], "logged_at": sample["logged_at"]},
				"name",
			)
			if existing_log:
				logs_created.append(existing_log)
				if sample["compressor_status"] == "Fault":
					critical_log_name = existing_log
				continue

			log_doc = frappe.get_doc({"doctype": "Cold Chain Telemetry Log", **sample})
			log_doc.insert(ignore_permissions=True)
			logs_created.append(log_doc.name)
			if sample["compressor_status"] == "Fault":
				critical_log_name = log_doc.name

	# Maintenance Visit linked to Critical Telemetry Log
	mv_filter = {"customer": "CUST-001", "mntc_date": "2026-03-28", "docstatus": 1}
	mv_name = frappe.db.get_value("Maintenance Visit", mv_filter, "name")
	if not mv_name:
		mv_dict = {
			"doctype": "Maintenance Visit",
			"customer": "CUST-001",
			"company": COMPANY_NAME,
			"mntc_date": "2026-03-28",
			"mntc_time": "13:30:00",
			"maintenance_type": "Unscheduled",
			"completion_status": "Fully Completed",
			"purposes": [
				{
					"item_code": "FG-CBX-250M",
					"serial_no": "SN-CBX250-2603-001",
					"service_person": None,
					"work_done": "Penyetelan engsel pintu box, pembersihan konektor MC4 & reset proteksi BMS.",
					"description": "Tindak lanjut alert Critical suhu -4.2C.",
				}
			],
		}
		mv_meta = frappe.get_meta("Maintenance Visit")
		if mv_meta.has_field("custom_related_telemetry_log") and critical_log_name:
			mv_dict["custom_related_telemetry_log"] = critical_log_name
		if mv_meta.has_field("custom_field_engineer"):
			mv_dict["custom_field_engineer"] = "SB-EMP-016"
		mv = frappe.get_doc(mv_dict)
		mv.insert(ignore_permissions=True)
		mv.submit()
		mv_name = mv.name

	return {
		"issue": issue_name,
		"telemetry_logs": logs_created,
		"maintenance_visit": mv_name,
	}


def _ensure_invoicing_payments_and_tax(sales_info: dict) -> dict:
	"""Divisi 3: Sales Invoices, Payment Entries & UMKM Tax Monthly Summary (Maret 2026)."""
	from erpnext.accounts.doctype.payment_entry.payment_entry import get_payment_entry
	from erpnext.selling.doctype.sales_order.sales_order import make_sales_invoice

	debit_to = account_docname("1130", "Piutang Usaha (Accounts Receivable)")
	bank_bca = account_docname("1120", "Bank BCA Operasional (IDR)")
	tax_tpl = f"UMKM Non-PKP (0% PPN - PP 55/2022) - {COMPANY_ABBR}"

	# Ensure UMKM Tax Monthly Summary draft exists or create after invoices
	si1_marker = "SBRN-SEED-SI-2026-001"
	si1_name = frappe.db.get_value(
		"Sales Invoice", {"company": COMPANY_NAME, "remarks": si1_marker, "docstatus": 1}, "name"
	)
	if not si1_name:
		si1 = make_sales_invoice(sales_info["sales_order_1"])
		si1.posting_date = "2026-03-31"
		si1.set_posting_time = 1
		si1.due_date = "2026-04-30"
		si1.debit_to = debit_to
		si1.taxes_and_charges = tax_tpl
		si1.update_stock = 0
		si1.remarks = si1_marker
		si1.insert(ignore_permissions=True)
		si1.submit()
		si1_name = si1.name

	si2_marker = "SBRN-SEED-SI-2026-002"
	si2_name = frappe.db.get_value(
		"Sales Invoice", {"company": COMPANY_NAME, "remarks": si2_marker, "docstatus": 1}, "name"
	)
	if not si2_name:
		si2 = make_sales_invoice(sales_info["sales_order_2"])
		si2.posting_date = "2026-03-31"
		si2.set_posting_time = 1
		si2.due_date = "2026-04-30"
		si2.debit_to = debit_to
		si2.taxes_and_charges = tax_tpl
		si2.update_stock = 0
		si2.remarks = si2_marker
		si2.insert(ignore_permissions=True)
		si2.submit()
		si2_name = si2.name

	# Payment Entry 1: Full payment for CUST-001 (Rp 59.800.000)
	pe1_ref = "BCA-TRN-20260331-001"
	pe1_name = frappe.db.get_value(
		"Payment Entry", {"company": COMPANY_NAME, "reference_no": pe1_ref, "docstatus": 1}, "name"
	)
	if not pe1_name:
		pe1 = get_payment_entry("Sales Invoice", si1_name, bank_account=bank_bca)
		pe1.posting_date = "2026-03-31"
		pe1.mode_of_payment = "Transfer Bank BCA"
		pe1.reference_no = pe1_ref
		pe1.reference_date = "2026-03-31"
		pe1.insert(ignore_permissions=True)
		pe1.submit()
		pe1_name = pe1.name

	# Payment Entry 2: 30% DP payment for CUST-003 (Rp 35.250.000)
	pe2_ref = "BCA-TRN-20260331-002"
	pe2_name = frappe.db.get_value(
		"Payment Entry", {"company": COMPANY_NAME, "reference_no": pe2_ref, "docstatus": 1}, "name"
	)
	if not pe2_name:
		pe2 = get_payment_entry("Sales Invoice", si2_name, party_amount=35250000, bank_account=bank_bca)
		pe2.posting_date = "2026-03-31"
		pe2.mode_of_payment = "Transfer Bank BCA"
		pe2.reference_no = pe2_ref
		pe2.reference_date = "2026-03-31"
		pe2.insert(ignore_permissions=True)
		pe2.submit()
		pe2_name = pe2.name

	# UMKM Tax Monthly Summary (03-Maret 2026)
	tax_doc_name = None
	if frappe.db.exists("DocType", "UMKM Tax Monthly Summary"):
		tax_doc_name = frappe.db.get_value(
			"UMKM Tax Monthly Summary",
			{
				"company": COMPANY_NAME,
				"fiscal_year": FISCAL_YEAR,
				"month": "03-Maret",
				"docstatus": 1,
			},
			"name",
		)
		if not tax_doc_name:
			# Check if a draft exists first
			draft_name = frappe.db.get_value(
				"UMKM Tax Monthly Summary",
				{
					"company": COMPANY_NAME,
					"fiscal_year": FISCAL_YEAR,
					"month": "03-Maret",
					"docstatus": 0,
				},
				"name",
			)
			if draft_name:
				tax_doc = frappe.get_doc("UMKM Tax Monthly Summary", draft_name)
			else:
				tax_doc = frappe.get_doc(
					{
						"doctype": "UMKM Tax Monthly Summary",
						"company": COMPANY_NAME,
						"fiscal_year": FISCAL_YEAR,
						"month": "03-Maret",
						"tax_regime": "PP 55/2022 Final 0.5% (Non-PKP)",
					}
				)
			tax_doc.pph_21_idr = 2950000
			tax_doc.pph_23_idr = 346000
			tax_doc.ntpn_number = "2604051189402317"
			tax_doc.payment_date = "2026-04-10"
			tax_doc.status = "Paid & Reported"
			tax_doc.notes = (
				"Rekap pajak Maret 2026: Omzet Bruto Rp 177.300.000 (CUST-001 + CUST-003), "
				"PPh Final UMKM 0.5% Rp 886.500, PPh 23 Jasa 2% Rp 346.000, PPh 21 TER Rp 2.950.000."
			)
			if tax_doc.is_new():
				tax_doc.insert(ignore_permissions=True)
			else:
				tax_doc.save(ignore_permissions=True)
			tax_doc.submit()
			tax_doc_name = tax_doc.name

	return {
		"sales_invoices": [si1_name, si2_name],
		"payment_entries": [pe1_name, pe2_name],
		"umkm_tax_summary": tax_doc_name,
	}


def seed_transactions(force: bool = False) -> dict:
	"""Seed end-to-end sample transactions across all 8 divisions idempotently."""
	opening_se = _ensure_opening_stock()
	purchasing = _ensure_purchasing_and_battery_qc()
	manufacturing = _ensure_manufacturing_and_qc()
	sales = _ensure_crm_and_sales()
	delivery_field = _ensure_delivery_project_commissioning(sales)
	telemetry_support = _ensure_telemetry_and_support()
	finance_tax = _ensure_invoicing_payments_and_tax(sales)

	return {
		"opening_stock_entry": opening_se,
		"purchasing": purchasing,
		"manufacturing": manufacturing,
		"sales": sales,
		"delivery_field": delivery_field,
		"telemetry_support": telemetry_support,
		"finance_tax": finance_tax,
	}
