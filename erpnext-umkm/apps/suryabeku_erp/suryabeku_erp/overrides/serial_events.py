import frappe
from frappe.utils import add_days, cint


def sync_warranty_dates(doc, method=None):
	"""Auto-calculate warranty_expiry_date and normalize commissioning status on Serial No."""
	commissioning_date = doc.get("custom_commissioning_date")
	if commissioning_date:
		if doc.get("custom_commissioning_status") in (None, "", "Factory Ready", "In Transit"):
			doc.custom_commissioning_status = "Commissioned"

		warranty_days = cint(doc.get("warranty_period"))
		if not warranty_days and doc.get("item_code"):
			warranty_days = cint(frappe.db.get_value("Item", doc.item_code, "warranty_period"))

		if warranty_days > 0 and not doc.get("warranty_expiry_date"):
			doc.warranty_expiry_date = add_days(commissioning_date, warranty_days)
