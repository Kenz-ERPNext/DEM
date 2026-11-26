frappe.listview_settings["DEM Official Documents"] = {
	add_fields: ["status", "days_left"],
	get_indicator: (doc) => dem.status_indicator(doc),
};
