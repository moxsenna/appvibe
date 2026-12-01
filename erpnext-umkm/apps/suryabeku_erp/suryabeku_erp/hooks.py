app_name = "suryabeku_erp"
app_title = "SuryaBeku ERP"
app_publisher = "PT SuryaBeku Rekayasa Nusantara"
app_description = (
	"ERPNext v15 customizations for Solar Cold-Chain Manufacturing, "
	"IoT Telemetry, Field Commissioning & UMKM Tax Compliance"
)
app_email = "engineering@suryabeku.co.id"
app_license = "MIT"

# Required apps (ERPNext v15 core; HRMS v15 is optional and detected dynamically at runtime)
required_apps = ["frappe/erpnext"]

# Apps Screen (Frappe v15)
# ------------------------
add_to_apps_screen = [
	{
		"name": "suryabeku_erp",
		"logo": "/assets/erpnext/images/erpnext-logo-blue.png",
		"title": "SuryaBeku ERP",
		"route": "/app/suryabeku-manufacturing",
	}
]

# Installation & Migration Hooks
# ------------------------------
before_install = "suryabeku_erp.setup.install.before_install"
after_install = "suryabeku_erp.setup.install.after_install"
after_migrate = "suryabeku_erp.setup.install.after_migrate"

# DocType JS
# ----------
doctype_js = {
	"Work Order": "public/js/work_order.js",
	"Serial No": "public/js/serial_no.js",
}

# Document Events
# ---------------
doc_events = {
	"Purchase Receipt": {
		"on_submit": "suryabeku_erp.overrides.stock_events.on_purchase_receipt_submit"
	},
	"Work Order": {
		"validate": "suryabeku_erp.overrides.manufacturing_events.validate_work_order_qc_gate",
		"on_submit": "suryabeku_erp.overrides.manufacturing_events.on_work_order_submit",
	},
	"Sales Invoice": {
		"on_submit": "suryabeku_erp.overrides.tax_events.on_sales_invoice_submit"
	},
	"Serial No": {
		"validate": "suryabeku_erp.overrides.serial_events.sync_warranty_dates"
	},
}

# Scheduled Tasks
# ---------------
scheduler_events = {
	"daily": [
		"suryabeku_erp.tasks.daily_telemetry_health_check"
	],
	"monthly": [
		"suryabeku_erp.tasks.generate_umkm_tax_monthly_summary"
	],
}

# Fixtures
# --------
fixtures = [
	{"dt": "Custom Field", "filters": [["module", "=", "SuryaBeku ERP"]]},
	{"dt": "Property Setter", "filters": [["module", "=", "SuryaBeku ERP"]]},
	{
		"dt": "Workflow",
		"filters": [
			[
				"name",
				"in",
				[
					"PO Approval SuryaBeku",
					"Work Order QC Gate",
					"Field Commissioning Sign-off",
				],
			]
		],
	},
	{"dt": "Workflow State"},
	{"dt": "Workflow Action Master"},
	{
		"dt": "Role",
		"filters": [
			[
				"name",
				"in",
				[
					"Director SBRN",
					"Field IoT Engineer SBRN",
					"QA Inspector SBRN",
				],
			]
		],
	},
]
