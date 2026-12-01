import frappe
from frappe import _
from frappe.utils import flt


def validate_work_order_qc_gate(doc, method=None):
	"""Enforce Work Order QC Gate before a Work Order can be marked Completed."""
	if not doc.get("custom_qc_gate_status"):
		doc.custom_qc_gate_status = "Pending QC"

	if doc.docstatus != 1:
		return

	is_completing = doc.status == "Completed" or (
		flt(doc.qty) > 0 and flt(doc.produced_qty) >= flt(doc.qty)
	)
	if is_completing and doc.custom_qc_gate_status != "QC Passed":
		frappe.throw(
			_(
				"Work Order QC Gate: Work Order {0} ({1}) tidak dapat diselesaikan sebelum "
				"'Status QC Gate Produksi' berstatus 'QC Passed' (saat ini: {2})."
			).format(doc.name, doc.production_item, doc.custom_qc_gate_status)
		)

	if (
		doc.custom_qc_gate_status == "QC Passed"
		and (doc.production_item or "").startswith("FG-CBX-")
		and doc.get("custom_thermal_test_temp_c") is not None
		and flt(doc.custom_thermal_test_temp_c) != 0
		and flt(doc.custom_thermal_test_temp_c) > -10.0
	):
		frappe.throw(
			_(
				"Suhu uji burn-in ({0}°C) untuk {1} belum memenuhi standar freezer (<= -10.0°C)."
			).format(doc.custom_thermal_test_temp_c, doc.production_item)
		)


def on_work_order_submit(doc, method=None):
	"""Initialize custom_qc_gate_status to Pending QC on Work Order submission."""
	if not doc.get("custom_qc_gate_status"):
		doc.db_set("custom_qc_gate_status", "Pending QC", update_modified=False)
