frappe.query_reports["Manufacturing BOM Cost and WIP"] = {
	filters: [
		{
			fieldname: "company",
			label: __("Perusahaan"),
			fieldtype: "Link",
			options: "Company",
			default: "PT SuryaBeku Rekayasa Nusantara",
		},
		{
			fieldname: "status",
			label: __("Status Work Order"),
			fieldtype: "Select",
			options: "\nDraft\nNot Started\nIn Process\nCompleted\nStopped",
		},
		{
			fieldname: "production_item",
			label: __("Item Produksi"),
			fieldtype: "Link",
			options: "Item",
		},
	],
};
