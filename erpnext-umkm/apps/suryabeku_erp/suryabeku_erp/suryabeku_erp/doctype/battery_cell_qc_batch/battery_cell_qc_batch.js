frappe.ui.form.on("Battery Cell QC Batch", {
	refresh(frm) {
		if (frm.doc.docstatus === 1 && frm.doc.qc_status === "Pass" && frm.doc.batch_no) {
			frm.add_custom_button(__("Transfer ke Bahan Baku Utama"), () => {
				frappe.new_doc("Stock Entry", {
					stock_entry_type: "Material Transfer",
					items: [
						{
							item_code: frm.doc.item_code,
							s_warehouse: "Komponen Impor & Karantina QC - SBRN",
							t_warehouse: "Bahan Baku Utama - SBRN",
							batch_no: frm.doc.batch_no,
						},
					],
				});
			}, __("Gudang"));
		}
	},
});

frappe.ui.form.on("Battery Cell QC Reading", {
	voltage_v(frm, cdt, cdn) {
		recompute_cell_averages(frm, cdt, cdn);
	},
	internal_resistance_mohm(frm, cdt, cdn) {
		recompute_cell_averages(frm, cdt, cdn);
	},
	cells_remove(frm) {
		recompute_cell_averages(frm);
	},
});

function recompute_cell_averages(frm, cdt, cdn) {
	if (cdt && cdn) {
		const row = locals[cdt][cdn];
		if (row.voltage_v && row.internal_resistance_mohm) {
			const ok = row.voltage_v >= 3.25 && row.voltage_v <= 3.35 && row.internal_resistance_mohm <= 0.45;
			frappe.model.set_value(cdt, cdn, "pass_fail", ok ? "Pass" : "Fail");
		}
	}
	const rows = frm.doc.cells || [];
	if (!rows.length) {
		frm.set_value("sample_size", 0);
		frm.set_value("avg_voltage_v", 0);
		frm.set_value("avg_internal_resistance_mohm", 0);
		return;
	}
	const sumV = rows.reduce((acc, r) => acc + flt(r.voltage_v), 0);
	const sumIR = rows.reduce((acc, r) => acc + flt(r.internal_resistance_mohm), 0);
	frm.set_value("sample_size", rows.length);
	frm.set_value("avg_voltage_v", Number((sumV / rows.length).toFixed(3)));
	frm.set_value("avg_internal_resistance_mohm", Number((sumIR / rows.length).toFixed(2)));
}
