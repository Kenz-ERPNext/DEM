// Copyright (c) 2026, sreejith and contributors
// For license information, please see license.txt

frappe.ui.form.on("DEM Employee", {
	refresh(frm) {
		dem.setup_expiry_form(frm, "id_iqama_expiry");
	},
});
