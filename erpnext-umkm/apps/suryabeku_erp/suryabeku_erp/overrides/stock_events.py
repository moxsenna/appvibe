import frappe
from frappe import _
from frappe.utils import cint

QUARANTINE_WAREHOUSE_KEYWORDS = ("karantina", "quarantine", "transit")


def _is_quarantine_warehouse(warehouse_name):
	if not warehouse_name:
		return False
	lowered = warehouse_name.lower()
	if any(kw in lowered for kw in QUARANTINE_WAREHOUSE_KEYWORDS):
		return True
	wh_type = frappe.db.get_value("Warehouse", warehouse_name, "warehouse_type") or ""
	return any(kw in wh_type.lower() for kw in QUARANTINE_WAREHOUSE_KEYWORDS)


def _get_item_batches(item_row):
	batches = []
	if getattr(item_row, "batch_no", None):
		batches.append(item_row.batch_no)
	bundle = getattr(item_row, "serial_and_batch_bundle", None)
	if bundle and frappe.db.exists("DocType", "Serial and Batch Entry"):
		entries = frappe.get_all(
			"Serial and Batch Entry",
			filters={"parent": bundle, "batch_no": ["is", "set"]},
			pluck="batch_no",
		)
		for batch_no in entries:
			if batch_no and batch_no not in batches:
				batches.append(batch_no)
	return batches


def on_purchase_receipt_submit(doc, method=None):
	"""Validate LiFePO4 battery cell QC gate on Purchase Receipt submission."""
	if not frappe.db.exists("DocType", "Battery Cell QC Batch"):
		return

	for item in doc.get("items") or []:
		requires_qc = cint(frappe.db.get_value("Item", item.item_code, "custom_requires_cell_qc"))
		if not requires_qc:
			continue

		batches = _get_item_batches(item)
		if _is_quarantine_warehouse(item.warehouse):
			frappe.msgprint(
				_(
					"Item {0} diterima ke gudang karantina ({1}). Harap lengkapi dan submit "
					"Battery Cell QC Batch sebelum transfer ke Bahan Baku Utama."
				).format(item.item_code, item.warehouse),
				title=_("LiFePO4 QC Required"),
				indicator="orange",
			)
			continue

		if not batches:
			frappe.throw(
				_(
					"Item {0} wajib memiliki Nomor Batch dan Battery Cell QC Batch berstatus Pass "
					"sebelum masuk ke gudang {1}."
				).format(item.item_code, item.warehouse)
			)

		for batch_no in batches:
			qc_passed = frappe.db.exists(
				"Battery Cell QC Batch",
				{
					"batch_no": batch_no,
					"qc_status": "Pass",
					"docstatus": 1,
				},
			)
			if not qc_passed:
				frappe.throw(
					_(
						"Batch {0} ({1}) belum memiliki Battery Cell QC Batch yang disubmit dengan "
						"status 'Pass'. Terima ke gudang karantina terlebih dahulu atau selesaikan QC."
					).format(batch_no, item.item_code)
				)
