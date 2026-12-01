frappe.query_reports["Field Commissioning and Warranty SLA"] = {
	filters: [
		{
			fieldname: "from_date",
			label: __("Dari Tanggal"),
			fieldtype: "Date",
		},
		{
			fieldname: "to_date",
			label: __("Sampai Tanggal"),
			fieldtype: "Date",
		},
		{
			fieldname: "customer",
			label: __("Pelanggan"),
			fieldtype: "Link",
			options: "Customer",
		},
		{
			fieldname: "sign_off_status",
			label: __("Status Serah Terima"),
			fieldtype: "Select",
			options: "\nDraft\nSubmitted for Sign-off\nAccepted\nRevision Needed",
		},
	],
};
