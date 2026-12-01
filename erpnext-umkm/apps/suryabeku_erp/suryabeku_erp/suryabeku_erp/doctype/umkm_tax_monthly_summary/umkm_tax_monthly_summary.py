import calendar
import datetime

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import flt, getdate


def _get_month_date_range(fiscal_year, month_str):
	month_num = int((month_str or "01").split("-")[0])
	year_num = None
	if fiscal_year and frappe.db.exists("Fiscal Year", fiscal_year):
		year_start = frappe.db.get_value("Fiscal Year", fiscal_year, "year_start_date")
		if year_start:
			year_num = getdate(year_start).year
	if not year_num:
		digits = "".join(ch for ch in str(fiscal_year or "") if ch.isdigit())
		year_num = int(digits[:4]) if len(digits) >= 4 else getdate().year

	_, last_day = calendar.monthrange(year_num, month_num)
	start_date = datetime.date(year_num, month_num, 1)
	end_date = datetime.date(year_num, month_num, last_day)
	return start_date, end_date


class UMKMTaxMonthlySummary(Document):
	def validate(self):
		self._validate_unique_period()

		if flt(self.gross_revenue_idr) == 0 and self.company and self.fiscal_year and self.month:
			self.recalculate_totals()
		else:
			self._compute_tax_components()

	def _validate_unique_period(self):
		if not (self.company and self.fiscal_year and self.month):
			return
		existing = frappe.db.exists(
			"UMKM Tax Monthly Summary",
			{
				"company": self.company,
				"fiscal_year": self.fiscal_year,
				"month": self.month,
				"docstatus": ["!=", 2],
				"name": ["!=", self.name],
			},
		)
		if existing:
			frappe.throw(
				_("Ringkasan pajak untuk {0} ({1} - {2}) sudah ada pada dokumen {3}.").format(
					self.company, self.month, self.fiscal_year, existing
				)
			)

	def _query_invoice_totals(self):
		start_date, end_date = _get_month_date_range(self.fiscal_year, self.month)
		rev_row = frappe.db.sql(
			"""
			SELECT COALESCE(SUM(base_net_total), 0) AS gross_rev
			FROM `tabSales Invoice`
			WHERE docstatus = 1
				AND company = %s
				AND posting_date BETWEEN %s AND %s
			""",
			(self.company, start_date, end_date),
			as_dict=True,
		)
		gross_rev = flt(rev_row[0].gross_rev) if rev_row else 0.0

		ppn_out_row = frappe.db.sql(
			"""
			SELECT COALESCE(SUM(stc.base_tax_amount), 0) AS ppn_out
			FROM `tabSales Taxes and Charges` stc
			INNER JOIN `tabSales Invoice` si ON si.name = stc.parent
			WHERE si.docstatus = 1
				AND si.company = %s
				AND si.posting_date BETWEEN %s AND %s
				AND (stc.account_head LIKE '%%PPN%%' OR stc.description LIKE '%%PPN%%')
			""",
			(self.company, start_date, end_date),
			as_dict=True,
		)
		ppn_out = flt(ppn_out_row[0].ppn_out) if ppn_out_row else 0.0

		ppn_in_row = frappe.db.sql(
			"""
			SELECT COALESCE(SUM(ptc.base_tax_amount), 0) AS ppn_in
			FROM `tabPurchase Taxes and Charges` ptc
			INNER JOIN `tabPurchase Invoice` pi ON pi.name = ptc.parent
			WHERE pi.docstatus = 1
				AND pi.company = %s
				AND pi.posting_date BETWEEN %s AND %s
				AND (ptc.account_head LIKE '%%PPN%%' OR ptc.description LIKE '%%PPN%%')
			""",
			(self.company, start_date, end_date),
			as_dict=True,
		)
		ppn_in = flt(ppn_in_row[0].ppn_in) if ppn_in_row else 0.0

		return gross_rev, ppn_out, ppn_in

	def _compute_tax_components(self):
		regime = self.tax_regime or ""
		if regime.startswith("PP 55/2022"):
			self.taxable_ppn_idr = 0.0
			self.pph_final_05_idr = round(flt(self.gross_revenue_idr) * 0.005, 0)
		else:
			self.pph_final_05_idr = 0.0
			if flt(self.taxable_ppn_idr) == 0 and flt(self.gross_revenue_idr) > 0:
				self.taxable_ppn_idr = flt(self.gross_revenue_idr)

		net_ppn = max(0.0, flt(self.ppn_output_idr) - flt(self.ppn_input_idr))
		self.total_tax_payable_idr = (
			flt(self.pph_final_05_idr)
			+ net_ppn
			+ flt(self.pph_21_idr)
			+ flt(self.pph_23_idr)
		)

	def recalculate_totals(self):
		"""Populate gross_revenue_idr and PPN totals from submitted invoices and recompute tax payable."""
		if self.company and self.fiscal_year and self.month:
			gross_rev, ppn_out, ppn_in = self._query_invoice_totals()
			self.gross_revenue_idr = gross_rev
			if not (self.tax_regime or "").startswith("PP 55/2022"):
				self.ppn_output_idr = ppn_out
				self.ppn_input_idr = ppn_in
		self._compute_tax_components()
		if self.status == "Draft" and flt(self.gross_revenue_idr) > 0:
			self.status = "Calculated"

	def before_submit(self):
		if self.status == "Paid & Reported":
			ntpn = (self.ntpn_number or "").strip()
			if len(ntpn) != 16:
				frappe.throw(
					_("Nomor NTPN wajib terdiri dari 16 karakter e-Billing saat status 'Paid & Reported'.")
				)
			if not self.payment_date:
				frappe.throw(_("Tanggal Setor wajib diisi saat status 'Paid & Reported'."))


@frappe.whitelist()
def recalculate_from_invoices(docname):
	"""Recalculate UMKM Tax Monthly Summary totals from submitted Sales/Purchase Invoices."""
	doc = frappe.get_doc("UMKM Tax Monthly Summary", docname)
	doc.check_permission("write")
	if doc.docstatus != 0:
		frappe.throw(_("Hanya dokumen berstatus Draft yang dapat dihitung ulang."))
	doc.recalculate_totals()
	doc.save()
	return {
		"gross_revenue_idr": doc.gross_revenue_idr,
		"pph_final_05_idr": doc.pph_final_05_idr,
		"ppn_output_idr": doc.ppn_output_idr,
		"ppn_input_idr": doc.ppn_input_idr,
		"total_tax_payable_idr": doc.total_tax_payable_idr,
		"status": doc.status,
	}
