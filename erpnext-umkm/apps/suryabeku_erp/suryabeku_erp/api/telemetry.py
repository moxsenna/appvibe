import hashlib
import hmac
import json

import frappe
from frappe import _
from frappe.utils import flt, now_datetime


def _verify_iot_request(raw_body):
	"""Verify Frappe session/API key OR configured IoT bearer token / HMAC-SHA256 signature."""
	if frappe.session.user and frappe.session.user != "Guest":
		return

	configured_token = frappe.conf.get("suryabeku_telemetry_token")
	hmac_secret = frappe.conf.get("suryabeku_telemetry_hmac_secret")

	auth_header = frappe.get_request_header("Authorization") or ""
	token_header = frappe.get_request_header("X-SuryaBeku-Token") or ""
	sig_header = frappe.get_request_header("X-SuryaBeku-Signature") or ""

	if configured_token:
		bearer = auth_header[7:].strip() if auth_header.lower().startswith("bearer ") else ""
		provided = token_header or bearer
		if provided and hmac.compare_digest(provided, str(configured_token)):
			return

	if hmac_secret and sig_header:
		expected = hmac.new(
			str(hmac_secret).encode("utf-8"),
			raw_body or b"",
			hashlib.sha256,
		).hexdigest()
		provided_sig = sig_header.replace("sha256=", "").strip()
		if hmac.compare_digest(provided_sig, expected):
			return

	frappe.throw(
		_("Unauthorized IoT telemetry request. Provide valid Frappe API credentials or IoT token/HMAC."),
		frappe.AuthenticationError,
	)


def _get_payload():
	raw_body = b""
	if getattr(frappe, "request", None) and getattr(frappe.request, "data", None):
		raw_body = frappe.request.data
	_verify_iot_request(raw_body)

	payload = {}
	if raw_body:
		try:
			parsed = json.loads(raw_body.decode("utf-8"))
			if isinstance(parsed, dict):
				payload.update(parsed)
		except (ValueError, UnicodeDecodeError):
			frappe.throw(_("Invalid JSON payload for telemetry ingestion."), frappe.ValidationError)

	for key in (
		"serial_no",
		"device_id",
		"logged_at",
		"chamber_temp_c",
		"ambient_temp_c",
		"battery_soc_pct",
		"solar_watt",
		"compressor_status",
		"gps_coords",
		"remarks",
	):
		if key not in payload and key in frappe.form_dict:
			payload[key] = frappe.form_dict.get(key)

	return payload


@frappe.whitelist(allow_guest=True)
def ingest_telemetry(**kwargs):
	"""Ingest ESP32-S3 cold-chain telemetry JSON, create log, and raise Issue on Critical alerts."""
	payload = _get_payload()
	for k, v in kwargs.items():
		if k not in payload and v is not None:
			payload[k] = v

	device_id = (payload.get("device_id") or "").strip()
	serial_no = (payload.get("serial_no") or "").strip()

	if not serial_no and device_id:
		serial_no = frappe.db.get_value("Serial No", {"custom_iot_device_id": device_id}, "name") or ""

	if not serial_no:
		frappe.throw(_("Field 'serial_no' (or registered 'device_id') wajib diisi."), frappe.ValidationError)
	if not frappe.db.exists("Serial No", serial_no):
		frappe.throw(_("Serial No {0} tidak ditemukan.").format(serial_no), frappe.DoesNotExistError)
	if not device_id:
		device_id = frappe.db.get_value("Serial No", serial_no, "custom_iot_device_id") or serial_no
	if payload.get("chamber_temp_c") is None or payload.get("battery_soc_pct") is None:
		frappe.throw(
			_("Field 'chamber_temp_c' dan 'battery_soc_pct' wajib diisi."),
			frappe.ValidationError,
		)

	log = frappe.get_doc(
		{
			"doctype": "Cold Chain Telemetry Log",
			"serial_no": serial_no,
			"device_id": device_id,
			"logged_at": payload.get("logged_at") or now_datetime(),
			"chamber_temp_c": flt(payload.get("chamber_temp_c")),
			"ambient_temp_c": flt(payload.get("ambient_temp_c")) if payload.get("ambient_temp_c") is not None else 0.0,
			"battery_soc_pct": flt(payload.get("battery_soc_pct")),
			"solar_watt": flt(payload.get("solar_watt")) if payload.get("solar_watt") is not None else 0.0,
			"compressor_status": payload.get("compressor_status") or "Running",
			"gps_coords": payload.get("gps_coords"),
			"remarks": payload.get("remarks"),
		}
	)
	log.insert(ignore_permissions=True)

	if log.alert_level == "Critical":
		log.create_alert_issue_if_needed()

	return {
		"status": "ok",
		"name": log.name,
		"serial_no": log.serial_no,
		"alert_level": log.alert_level,
		"linked_issue": log.linked_issue,
	}
