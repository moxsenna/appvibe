frappe.ui.form.on("Work Order", {
	refresh(frm) {
		if (frm.doc.docstatus === 1 && frm.doc.custom_qc_gate_status !== "QC Passed") {
			frm.dashboard.set_headline(
				__("QC Gate Produksi: {0}. Wajib berstatus 'QC Passed' sebelum menyelesaikan Work Order.", [
					frm.doc.custom_qc_gate_status || "Pending QC",
				]),
				"orange"
			);
		}
	},
});
