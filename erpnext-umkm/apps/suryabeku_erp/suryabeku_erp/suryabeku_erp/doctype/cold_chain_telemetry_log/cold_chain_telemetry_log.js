frappe.ui.form.on("Cold Chain Telemetry Log", {
	refresh(frm) {
		if (!frm.is_new() && frm.doc.alert_level === "Critical" && !frm.doc.linked_issue) {
			frm.add_custom_button(__("Buat Tiket Support"), () => {
				frm.call("create_alert_issue_if_needed").then(() => {
					frm.reload_doc();
				});
			}, __("Tindak Lanjut"));
		}

		if (frm.doc.alert_level === "Critical") {
			frm.dashboard.set_headline(__("PERINGATAN KRITIS: Suhu / Baterai / Kompresor di luar ambang aman."), "red");
		} else if (frm.doc.alert_level === "Warning") {
			frm.dashboard.set_headline(__("PERINGATAN: Parameter mendekati batas ambang."), "orange");
		}
	},
});
