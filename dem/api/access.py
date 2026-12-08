"""Client-wise access (User Permissions) and the apps-screen permission."""

import frappe

from dem.roles import has_access


def client_users(client):
	return frappe.get_all(
		"User Permission", filters={"allow": "DEM Client", "for_value": client}, pluck="user"
	)


def allow_user(user, doctype, value):
	if not frappe.db.exists("User Permission", {"user": user, "allow": doctype, "for_value": value}):
		frappe.get_doc(
			{
				"doctype": "User Permission",
				"user": user,
				"allow": doctype,
				"for_value": value,
				"apply_to_all_doctypes": 1,
			}
		).insert(ignore_permissions=True)


@frappe.whitelist()
def grant_client_access(user, client):
	"""Limit `user` to this client and all of its companies (add more clients by calling again)."""
	frappe.only_for("System Manager")
	allow_user(user, "DEM Client", client)
	for company in frappe.get_all("DEM Company", filters={"client": client}, pluck="name"):
		allow_user(user, "DEM Company", company)
	return {"user": user, "client": client}


@frappe.whitelist()
def revoke_client_access(user, client):
	frappe.only_for("System Manager")
	companies = frappe.get_all("DEM Company", filters={"client": client}, pluck="name")
	for dt, val in [("DEM Client", client)] + [("DEM Company", c) for c in companies]:
		for name in frappe.get_all(
			"User Permission", filters={"user": user, "allow": dt, "for_value": val}, pluck="name"
		):
			frappe.delete_doc("User Permission", name, ignore_permissions=True)
	return {"user": user, "client": client}


def has_app_permission():
	"""Show the Kenz DEM tile on the apps screen only to DEM users."""
	return has_access()
