frappe.listview_settings["DEM Employee"] = {
	add_fields: ["status", "days_left"],
	get_indicator: (doc) => dem.status_indicator(doc),
};
