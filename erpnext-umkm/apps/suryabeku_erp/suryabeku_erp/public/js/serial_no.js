frappe.ui.form.on("Serial No", {
	refresh(frm) {
		if (!frm.is_new()) {
			frm.add_custom_button(__("Log Telemetri IoT"), () => {
				frappe.set_route("List", "Cold Chain Telemetry Log", {
					serial_no: frm.doc.name,
				});
			}, __("SuryaBeku IoT"));

			frm.add_custom_button(__("Field Commissioning"), () => {
				frappe.set_route("List", "Field Commissioning Checklist", {
					serial_no: frm.doc.name,
				});
			}, __("SuryaBeku IoT"));
		}
	},
});
