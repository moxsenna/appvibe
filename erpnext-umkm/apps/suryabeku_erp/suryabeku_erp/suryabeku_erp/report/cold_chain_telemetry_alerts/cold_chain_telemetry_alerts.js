frappe.query_reports["Cold Chain Telemetry Alerts"] = {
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
			fieldname: "alert_level",
			label: __("Level Peringatan"),
			fieldtype: "Select",
			options: "\nNormal\nWarning\nCritical",
		},
	],
};
