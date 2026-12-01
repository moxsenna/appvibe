frappe.ui.form.on("UMKM Tax Monthly Summary", {
	refresh(frm) {
		if (!frm.is_new() && frm.doc.docstatus === 0) {
			frm.add_custom_button(__("Hitung Ulang dari Faktur"), () => {
				frappe.call({
					method: "suryabeku_erp.suryabeku_erp.doctype.umkm_tax_monthly_summary.umkm_tax_monthly_summary.recalculate_from_invoices",
					args: { docname: frm.doc.name },
					callback(r) {
						if (!r.exc) {
							frm.reload_doc();
							frappe.show_alert({
								message: __("Omzet dan pajak bulanan berhasil dihitung ulang."),
								indicator: "green",
							});
						}
					},
				});
			}, __("Perhitungan Pajak"));
		}
	},
	gross_revenue_idr(frm) {
		recompute_umkm_tax(frm);
	},
	tax_regime(frm) {
		recompute_umkm_tax(frm);
	},
	ppn_output_idr(frm) {
		recompute_umkm_tax(frm);
	},
	ppn_input_idr(frm) {
		recompute_umkm_tax(frm);
	},
	pph_21_idr(frm) {
		recompute_umkm_tax(frm);
	},
	pph_23_idr(frm) {
		recompute_umkm_tax(frm);
	},
});

function recompute_umkm_tax(frm) {
	const gross = flt(frm.doc.gross_revenue_idr);
	let pphFinal = flt(frm.doc.pph_final_05_idr);
	if ((frm.doc.tax_regime || "").startsWith("PP 55/2022")) {
		pphFinal = Math.round(gross * 0.005);
		frm.set_value("pph_final_05_idr", pphFinal);
		frm.set_value("taxable_ppn_idr", 0);
	} else {
		pphFinal = 0;
		frm.set_value("pph_final_05_idr", 0);
	}
	const netPpn = Math.max(0, flt(frm.doc.ppn_output_idr) - flt(frm.doc.ppn_input_idr));
	const total = pphFinal + netPpn + flt(frm.doc.pph_21_idr) + flt(frm.doc.pph_23_idr);
	frm.set_value("total_tax_payable_idr", total);
}
