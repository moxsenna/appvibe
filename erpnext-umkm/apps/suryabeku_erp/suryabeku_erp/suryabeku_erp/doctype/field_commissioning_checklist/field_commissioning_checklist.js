frappe.ui.form.on("Field Commissioning Checklist", {
	refresh(frm) {
		if (!frm.is_new() && frm.doc.serial_no) {
			frm.add_custom_button(__("Lihat Log Telemetri IoT"), () => {
				frappe.set_route("List", "Cold Chain Telemetry Log", {
					serial_no: frm.doc.serial_no,
				});
			}, __("Telemetri"));
		}

		if (frm.doc.achieved_temp_c != null && frm.doc.target_temp_c != null) {
			const pass = flt(frm.doc.achieved_temp_c) <= flt(frm.doc.target_temp_c) + 1.0;
			frm.dashboard.set_headline(
				pass
					? __("Uji Pull-Down Lulus ({0}°C <= target {1}°C + 1°C)", [frm.doc.achieved_temp_c, frm.doc.target_temp_c])
					: __("Uji Pull-Down Belum Memenuhi Target ({0}°C vs {1}°C)", [frm.doc.achieved_temp_c, frm.doc.target_temp_c]),
				pass ? "green" : "orange"
			);
		}
	},
});
