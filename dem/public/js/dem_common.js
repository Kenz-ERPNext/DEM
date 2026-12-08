// Shared helpers for DEM forms and lists
window.dem = window.dem || {};

dem.STATUS_COLOR = {
	Valid: "green",
	"Expiring Soon": "orange",
	Expired: "red",
	"No Expiry": "gray",
};

dem.status_indicator = function (doc) {
	if (!doc.status) return null;
	return [__(doc.status), dem.STATUS_COLOR[doc.status] || "gray", "status,=," + doc.status];
};

// Colored status pill on the form + a Renew button for saved records
dem.setup_expiry_form = function (frm, date_field) {
	if (frm.doc.status) {
		const days = frm.doc.days_left;
		frm.page.set_indicator(
			`${__(frm.doc.status)}${days != null ? " · " + days + " " + __("days") : ""}`,
			dem.STATUS_COLOR[frm.doc.status] || "gray",
		);
	}
	if (frm.is_new() || !frm.doc[date_field]) return;
	frm.add_custom_button(__("Renew"), () => {
		const d = new frappe.ui.Dialog({
			title: __("Renew {0}", [frm.doc.name]),
			fields: [
				{
					fieldtype: "Data",
					label: __("Current Expiry"),
					read_only: 1,
					default: frappe.datetime.str_to_user(frm.doc[date_field]),
				},
				{
					fieldname: "new_expiry",
					fieldtype: "Date",
					label: __("New Expiry Date"),
					reqd: 1,
				},
				...(frm.fields_dict.document_number
					? [
							{
								fieldname: "document_number",
								fieldtype: "Data",
								label: __("New Document Number"),
								default: frm.doc.document_number,
							},
						]
					: []),
			],
			primary_action_label: __("Renew"),
			primary_action(v) {
				frappe.call({
					method: "dem.api.renew",
					args: {
						doctype: frm.doctype,
						name: frm.doc.name,
						new_expiry: v.new_expiry,
						document_number: v.document_number,
					},
					freeze: true,
					callback() {
						d.hide();
						frappe.show_alert({ message: __("Renewed"), indicator: "green" });
						frm.reload_doc();
					},
				});
			},
		});
		d.show();
	}).addClass("btn-primary");
};
