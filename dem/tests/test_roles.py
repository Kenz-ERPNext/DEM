import frappe
from frappe.tests.utils import FrappeTestCase


class TestRoles(FrappeTestCase):
	def _user(self, email, role):
		return frappe.get_doc(
			doctype="User", email=email, first_name="T", send_welcome_email=0, roles=[{"role": role}]
		).insert()

	def test_roles_helpers(self):
		from dem.roles import has_access, is_manager

		self.assertTrue(has_access(["Accounts User"]))
		self.assertTrue(has_access(["Task Staff", "Sales User"]))
		self.assertFalse(has_access(["Sales User"]))
		self.assertTrue(is_manager(["Admin"]))
		self.assertFalse(is_manager(["Task Staff"]))

	def test_staff_can_edit_but_not_delete(self):
		user = self._user("dem_staff@example.com", "Task Staff").name
		frappe.set_user(user)
		try:
			self.assertTrue(frappe.has_permission("DEM Employee", "create"))
			self.assertTrue(frappe.has_permission("DEM Employee", "write"))
			self.assertFalse(frappe.has_permission("DEM Employee", "delete"))
		finally:
			frappe.set_user("Administrator")
		manager = self._user("dem_mgr@example.com", "Accounts Manager").name
		frappe.set_user(manager)
		try:
			self.assertTrue(frappe.has_permission("DEM Employee", "delete"))
		finally:
			frappe.set_user("Administrator")

	def test_alert_recipients_follow_roles_and_site_flag(self):
		from dem.reminders import get_recipients

		user = self._user("dem_alert@example.com", "Accounts Manager").name
		old = frappe.local.conf.get("dem_alerts_to_staff")
		try:
			frappe.local.conf["dem_alerts_to_staff"] = 1
			self.assertIn(user, get_recipients())
			frappe.local.conf["dem_alerts_to_staff"] = 0
			self.assertEqual(get_recipients(), ["Administrator"])
		finally:
			frappe.local.conf["dem_alerts_to_staff"] = old

	def test_boot_tells_the_frontend_what_the_user_may_do(self):
		from dem.api import get_boot

		staff = self._user("dem_boot1@example.com", "Task Staff").name
		manager = self._user("dem_boot2@example.com", "Admin").name
		other = self._user("dem_boot3@example.com", "Sales User").name
		for user, access, manage in ((staff, True, False), (manager, True, True), (other, False, False)):
			frappe.set_user(user)
			try:
				boot = get_boot()
			finally:
				frappe.set_user("Administrator")
			self.assertEqual((boot["has_access"], boot["can_manage"]), (access, manage), user)
