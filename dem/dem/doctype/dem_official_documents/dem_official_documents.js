// Copyright (c) 2026, sreejith and contributors
// For license information, please see license.txt

frappe.ui.form.on("DEM Official Documents", {
	setup(frm) {
		// only document types that apply to the entity's country
		frm.set_query("document_type", () => ({
			query: "dem.api.document_type_query",
			filters: { country: frm.doc.country },
		}));
	},
	refresh(frm) {
		dem.setup_expiry_form(frm, "expiry_date");
	},
	dem_entity(frm) {
		// entity changed: previous type may not apply to the new country
		if (frm.doc.document_type) frm.set_value("document_type", "");
	},
});
