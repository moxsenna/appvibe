import frappe
from frappe import _
from frappe.utils import flt


def execute(filters=None):
	filters = filters or {}
	columns = get_columns()
	data = get_data(filters)
	return columns, data


def get_columns():
	return [
		{"fieldname": "work_order", "label": _("Work Order"), "fieldtype": "Link", "options": "Work Order", "width": 165},
		{"fieldname": "production_item", "label": _("Item Produksi"), "fieldtype": "Link", "options": "Item", "width": 150},
		{"fieldname": "bom_no", "label": _("BOM"), "fieldtype": "Link", "options": "BOM", "width": 185},
		{"fieldname": "qty", "label": _("Qty Rencana"), "fieldtype": "Float", "precision": 2, "width": 105},
		{"fieldname": "produced_qty", "label": _("Qty Selesai"), "fieldtype": "Float", "precision": 2, "width": 105},
		{"fieldname": "bom_material_cost_idr", "label": _("Biaya Material BOM (IDR)"), "fieldtype": "Currency", "width": 175},
		{"fieldname": "bom_operating_cost_idr", "label": _("Biaya Operasi (IDR)"), "fieldtype": "Currency", "width": 160},
		{"fieldname": "unit_hpp_idr", "label": _("Total HPP Unit (IDR)"), "fieldtype": "Currency", "width": 165},
		{"fieldname": "custom_qc_gate_status", "label": _("Status QC Gate"), "fieldtype": "Data", "width": 135},
	]


def get_data(filters):
	conditions = ["wo.docstatus != 2"]
	values = {}

	if filters.get("company"):
		conditions.append("wo.company = %(company)s")
		values["company"] = filters["company"]
	if filters.get("status"):
		conditions.append("wo.status = %(status)s")
		values["status"] = filters["status"]
	if filters.get("production_item"):
		conditions.append("wo.production_item = %(production_item)s")
		values["production_item"] = filters["production_item"]

	where_clause = " AND ".join(conditions)
	rows = frappe.db.sql(
		f"""
		SELECT
			wo.name AS work_order,
			wo.production_item,
			wo.bom_no,
			wo.qty,
			wo.produced_qty,
			wo.planned_operating_cost,
			wo.actual_operating_cost,
			wo.custom_qc_gate_status,
			COALESCE(bom.raw_material_cost, 0) AS bom_rm_cost,
			COALESCE(bom.operating_cost, 0) AS bom_op_cost,
			COALESCE(bom.total_cost, 0) AS bom_total_cost,
			COALESCE(bom.quantity, 1) AS bom_qty
		FROM `tabWork Order` wo
		LEFT JOIN `tabBOM` bom ON bom.name = wo.bom_no
		WHERE {where_clause}
		ORDER BY wo.creation DESC
		""",
		values,
		as_dict=True,
	)

	result = []
	for row in rows:
		bom_qty = flt(row.bom_qty) or 1.0
		unit_rm = flt(row.bom_rm_cost) / bom_qty
		unit_op = (flt(row.bom_op_cost) / bom_qty) or (flt(row.planned_operating_cost) / (flt(row.qty) or 1.0))
		unit_hpp = (flt(row.bom_total_cost) / bom_qty) if flt(row.bom_total_cost) > 0 else (unit_rm + unit_op)

		result.append(
			{
				"work_order": row.work_order,
				"production_item": row.production_item,
				"bom_no": row.bom_no,
				"qty": flt(row.qty),
				"produced_qty": flt(row.produced_qty),
				"bom_material_cost_idr": unit_rm * flt(row.qty),
				"bom_operating_cost_idr": unit_op * flt(row.qty),
				"unit_hpp_idr": unit_hpp,
				"custom_qc_gate_status": row.custom_qc_gate_status or "Pending QC",
			}
		)
	return result
