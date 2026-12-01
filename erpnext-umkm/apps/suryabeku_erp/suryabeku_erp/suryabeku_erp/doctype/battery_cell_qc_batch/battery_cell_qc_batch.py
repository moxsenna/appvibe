import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import flt

GRADE_A_MIN_V = 3.25
GRADE_A_MAX_V = 3.35
GRADE_A_MAX_IR_MOHM = 0.45


class BatteryCellQCBatch(Document):
	def validate(self):
		cells = self.get("cells") or []
		if not cells:
			frappe.throw(_("Minimal satu pembacaan sel baterai wajib diisi."))

		total_v = 0.0
		total_ir = 0.0
		failed_cells = []

		for idx, cell in enumerate(cells, start=1):
			v = flt(cell.voltage_v)
			ir = flt(cell.internal_resistance_mohm)
			if v <= 0 or ir <= 0:
				frappe.throw(
					_("Baris {0} ({1}): Voltase dan Internal Resistance harus bernilai positif.").format(
						idx, cell.cell_serial or "-"
					)
				)

			within_grade_a = GRADE_A_MIN_V <= v <= GRADE_A_MAX_V and ir <= GRADE_A_MAX_IR_MOHM
			if not within_grade_a:
				cell.pass_fail = "Fail"

			if cell.pass_fail == "Fail":
				failed_cells.append(cell.cell_serial or f"Row {idx}")

			total_v += v
			total_ir += ir

		count = len(cells)
		self.sample_size = count
		self.avg_voltage_v = round(total_v / count, 3)
		self.avg_internal_resistance_mohm = round(total_ir / count, 2)

		if self.qc_status == "Pass" and failed_cells:
			frappe.throw(
				_(
					"Batch tidak dapat berstatus 'Pass' karena sel berikut gagal toleransi Grade A "
					"(3.25V–3.35V, IR <= 0.45 mΩ): {0}"
				).format(", ".join(failed_cells))
			)

		if self.qc_status == "Pass" and self.grade_result != "Grade A (Matched)":
			frappe.throw(
				_("Hanya batch dengan hasil grading 'Grade A (Matched)' yang dapat berstatus 'Pass'.")
			)

	def before_submit(self):
		if self.qc_status == "Pending":
			frappe.throw(_("Status QC tidak boleh 'Pending' saat dokumen disubmit."))

	def on_submit(self):
		if self.qc_status == "Pass" and self.batch_no and frappe.db.exists("Batch", self.batch_no):
			qc_note = (
				f"[QC PASSED: {self.name}] {self.grade_result} | "
				f"Sample={self.sample_size} | Avg V={self.avg_voltage_v}V | "
				f"Avg IR={self.avg_internal_resistance_mohm} mOhm ({self.inspection_date})"
			)
			existing_desc = frappe.db.get_value("Batch", self.batch_no, "description") or ""
			new_desc = f"{existing_desc}\n{qc_note}".strip() if existing_desc else qc_note
			frappe.db.set_value("Batch", self.batch_no, "description", new_desc)
