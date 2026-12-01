import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import add_days, cint, flt


class FieldCommissioningChecklist(Document):
	def validate(self):
		if flt(self.solar_voc_v) < 0:
			frappe.throw(_("Tegangan Open-Circuit PV (Voc) tidak boleh negatif."))
		if cint(self.pull_down_time_min) <= 0:
			frappe.throw(_("Waktu Pull-Down (Menit) harus lebih dari 0."))

		items = self.get("checklist_items") or []
		if not items:
			frappe.throw(_("Minimal satu poin pemeriksaan commissioning wajib diisi."))

		if self.sign_off_status == "Accepted":
			if flt(self.achieved_temp_c) > flt(self.target_temp_c) + 1.0:
				frappe.throw(
					_(
						"Suhu Tercapai ({0}°C) belum memenuhi Target Suhu ({1}°C ± 1.0°C) "
						"untuk status Accepted."
					).format(self.achieved_temp_c, self.target_temp_c)
				)
			if not cint(self.iot_online_verified):
				frappe.throw(
					_("Telemetri IoT wajib terverifikasi sebelum status serah terima menjadi Accepted.")
				)
			failed_items = [row.parameter_name for row in items if not cint(row.passed)]
			if failed_items:
				frappe.throw(
					_("Semua item pemeriksaan wajib lulus sebelum Accepted. Belum lulus: {0}").format(
						", ".join(failed_items)
					)
				)

	def before_submit(self):
		if flt(self.achieved_temp_c) > flt(self.target_temp_c) + 1.0:
			frappe.throw(
				_(
					"Berita acara commissioning tidak dapat disubmit sebelum Suhu Tercapai ({0}°C) "
					"memenuhi Target Suhu ({1}°C ± 1.0°C)."
				).format(self.achieved_temp_c, self.target_temp_c)
			)
		if self.sign_off_status in ("Draft", "Revision Needed"):
			self.sign_off_status = "Accepted"

	def on_submit(self):
		if self.serial_no and frappe.db.exists("Serial No", self.serial_no):
			updates = {}
			if frappe.db.has_column("Serial No", "custom_commissioning_date"):
				updates["custom_commissioning_date"] = self.commissioning_date
			if frappe.db.has_column("Serial No", "custom_commissioning_status"):
				updates["custom_commissioning_status"] = "Commissioned"

			item_code, existing_expiry = frappe.db.get_value(
				"Serial No", self.serial_no, ["item_code", "warranty_expiry_date"]
			) or (None, None)
			if not existing_expiry and item_code:
				warranty_days = cint(frappe.db.get_value("Item", item_code, "warranty_period"))
				if warranty_days > 0:
					updates["warranty_expiry_date"] = add_days(self.commissioning_date, warranty_days)

			if updates:
				frappe.db.set_value("Serial No", self.serial_no, updates)

	def on_cancel(self):
		if self.serial_no and frappe.db.exists("Serial No", self.serial_no):
			if frappe.db.has_column("Serial No", "custom_commissioning_status"):
				frappe.db.set_value("Serial No", self.serial_no, "custom_commissioning_status", "In Transit")
