import frappe
from frappe import _
from frappe.utils import add_days, add_to_date, getdate, now_datetime

from suryabeku_erp.overrides.tax_events import MONTH_LABELS, _resolve_fiscal_year

DEFAULT_COMPANY = "PT SuryaBeku Rekayasa Nusantara"


def daily_telemetry_health_check():
	"""Create support issues for unlinked Critical telemetry logs and flag stale IoT units."""
	if not frappe.db.exists("DocType", "Cold Chain Telemetry Log"):
		return

	since_dt = add_to_date(now_datetime(), hours=-24)
	critical_logs = frappe.get_all(
		"Cold Chain Telemetry Log",
		filters={
			"alert_level": "Critical",
			"linked_issue": ["in", ["", None]],
			"logged_at": [">=", since_dt],
		},
		fields=["name", "serial_no", "customer", "device_id", "chamber_temp_c", "battery_soc_pct", "compressor_status"],
	)

	for log in critical_logs:
		if not frappe.db.exists("DocType", "Issue"):
			continue
		open_issue = frappe.db.get_value(
			"Issue",
			{
				"subject": ["like", f"%{log.serial_no}%"],
				"status": ["in", ["Open", "Replied", "On Hold"]],
			},
			"name",
		)
		if open_issue:
			frappe.db.set_value("Cold Chain Telemetry Log", log.name, "linked_issue", open_issue)
			continue

		issue = frappe.get_doc(
			{
				"doctype": "Issue",
				"subject": f"Critical IoT Alert: {log.serial_no} ({log.chamber_temp_c}°C)",
				"customer": log.customer,
				"priority": "High",
				"status": "Open",
				"description": _(
					"Otomatis dari Cold Chain Telemetry Log {0}: Device {1}, Suhu {2}°C, "
					"SoC Baterai {3}%, Kompresor {4}."
				).format(
					log.name,
					log.device_id,
					log.chamber_temp_c,
					log.battery_soc_pct,
					log.compressor_status,
				),
			}
		)
		issue.insert(ignore_permissions=True)
		frappe.db.set_value("Cold Chain Telemetry Log", log.name, "linked_issue", issue.name)

	stale_cutoff = add_to_date(now_datetime(), hours=-48)
	stale_serials = frappe.get_all(
		"Serial No",
		filters={
			"custom_commissioning_status": "Commissioned",
			"custom_iot_device_id": ["is", "set"],
			"custom_last_telemetry_at": ["<", stale_cutoff],
		},
		fields=["name", "custom_iot_device_id", "custom_last_telemetry_at"],
	)
	for sn in stale_serials:
		frappe.logger("suryabeku_erp").warning(
			f"Stale IoT telemetry (>48h) for Serial No {sn.name} (Device {sn.custom_iot_device_id}, last={sn.custom_last_telemetry_at})"
		)


def generate_umkm_tax_monthly_summary():
	"""Idempotently generate Draft UMKM Tax Monthly Summary for the previous month."""
	if not frappe.db.exists("DocType", "UMKM Tax Monthly Summary"):
		return
	if not frappe.db.exists("Company", DEFAULT_COMPANY):
		return

	prev_month_date = getdate(add_days(getdate().replace(day=1), -1))
	month_label = MONTH_LABELS[prev_month_date.month - 1]
	fy = _resolve_fiscal_year(DEFAULT_COMPANY, prev_month_date)

	if not frappe.db.exists("Fiscal Year", fy.name):
		return

	existing = frappe.db.exists(
		"UMKM Tax Monthly Summary",
		{
			"company": DEFAULT_COMPANY,
			"fiscal_year": fy.name,
			"month": month_label,
			"docstatus": ["!=", 2],
		},
	)
	if existing:
		return

	company_regime = frappe.db.get_value("Company", DEFAULT_COMPANY, "custom_tax_regime") or ""
	if company_regime.startswith("PKP PPN 11"):
		tax_regime = "PKP PPN 11% + PPh Badan"
	elif company_regime.startswith("PKP PMK"):
		tax_regime = "PKP Transisi PMK 131/2024"
	else:
		tax_regime = "PP 55/2022 Final 0.5% (Non-PKP)"

	doc = frappe.get_doc(
		{
			"doctype": "UMKM Tax Monthly Summary",
			"company": DEFAULT_COMPANY,
			"fiscal_year": fy.name,
			"month": month_label,
			"tax_regime": tax_regime,
			"status": "Draft",
		}
	)
	doc.recalculate_totals()
	doc.insert(ignore_permissions=True)
