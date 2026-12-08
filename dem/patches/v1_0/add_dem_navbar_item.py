# Copyright (c) 2026, Kenz and contributors
# "Open DEM" in the ERPNext user menu (avatar, top right), so a desk user can go from the desk
# to the DEM app (/dem). Put right after "Open SBM" when that is there. Safe to run twice.

import frappe

LABEL = "Open DEM"
ROUTE = "/dem"
AFTER_ROUTE = "/sbm"


def execute():
	settings = frappe.get_single("Navbar Settings")
	items = settings.settings_dropdown
	if any(item.route == ROUTE for item in items):
		return
	settings.append(
		"settings_dropdown", {"item_label": LABEL, "item_type": "Route", "route": ROUTE, "is_standard": 0}
	)
	new = items.pop()
	position = next((i + 1 for i, item in enumerate(items) if item.route == AFTER_ROUTE), 0)
	items.insert(position, new)
	for i, item in enumerate(items, start=1):
		item.idx = i
	settings.save(ignore_permissions=True)
