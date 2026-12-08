# Copyright (c) 2026, Kenz and contributors
# DEM uses the roles Oasis staff already have (dem/roles.py). The doctype permissions name them,
# so they must exist before the doctypes are synced: create any that is missing (a site
# without ERPNext or JMS). Runs before model sync. Safe to run twice.

import frappe

from dem.roles import ALL_ROLES


def execute():
	for role in ALL_ROLES:
		if not frappe.db.exists("Role", role):
			frappe.get_doc({"doctype": "Role", "role_name": role, "desk_access": 1}).insert(
				ignore_permissions=True
			)
