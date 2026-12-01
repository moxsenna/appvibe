import frappe
from frappe import _
from frappe.utils import flt

from suryabeku_erp.suryabeku_erp.doctype.umkm_tax_monthly_summary.umkm_tax_monthly_summary import (
	_get_month_date_range,
)


def execute(filters=None):
	filters = filters or {}
	columns = get_columns()
	data = get_data(filters)
	chart = get_chart(data)
	return columns, data, None, chart


def get_columns():
	return [
		{"fieldname": "month", "label": _("Bulan"), "fieldtype": "Data", "width": 120},
		{"fieldname": "gross_revenue_idr", "label": _("Omzet Bruto (IDR)"), "fieldtype": "Currency", "width": 160},
		{"fieldname": "cogs_idr", "label": _("HPP / COGS (IDR)"), "fieldtype": "Currency", "width": 150},
		{"fieldname": "gross_profit_idr", "label": _("Laba Kotor (IDR)"), "fieldtype": "Currency", "width": 150},
		{"fieldname": "margin_pct", "label": _("Margin (%)"), "fieldtype": "Percent", "width": 100},
		{"fieldname": "tax_regime", "label": _("Rezim Pajak"), "fieldtype": "Data", "width": 190},
		{"fieldname": "pph_final_05_idr", "label": _("PPh Final 0.5%"), "fieldtype": "Currency", "width": 135},
		{"fieldname": "ppn_net_idr", "label": _("PPN Net"), "fieldtype": "Currency", "width": 130},
		{"fieldname": "pph_21_23_idr", "label": _("PPh 21+23"), "fieldtype": "Currency", "width": 130},
		{"fieldname": "total_tax_payable_idr", "label": _("Total Pajak"), "fieldtype": "Currency", "width": 145},
		{"fieldname": "ntpn_number", "label": _("NTPN"), "fieldtype": "Data", "width": 145},
		{"fieldname": "status", "label": _("Status"), "fieldtype": "Data", "width": 120},
	]


def _get_monthly_cogs(company, fiscal_year, month):
	start_date, end_date = _get_month_date_range(fiscal_year, month)
	gl_cogs = frappe.db.sql(
		"""
		SELECT COALESCE(SUM(gle.debit - gle.credit), 0)
		FROM `tabGL Entry` gle
		INNER JOIN `tabAccount` acc ON acc.name = gle.account
		WHERE gle.is_cancelled = 0
			AND gle.company = %s
			AND gle.posting_date BETWEEN %s AND %s
			AND acc.account_type = 'Cost of Goods Sold'
		""",
		(company, start_date, end_date),
	)
	cogs = flt(gl_cogs[0][0]) if gl_cogs else 0.0
	if cogs > 0:
		return cogs

	sii_cogs = frappe.db.sql(
		"""
		SELECT COALESCE(SUM(sii.incoming_rate * sii.qty), 0)
		FROM `tabSales Invoice Item` sii
		INNER JOIN `tabSales Invoice` si ON si.name = sii.parent
		WHERE si.docstatus = 1
			AND si.company = %s
			AND si.posting_date BETWEEN %s AND %s
		""",
		(company, start_date, end_date),
	)
	return flt(sii_cogs[0][0]) if sii_cogs else 0.0


def get_data(filters):
	conditions = ["docstatus != 2"]
	values = {}

	if filters.get("company"):
		conditions.append("company = %(company)s")
		values["company"] = filters["company"]
	if filters.get("fiscal_year"):
		conditions.append("fiscal_year = %(fiscal_year)s")
		values["fiscal_year"] = filters["fiscal_year"]
	if filters.get("month"):
		conditions.append("month = %(month)s")
		values["month"] = filters["month"]

	where_clause = " AND ".join(conditions)
	rows = frappe.db.sql(
		f"""
		SELECT
			name,
			company,
			fiscal_year,
			month,
			tax_regime,
			gross_revenue_idr,
			ppn_output_idr,
			ppn_input_idr,
			pph_final_05_idr,
			pph_21_idr,
			pph_23_idr,
			total_tax_payable_idr,
			ntpn_number,
			status
		FROM `tabUMKM Tax Monthly Summary`
		WHERE {where_clause}
		ORDER BY fiscal_year ASC, month ASC
		""",
		values,
		as_dict=True,
	)

	result = []
	for row in rows:
		gross_rev = flt(row.gross_revenue_idr)
		cogs = _get_monthly_cogs(row.company, row.fiscal_year, row.month)
		gross_profit = gross_rev - cogs
		margin_pct = round((gross_profit / gross_rev) * 100.0, 2) if gross_rev > 0 else 0.0
		ppn_net = max(0.0, flt(row.ppn_output_idr) - flt(row.ppn_input_idr))
		pph_21_23 = flt(row.pph_21_idr) + flt(row.pph_23_idr)

		result.append(
			{
				"month": row.month,
				"gross_revenue_idr": gross_rev,
				"cogs_idr": cogs,
				"gross_profit_idr": gross_profit,
				"margin_pct": margin_pct,
				"tax_regime": row.tax_regime,
				"pph_final_05_idr": flt(row.pph_final_05_idr),
				"ppn_net_idr": ppn_net,
				"pph_21_23_idr": pph_21_23,
				"total_tax_payable_idr": flt(row.total_tax_payable_idr),
				"ntpn_number": row.ntpn_number or "-",
				"status": row.status,
			}
		)
	return result


def get_chart(data):
	if not data:
		return None
	return {
		"data": {
			"labels": [d["month"] for d in data],
			"datasets": [
				{"name": _("Omzet Bruto"), "values": [d["gross_revenue_idr"] for d in data]},
				{"name": _("Laba Kotor"), "values": [d["gross_profit_idr"] for d in data]},
				{"name": _("Total Pajak"), "values": [d["total_tax_payable_idr"] for d in data]},
			],
		},
		"type": "bar",
	}
