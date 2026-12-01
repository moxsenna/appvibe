import json
import frappe


def _build_content(title, shortcut_labels, card_labels):
	"""Build Frappe v15 Workspace Editor.js content JSON string."""
	blocks = [
		{
			"id": f"hdr-{frappe.scrub(title)}",
			"type": "header",
			"data": {
				"text": f'<span class="h4"><b>{title}</b></span>',
				"col": 12,
			},
		}
	]

	for idx, label in enumerate(shortcut_labels, start=1):
		blocks.append(
			{
				"id": f"sc-{frappe.scrub(title)}-{idx}",
				"type": "shortcut",
				"data": {
					"shortcut_name": label,
					"col": 4,
				},
			}
		)

	blocks.append(
		{
			"id": f"sp-{frappe.scrub(title)}",
			"type": "spacer",
			"data": {"col": 12},
		}
	)

	for idx, card_label in enumerate(card_labels, start=1):
		blocks.append(
			{
				"id": f"cd-{frappe.scrub(title)}-{idx}",
				"type": "card",
				"data": {
					"card_name": card_label,
					"col": 4,
				},
			}
		)

	return json.dumps(blocks)


def _link(label, link_to, link_type="DocType", is_query_report=0):
	return {
		"type": "Link",
		"label": label,
		"link_type": link_type,
		"link_to": link_to,
		"is_query_report": is_query_report,
		"hidden": 0,
		"onboard": 0,
	}


def _card_break(label):
	return {
		"type": "Card Break",
		"label": label,
		"hidden": 0,
		"onboard": 0,
	}


def _get_workspace_specs():
	"""Return all 8 division workspace definitions from the SuryaBeku blueprint."""
	return [
		{
			"title": "SuryaBeku Direksi & QA",
			"icon": "shield",
			"roles": ["System Manager", "Director SBRN", "Quality Manager", "QA Inspector SBRN"],
			"shortcuts": [
				{
					"label": "PO Menunggu Persetujuan Direktur",
					"type": "DocType",
					"link_to": "Purchase Order",
					"doc_view": "List",
					"stats_filter": json.dumps({"workflow_state": "Pending Director Approval"}),
					"color": "Orange",
				},
				{
					"label": "Battery Cell QC Batch",
					"type": "DocType",
					"link_to": "Battery Cell QC Batch",
					"doc_view": "List",
					"color": "Blue",
				},
				{
					"label": "Quality Inspection",
					"type": "DocType",
					"link_to": "Quality Inspection",
					"doc_view": "List",
					"color": "Green",
				},
			],
			"cards": [
				(
					"Tata Kelola Persetujuan",
					[
						_link("Purchase Order", "Purchase Order"),
						_link("Work Order", "Work Order"),
						_link("Field Commissioning Checklist", "Field Commissioning Checklist"),
					],
				),
				(
					"Inspeksi Mutu & TKDN",
					[
						_link("Battery Cell QC Batch", "Battery Cell QC Batch"),
						_link("Quality Inspection", "Quality Inspection"),
						_link("Quality Procedure", "Quality Procedure"),
						_link("Item (Sertifikasi TKDN)", "Item"),
					],
				),
				(
					"Laporan Eksekutif",
					[
						_link(
							"UMKM Monthly Tax and Margin Summary",
							"UMKM Monthly Tax and Margin Summary",
							link_type="Report",
							is_query_report=1,
						),
						_link(
							"Manufacturing BOM Cost and WIP",
							"Manufacturing BOM Cost and WIP",
							link_type="Report",
							is_query_report=1,
						),
						_link(
							"Cold Chain Telemetry Alerts",
							"Cold Chain Telemetry Alerts",
							link_type="Report",
							is_query_report=1,
						),
					],
				),
			],
		},
		{
			"title": "SuryaBeku HR & GA",
			"icon": "users",
			"roles": ["System Manager", "HR Manager", "HR User"],
			"shortcuts": [
				{"label": "Employee", "type": "DocType", "link_to": "Employee", "doc_view": "List", "color": "Blue"},
				{"label": "Department", "type": "DocType", "link_to": "Department", "doc_view": "List", "color": "Cyan"},
				{"label": "Designation", "type": "DocType", "link_to": "Designation", "doc_view": "List", "color": "Grey"},
				{"label": "Holiday List", "type": "DocType", "link_to": "Holiday List", "doc_view": "List", "color": "Green"},
			],
			"cards": [
				(
					"Master Karyawan 8 Divisi",
					[
						_link("Employee", "Employee"),
						_link("Department", "Department"),
						_link("Designation", "Designation"),
						_link("Holiday List", "Holiday List"),
					],
				),
				(
					"Struktur & Aset Kantor",
					[
						_link("Company", "Company"),
						_link("Asset", "Asset"),
						_link("Branch", "Branch"),
					],
				),
			],
		},
		{
			"title": "SuryaBeku Finance & Tax",
			"icon": "accounting",
			"roles": ["System Manager", "Accounts Manager", "Accounts User"],
			"shortcuts": [
				{"label": "Sales Invoice", "type": "DocType", "link_to": "Sales Invoice", "doc_view": "List", "color": "Green"},
				{"label": "Purchase Invoice", "type": "DocType", "link_to": "Purchase Invoice", "doc_view": "List", "color": "Orange"},
				{
					"label": "UMKM Tax Monthly Summary",
					"type": "DocType",
					"link_to": "UMKM Tax Monthly Summary",
					"doc_view": "List",
					"color": "Blue",
				},
				{"label": "Payment Entry", "type": "DocType", "link_to": "Payment Entry", "doc_view": "List", "color": "Cyan"},
			],
			"cards": [
				(
					"Buku Besar & Kas Bank",
					[
						_link("Account", "Account"),
						_link("Cost Center", "Cost Center"),
						_link("Journal Entry", "Journal Entry"),
						_link("Payment Entry", "Payment Entry"),
					],
				),
				(
					"Perpajakan PP 55/2022 & PKP",
					[
						_link("UMKM Tax Monthly Summary", "UMKM Tax Monthly Summary"),
						_link("Sales Taxes and Charges Template", "Sales Taxes and Charges Template"),
						_link("Tax Withholding Category", "Tax Withholding Category"),
					],
				),
				(
					"Laporan Pajak & Margin",
					[
						_link(
							"UMKM Monthly Tax and Margin Summary",
							"UMKM Monthly Tax and Margin Summary",
							link_type="Report",
							is_query_report=1,
						),
					],
				),
			],
		},
		{
			"title": "SuryaBeku Purchasing",
			"icon": "buying",
			"roles": ["System Manager", "Purchase Manager", "Purchase User"],
			"shortcuts": [
				{"label": "Material Request", "type": "DocType", "link_to": "Material Request", "doc_view": "List", "color": "Grey"},
				{"label": "Request for Quotation", "type": "DocType", "link_to": "Request for Quotation", "doc_view": "List", "color": "Cyan"},
				{"label": "Purchase Order", "type": "DocType", "link_to": "Purchase Order", "doc_view": "List", "color": "Blue"},
				{"label": "Supplier", "type": "DocType", "link_to": "Supplier", "doc_view": "List", "color": "Green"},
			],
			"cards": [
				(
					"Pengadaan Lokal & Impor",
					[
						_link("Material Request", "Material Request"),
						_link("Request for Quotation", "Request for Quotation"),
						_link("Supplier Quotation", "Supplier Quotation"),
						_link("Purchase Order", "Purchase Order"),
					],
				),
				(
					"Landed Cost & Vendor",
					[
						_link("Supplier", "Supplier"),
						_link("Supplier Group", "Supplier Group"),
						_link("Landed Cost Voucher", "Landed Cost Voucher"),
					],
				),
			],
		},
		{
			"title": "SuryaBeku Warehouse",
			"icon": "stock",
			"roles": ["System Manager", "Stock Manager", "Stock User"],
			"shortcuts": [
				{"label": "Purchase Receipt", "type": "DocType", "link_to": "Purchase Receipt", "doc_view": "List", "color": "Blue"},
				{"label": "Delivery Note", "type": "DocType", "link_to": "Delivery Note", "doc_view": "List", "color": "Green"},
				{"label": "Stock Entry", "type": "DocType", "link_to": "Stock Entry", "doc_view": "List", "color": "Orange"},
				{"label": "Serial No", "type": "DocType", "link_to": "Serial No", "doc_view": "List", "color": "Cyan"},
				{"label": "Item", "type": "DocType", "link_to": "Item", "doc_view": "List", "color": "Grey"},
			],
			"cards": [
				(
					"Gudang & Karantina QC",
					[
						_link("Warehouse", "Warehouse"),
						_link("Purchase Receipt", "Purchase Receipt"),
						_link("Stock Entry", "Stock Entry"),
						_link("Battery Cell QC Batch", "Battery Cell QC Batch"),
					],
				),
				(
					"Pelacakan Serial & Batch Bundle",
					[
						_link("Item", "Item"),
						_link("Serial No", "Serial No"),
						_link("Batch", "Batch"),
						_link("Serial and Batch Bundle", "Serial and Batch Bundle"),
						_link("Delivery Note", "Delivery Note"),
					],
				),
			],
		},
		{
			"title": "SuryaBeku Manufacturing",
			"icon": "manufacturing",
			"roles": ["System Manager", "Manufacturing Manager", "Manufacturing User"],
			"shortcuts": [
				{"label": "Work Order", "type": "DocType", "link_to": "Work Order", "doc_view": "List", "color": "Blue"},
				{"label": "BOM", "type": "DocType", "link_to": "BOM", "doc_view": "List", "color": "Green"},
				{"label": "Production Plan", "type": "DocType", "link_to": "Production Plan", "doc_view": "List", "color": "Cyan"},
				{"label": "Job Card", "type": "DocType", "link_to": "Job Card", "doc_view": "List", "color": "Orange"},
			],
			"cards": [
				(
					"Lini Perakitan & Sub-Assembly",
					[
						_link("Work Order", "Work Order"),
						_link("BOM", "BOM"),
						_link("Production Plan", "Production Plan"),
						_link("Job Card", "Job Card"),
					],
				),
				(
					"Workstation & Routing",
					[
						_link("Workstation", "Workstation"),
						_link("Operation", "Operation"),
						_link("Routing", "Routing"),
						_link("Downtime Entry", "Downtime Entry"),
					],
				),
				(
					"Laporan Biaya & WIP",
					[
						_link(
							"Manufacturing BOM Cost and WIP",
							"Manufacturing BOM Cost and WIP",
							link_type="Report",
							is_query_report=1,
						),
					],
				),
			],
		},
		{
			"title": "SuryaBeku Sales & CRM",
			"icon": "crm",
			"roles": ["System Manager", "Sales Manager", "Sales User"],
			"shortcuts": [
				{"label": "Lead", "type": "DocType", "link_to": "Lead", "doc_view": "List", "color": "Grey"},
				{"label": "Opportunity", "type": "DocType", "link_to": "Opportunity", "doc_view": "List", "color": "Cyan"},
				{"label": "Quotation", "type": "DocType", "link_to": "Quotation", "doc_view": "List", "color": "Blue"},
				{"label": "Sales Order", "type": "DocType", "link_to": "Sales Order", "doc_view": "List", "color": "Green"},
				{"label": "Customer", "type": "DocType", "link_to": "Customer", "doc_view": "List", "color": "Orange"},
			],
			"cards": [
				(
					"Pipeline Koperasi & B2G",
					[
						_link("Lead", "Lead"),
						_link("Opportunity", "Opportunity"),
						_link("Quotation", "Quotation"),
						_link("Sales Order", "Sales Order"),
					],
				),
				(
					"Daftar Harga & Kontrak",
					[
						_link("Customer", "Customer"),
						_link("Customer Group", "Customer Group"),
						_link("Price List", "Price List"),
						_link("Item Price", "Item Price"),
					],
				),
			],
		},
		{
			"title": "SuryaBeku Field & IoT",
			"icon": "support",
			"roles": [
				"System Manager",
				"Field IoT Engineer SBRN",
				"Projects User",
				"Maintenance User",
				"Support Team",
			],
			"shortcuts": [
				{"label": "Project", "type": "DocType", "link_to": "Project", "doc_view": "List", "color": "Blue"},
				{
					"label": "Field Commissioning Checklist",
					"type": "DocType",
					"link_to": "Field Commissioning Checklist",
					"doc_view": "List",
					"color": "Green",
				},
				{
					"label": "Cold Chain Telemetry Log",
					"type": "DocType",
					"link_to": "Cold Chain Telemetry Log",
					"doc_view": "List",
					"color": "Cyan",
				},
				{"label": "Maintenance Visit", "type": "DocType", "link_to": "Maintenance Visit", "doc_view": "List", "color": "Orange"},
				{"label": "Issue", "type": "DocType", "link_to": "Issue", "doc_view": "List", "color": "Red"},
			],
			"cards": [
				(
					"Instalasi & Commissioning",
					[
						_link("Project", "Project"),
						_link("Task", "Task"),
						_link("Field Commissioning Checklist", "Field Commissioning Checklist"),
						_link(
							"Field Commissioning and Warranty SLA",
							"Field Commissioning and Warranty SLA",
							link_type="Report",
							is_query_report=1,
						),
					],
				),
				(
					"Monitoring Telemetri IoT",
					[
						_link("Cold Chain Telemetry Log", "Cold Chain Telemetry Log"),
						_link("Serial No", "Serial No"),
						_link(
							"Cold Chain Telemetry Alerts",
							"Cold Chain Telemetry Alerts",
							link_type="Report",
							is_query_report=1,
						),
					],
				),
				(
					"Garansi & Pemeliharaan",
					[
						_link("Maintenance Schedule", "Maintenance Schedule"),
						_link("Maintenance Visit", "Maintenance Visit"),
						_link("Warranty Claim", "Warranty Claim"),
						_link("Issue", "Issue"),
					],
				),
			],
		},
	]


def setup_workspaces():
	"""Idempotently create or update all 8 division workspaces."""
	if not frappe.db.table_exists("Workspace"):
		return

	for spec in _get_workspace_specs():
		title = spec["title"]
		shortcut_labels = [s["label"] for s in spec["shortcuts"]]
		card_labels = [card_title for card_title, _ in spec["cards"]]

		link_rows = []
		for card_title, items in spec["cards"]:
			link_rows.append(_card_break(card_title))
			link_rows.extend(items)

		role_rows = [{"role": r} for r in spec["roles"] if frappe.db.exists("Role", r)]
		content = _build_content(title, shortcut_labels, card_labels)

		if frappe.db.exists("Workspace", title):
			ws = frappe.get_doc("Workspace", title)
		else:
			ws = frappe.new_doc("Workspace")
			ws.name = title
			ws.label = title

		ws.title = title
		ws.module = "SuryaBeku ERP"
		ws.public = 1
		ws.is_hidden = 0
		ws.icon = spec["icon"]
		ws.content = content
		ws.set("shortcuts", spec["shortcuts"])
		ws.set("links", link_rows)
		ws.set("roles", role_rows)

		if ws.is_new():
			ws.insert(ignore_permissions=True)
		else:
			ws.save(ignore_permissions=True)
