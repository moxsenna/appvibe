import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import flt, now_datetime


def compute_alert_level(chamber_temp_c, battery_soc_pct, compressor_status):
	"""Classify cold-chain telemetry severity from temperature, battery SoC, and compressor state."""
	temp = flt(chamber_temp_c)
	soc = flt(battery_soc_pct)
	if temp > -10.0 or soc < 20.0 or compressor_status == "Fault":
		return "Critical"
	if temp > -14.0 or soc < 35.0:
		return "Warning"
	return "Normal"


class ColdChainTelemetryLog(Document):
	def validate(self):
		if flt(self.battery_soc_pct) < 0 or flt(self.battery_soc_pct) > 100:
			frappe.throw(_("Status Baterai SoC (%) harus berada antara 0 dan 100."))

		if not self.logged_at:
			self.logged_at = now_datetime()

		self.alert_level = compute_alert_level(
			self.chamber_temp_c,
			self.battery_soc_pct,
			self.compressor_status,
		)

	def on_update(self):
		self._sync_serial_no_telemetry()

	def _sync_serial_no_telemetry(self):
		if not self.serial_no or not frappe.db.exists("Serial No", self.serial_no):
			return

		updates = {}
		if frappe.db.has_column("Serial No", "custom_last_telemetry_at"):
			updates["custom_last_telemetry_at"] = self.logged_at
		if frappe.db.has_column("Serial No", "custom_last_chamber_temp_c"):
			updates["custom_last_chamber_temp_c"] = flt(self.chamber_temp_c)
		if self.device_id and frappe.db.has_column("Serial No", "custom_iot_device_id"):
			existing_device = frappe.db.get_value("Serial No", self.serial_no, "custom_iot_device_id")
			if not existing_device:
				updates["custom_iot_device_id"] = self.device_id

		if updates:
			frappe.db.set_value("Serial No", self.serial_no, updates, update_modified=False)

	@frappe.whitelist()
	def create_alert_issue_if_needed(self):
		"""Create or link a Support Issue when alert_level is Critical."""
		if self.linked_issue:
			return self.linked_issue
		if not frappe.db.exists("DocType", "Issue"):
			return None

		open_issue = frappe.db.get_value(
			"Issue",
			{
				"subject": ["like", f"%{self.serial_no}%"],
				"status": ["in", ["Open", "Replied", "On Hold"]],
			},
			"name",
		)
		if open_issue:
			self.db_set("linked_issue", open_issue)
			return open_issue

		issue = frappe.get_doc(
			{
				"doctype": "Issue",
				"subject": f"Critical IoT Alert: {self.serial_no} ({self.chamber_temp_c}°C)",
				"customer": self.customer,
				"priority": "High",
				"status": "Open",
				"description": _(
					"Log Telemetri {0} (Device {1}): Suhu ruang {2}°C, SoC Baterai {3}%, "
					"Status Kompresor {4}."
				).format(
					self.name,
					self.device_id,
					self.chamber_temp_c,
					self.battery_soc_pct,
					self.compressor_status,
				),
			}
		)
		issue.insert(ignore_permissions=True)
		self.db_set("linked_issue", issue.name)
		return issue.name
