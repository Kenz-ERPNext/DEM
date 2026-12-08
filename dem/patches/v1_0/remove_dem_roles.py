# Copyright (c) 2026, Kenz and contributors
# DEM no longer has roles of its own ("DEM Manager", "DEM User"); the staff roles are used
# instead (dem/roles.py). Remove the old roles, and from the users who had them. Safe to run twice.

import frappe


def execute():
	for role in ("DEM Manager", "DEM User"):
		frappe.db.delete("Has Role", {"role": role})
		frappe.db.delete("Custom DocPerm", {"role": role})
		if frappe.db.exists("Role", role):
			frappe.delete_doc("Role", role, force=True, ignore_permissions=True)
