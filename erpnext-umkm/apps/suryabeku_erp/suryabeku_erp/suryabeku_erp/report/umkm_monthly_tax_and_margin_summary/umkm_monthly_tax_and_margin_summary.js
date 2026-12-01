frappe.query_reports["UMKM Monthly Tax and Margin Summary"] = {
	filters: [
		{
			fieldname: "company",
			label: __("Perusahaan"),
			fieldtype: "Link",
			options: "Company",
			default: "PT SuryaBeku Rekayasa Nusantara",
		},
		{
			fieldname: "fiscal_year",
			label: __("Tahun Fiskal"),
			fieldtype: "Link",
			options: "Fiscal Year",
			default: "2026",
		},
		{
			fieldname: "month",
			label: __("Bulan"),
			fieldtype: "Select",
			options: "\n01-Januari\n02-Februari\n03-Maret\n04-April\n05-Mei\n06-Juni\n07-Juli\n08-Agustus\n09-September\n10-Oktober\n11-November\n12-Desember",
		},
	],
};
