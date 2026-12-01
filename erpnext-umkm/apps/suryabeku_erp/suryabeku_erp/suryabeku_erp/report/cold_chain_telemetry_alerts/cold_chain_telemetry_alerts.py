import frappe
from frappe import _


def execute(filters=None):
	filters = filters or {}
	columns = get_columns()
	data = get_data(filters)
	chart = get_chart(data)
	return columns, data, None, chart


def get_columns():
	return [
		{"fieldname": "logged_at", "label": _("Waktu"), "fieldtype": "Datetime", "width": 155},
		{"fieldname": "serial_no", "label": _("Serial No"), "fieldtype": "Link", "options": "Serial No", "width": 150},
		{"fieldname": "item_code", "label": _("Produk"), "fieldtype": "Link", "options": "Item", "width": 135},
		{"fieldname": "customer", "label": _("Pelanggan"), "fieldtype": "Link", "options": "Customer", "width": 175},
		{"fieldname": "device_id", "label": _("Device ID"), "fieldtype": "Data", "width": 135},
		{"fieldname": "chamber_temp_c", "label": _("Suhu Ruang (°C)"), "fieldtype": "Float", "precision": 2, "width": 120},
		{"fieldname": "battery_soc_pct", "label": _("SoC Baterai (%)"), "fieldtype": "Percent", "width": 120},
		{"fieldname": "solar_watt", "label": _("Solar (W)"), "fieldtype": "Float", "precision": 1, "width": 95},
		{"fieldname": "compressor_status", "label": _("Status Kompresor"), "fieldtype": "Data", "width": 125},
		{"fieldname": "alert_level", "label": _("Alert Level"), "fieldtype": "Data", "width": 105},
		{"fieldname": "linked_issue", "label": _("Tiket Issue"), "fieldtype": "Link", "options": "Issue", "width": 140},
	]


def get_data(filters):
	conditions = ["1=1"]
	values = {}

	if filters.get("from_date"):
		conditions.append("DATE(logged_at) >= %(from_date)s")
		values["from_date"] = filters["from_date"]
	if filters.get("to_date"):
		conditions.append("DATE(logged_at) <= %(to_date)s")
		values["to_date"] = filters["to_date"]
	if filters.get("customer"):
		conditions.append("customer = %(customer)s")
		values["customer"] = filters["customer"]
	if filters.get("alert_level"):
		conditions.append("alert_level = %(alert_level)s")
		values["alert_level"] = filters["alert_level"]

	where_clause = " AND ".join(conditions)
	return frappe.db.sql(
		f"""
		SELECT
			logged_at,
			serial_no,
			item_code,
			customer,
			device_id,
			chamber_temp_c,
			battery_soc_pct,
			solar_watt,
			compressor_status,
			alert_level,
			linked_issue
		FROM `tabCold Chain Telemetry Log`
		WHERE {where_clause}
		ORDER BY logged_at DESC
		""",
		values,
		as_dict=True,
	)


def get_chart(data):
	if not data:
		return None
	counts = {"Normal": 0, "Warning": 0, "Critical": 0}
	for row in data:
		level = row.get("alert_level") or "Normal"
		counts[level] = counts.get(level, 0) + 1
	return {
		"data": {
			"labels": ["Normal", "Warning", "Critical"],
			"datasets": [
				{
					"name": _("Jumlah Log"),
					"values": [counts["Normal"], counts["Warning"], counts["Critical"]],
				}
			],
		},
		"type": "donut",
	}
