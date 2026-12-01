import frappe
from frappe import _
from frappe.utils import cint, flt


def execute(filters=None):
	filters = filters or {}
	columns = get_columns()
	data = get_data(filters)
	return columns, data


def get_columns():
	return [
		{
			"fieldname": "name",
			"label": _("Dokumen Commissioning"),
			"fieldtype": "Link",
			"options": "Field Commissioning Checklist",
			"width": 175,
		},
		{"fieldname": "project", "label": _("Proyek"), "fieldtype": "Link", "options": "Project", "width": 150},
		{"fieldname": "customer", "label": _("Pelanggan"), "fieldtype": "Link", "options": "Customer", "width": 175},
		{"fieldname": "serial_no", "label": _("Serial No"), "fieldtype": "Link", "options": "Serial No", "width": 155},
		{"fieldname": "commissioning_date", "label": _("Tanggal Commissioning"), "fieldtype": "Date", "width": 135},
		{"fieldname": "target_temp_c", "label": _("Target Suhu (°C)"), "fieldtype": "Float", "precision": 2, "width": 115},
		{"fieldname": "achieved_temp_c", "label": _("Suhu Tercapai (°C)"), "fieldtype": "Float", "precision": 2, "width": 120},
		{"fieldname": "pull_down_time_min", "label": _("Pull-Down (Min)"), "fieldtype": "Int", "width": 115},
		{"fieldname": "iot_online_verified", "label": _("IoT Online"), "fieldtype": "Check", "width": 95},
		{"fieldname": "warranty_expiry_date", "label": _("Akhir Garansi"), "fieldtype": "Date", "width": 120},
		{"fieldname": "sign_off_status", "label": _("Status"), "fieldtype": "Data", "width": 135},
	]


def get_data(filters):
	conditions = ["fcc.docstatus != 2"]
	values = {}

	if filters.get("from_date"):
		conditions.append("fcc.commissioning_date >= %(from_date)s")
		values["from_date"] = filters["from_date"]
	if filters.get("to_date"):
		conditions.append("fcc.commissioning_date <= %(to_date)s")
		values["to_date"] = filters["to_date"]
	if filters.get("customer"):
		conditions.append("fcc.customer = %(customer)s")
		values["customer"] = filters["customer"]
	if filters.get("sign_off_status"):
		conditions.append("fcc.sign_off_status = %(sign_off_status)s")
		values["sign_off_status"] = filters["sign_off_status"]

	where_clause = " AND ".join(conditions)
	rows = frappe.db.sql(
		f"""
		SELECT
			fcc.name,
			fcc.project,
			fcc.customer,
			fcc.serial_no,
			fcc.commissioning_date,
			fcc.target_temp_c,
			fcc.achieved_temp_c,
			fcc.pull_down_time_min,
			fcc.iot_online_verified,
			sn.warranty_expiry_date,
			fcc.sign_off_status
		FROM `tabField Commissioning Checklist` fcc
		LEFT JOIN `tabSerial No` sn ON sn.name = fcc.serial_no
		WHERE {where_clause}
		ORDER BY fcc.commissioning_date DESC
		""",
		values,
		as_dict=True,
	)

	for row in rows:
		row["target_temp_c"] = flt(row.target_temp_c)
		row["achieved_temp_c"] = flt(row.achieved_temp_c)
		row["pull_down_time_min"] = cint(row.pull_down_time_min)
		row["iot_online_verified"] = cint(row.iot_online_verified)
	return rows
