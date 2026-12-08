"""Start-up data for the React frontend (www/dem.html and the dev server)."""

import frappe
from frappe.sessions import get_csrf_token

from dem.roles import has_access, is_manager


@frappe.whitelist(allow_guest=True)
def get_boot():
	"""Who is logged in and what they may do. Guests only get {"user": "Guest"}."""
	user = frappe.session.user
	if user == "Guest":
		return {"user": "Guest"}
	roles = frappe.get_roles(user)
	boot = {
		"user": user,
		"full_name": frappe.utils.get_fullname(user),
		"roles": roles,
		"has_access": has_access(roles),
		"can_manage": is_manager(roles),
		"is_admin": "System Manager" in roles,
	}
	if frappe.conf.developer_mode and getattr(
		frappe.local, "session_obj", None
	):  # dev server: no page carries the token
		boot["csrf_token"] = get_csrf_token()
	return boot
