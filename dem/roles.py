"""Who may use DEM: the roles Oasis staff already have. DEM has no roles of its own, so
installing the app needs no extra setup; a user who has one of these roles just logs in."""

import frappe

# full access: add, edit, delete, share
MANAGER_ROLES = ("System Manager", "Admin", "Accounts Manager")
# add and edit, no delete
STAFF_ROLES = ("Accounts User", "Task Staff")
ALL_ROLES = MANAGER_ROLES + STAFF_ROLES

# who gets the daily expiry alerts (System Managers are left out: they are technical admins)
ALERT_ROLES = ("Admin", "Accounts Manager")


def has_access(roles=None):
	return bool(set(ALL_ROLES) & set(roles if roles is not None else frappe.get_roles()))


def is_manager(roles=None):
	return bool(set(MANAGER_ROLES) & set(roles if roles is not None else frappe.get_roles()))
