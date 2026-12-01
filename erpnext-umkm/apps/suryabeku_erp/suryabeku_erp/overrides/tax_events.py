import frappe
from frappe import _
from frappe.utils import flt, getdate

MONTH_LABELS = [
	"01-Januari",
	"02-Februari",
	"03-Maret",
	"04-April",
	"05-Mei",
	"06-Juni",
	"07-Juli",
	"08-Agustus",
	"09-September",
	"10-Oktober",
	"11-November",
	"12-Desember",
]


def _resolve_fiscal_year(company, posting_date):
	fy = frappe.db.sql(
		"""
		SELECT fy.name, fy.year_start_date, fy.year_end_date
		FROM `tabFiscal Year` fy
		LEFT JOIN `tabFiscal Year Company` fyc ON fyc.parent = fy.name
		WHERE fy.disabled = 0
			AND %s BETWEEN fy.year_start_date AND fy.year_end_date
			AND (fyc.company = %s OR fyc.company IS NULL)
		ORDER BY (fyc.company IS NOT NULL) DESC, fy.year_start_date DESC
		LIMIT 1
		""",
		(posting_date, company),
		as_dict=True,
	)
	if fy:
		return fy[0]
	year_str = str(getdate(posting_date).year)
	return frappe._dict(
		{
			"name": year_str,
			"year_start_date": f"{year_str}-01-01",
			"year_end_date": f"{year_str}-12-31",
		}
	)


def on_sales_invoice_submit(doc, method=None):
	"""Sync draft UMKM Tax Monthly Summary and warn when approaching PP 55/2022 revenue cap."""
	if doc.get("is_return"):
		return

	posting_date = getdate(doc.posting_date)
	month_label = MONTH_LABELS[posting_date.month - 1]
	fy = _resolve_fiscal_year(doc.company, posting_date)

	if frappe.db.exists("DocType", "UMKM Tax Monthly Summary"):
		draft_summary = frappe.db.get_value(
			"UMKM Tax Monthly Summary",
			{
				"company": doc.company,
				"fiscal_year": fy.name,
				"month": month_label,
				"docstatus": 0,
			},
			"name",
		)
		if draft_summary:
			summary_doc = frappe.get_doc("UMKM Tax Monthly Summary", draft_summary)
			summary_doc.recalculate_totals()
			summary_doc.save(ignore_permissions=True)

	revenue_cap = flt(
		frappe.db.get_value("Company", doc.company, "custom_umkm_revenue_cap") or 4800000000
	)
	if revenue_cap > 0:
		ytd_res = frappe.db.sql(
			"""
			SELECT COALESCE(SUM(base_net_total), 0)
			FROM `tabSales Invoice`
			WHERE docstatus = 1
				AND company = %s
				AND posting_date BETWEEN %s AND %s
			""",
			(doc.company, fy.year_start_date, fy.year_end_date),
		)
		ytd_revenue = flt(ytd_res[0][0]) if ytd_res else 0.0
		if ytd_revenue >= revenue_cap:
			frappe.msgprint(
				_(
					"Perhatian Pajak UMKM: Akumulasi omzet tahun fiskal {0} ({1:,.0f} IDR) telah "
					"mencapai/melampaui batas PP 55/2022 ({2:,.0f} IDR). Segera aktivasi status PKP."
				).format(fy.name, ytd_revenue, revenue_cap),
				title=_("Ambang Batas Omzet PP 55/2022"),
				indicator="red",
			)
		elif ytd_revenue >= revenue_cap * 0.8:
			frappe.msgprint(
				_(
					"Info Pajak UMKM: Akumulasi omzet tahun fiskal {0} mencapai {1:,.0f} IDR "
					"({2:.1f}% dari batas Rp 4,8 Miliar PP 55/2022)."
				).format(fy.name, ytd_revenue, (ytd_revenue / revenue_cap) * 100.0),
				title=_("Monitoring Omzet UMKM"),
				indicator="orange",
			)
