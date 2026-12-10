from unittest.mock import patch

import frappe
from frappe.tests.utils import FrappeTestCase
from frappe.utils import add_days, today

from dem.api import get_upcoming_expiries, renew
from dem.reminders import refresh_statuses


class TestDEM(FrappeTestCase):
	def setUp(self):
		self.client = frappe.get_doc(doctype="DEM Client", client_name="T Client").insert()
		self.company = frappe.get_doc(
			doctype="DEM Company", company_name="T Co", country="Saudi Arabia", client=self.client.name
		).insert()
		self.entity = frappe.get_doc(
			doctype="DEM Entity",
			entity_name="HQ",
			entity_type="Parent",
			dem_company=self.company.name,
			country="Saudi Arabia",
		).insert()

	def _doc(self, dtype="Baladiya Licence", days=10, **kw):
		return frappe.get_doc(
			doctype="DEM Official Documents",
			dem_entity=self.entity.name,
			document_type=dtype,
			document_number="001",
			expiry_date=add_days(today(), days),
			**kw,
		).insert()

	def test_direct_company_without_client(self):
		co = frappe.get_doc(doctype="DEM Company", company_name="T Direct", country="Saudi Arabia").insert()
		self.assertFalse(co.client)

	def test_entity_client_copied_and_single_parent(self):
		self.assertEqual(self.entity.client, self.client.name)
		with self.assertRaises(frappe.ValidationError):
			frappe.get_doc(
				doctype="DEM Entity",
				entity_name="X",
				entity_type="Parent",
				dem_company=self.company.name,
				country="Saudi Arabia",
			).insert()
		frappe.get_doc(
			doctype="DEM Entity",
			entity_name="Br",
			entity_type="Branch",
			dem_company=self.company.name,
			country="Saudi Arabia",
		).insert()

	def test_status_thresholds(self):
		self.assertEqual(self._doc("Baladiya Licence", -1).status, "Expired")
		self.assertEqual(self._doc("MISA Licence", 30).status, "Expiring Soon")
		self.assertEqual(self._doc("Commercial Registration (CR)", 31).status, "Valid")

	def test_portal_blank_expiry_and_duplicate(self):
		p = frappe.get_doc(
			doctype="DEM Official Documents", dem_entity=self.entity.name, document_type="Qiwa Portal"
		).insert()
		self.assertEqual(p.status, "No Expiry")
		with self.assertRaises(frappe.ValidationError):
			frappe.get_doc(
				doctype="DEM Official Documents",
				dem_entity=self.entity.name,
				document_type="Baladiya Licence",
			).insert()

	def test_unique_iqama_and_status(self):
		e = frappe.get_doc(
			doctype="DEM Employee",
			employee_name="A",
			dem_entity=self.entity.name,
			id_iqama_number="0099",
			id_iqama_expiry=add_days(today(), 5),
		).insert()
		self.assertEqual(e.status, "Expiring Soon")
		with self.assertRaises(frappe.UniqueValidationError):
			frappe.get_doc(
				doctype="DEM Employee",
				employee_name="B",
				dem_entity=self.entity.name,
				id_iqama_number="0099",
				id_iqama_expiry=add_days(today(), 5),
			).insert()

	def test_refresh_ages_records(self):
		d = self._doc("MISA Licence", 100)
		frappe.db.set_value("DEM Official Documents", d.name, "expiry_date", add_days(today(), -3))
		refresh_statuses("DEM Official Documents", "expiry_date")
		self.assertEqual(frappe.db.get_value("DEM Official Documents", d.name, "status"), "Expired")

	def test_renew_and_dashboard(self):
		d = self._doc("Baladiya Licence", 5)
		rows = get_upcoming_expiries(company=self.company.name)
		self.assertIn(d.name, [r["name"] for r in rows])
		with self.assertRaises(frappe.ValidationError):
			renew("DEM Official Documents", d.name, add_days(today(), 1))
		with patch("frappe.sendmail") as sendmail:
			res = renew("DEM Official Documents", d.name, add_days(today(), 365))
		self.assertEqual(res["status"], "Valid")
		self.assertIn("renewed until", sendmail.call_args.kwargs["subject"])

	def test_client_gets_its_own_mail(self):
		from dem.reminders import send_dem_mail

		frappe.db.set_value("DEM Client", self.client.name, "email", "client@example.com")
		with patch.dict(frappe.conf, {"dem_alerts_to_clients": 1}), patch("frappe.sendmail") as m:
			send_dem_mail("DEM Official Documents", self._doc().name, "s", "h", ["a@example.com"])
		self.assertEqual([c.kwargs["recipients"] for c in m.call_args_list], [["a@example.com"], ["client@example.com"]])
		with patch.dict(frappe.conf, {"dem_alerts_to_clients": 0}), patch("frappe.sendmail") as m:
			send_dem_mail("DEM Official Documents", self._doc(days=20).name, "s", "h", ["a@example.com"])
		self.assertEqual(m.call_count, 1)
		self.assertNotIn(d.name, [r["name"] for r in get_upcoming_expiries(company=self.company.name)])

	def test_entity_delete_blocked(self):
		self._doc()
		with self.assertRaises(frappe.ValidationError):
			frappe.delete_doc("DEM Entity", self.entity.name)

	def test_company_rules(self):
		# one client, many companies
		frappe.get_doc(
			doctype="DEM Company",
			company_name="T Co 2",
			country="Saudi Arabia",
			client=self.client.name,
			cr_no="777",
		).insert()
		# CR must be unique
		with self.assertRaises(frappe.ValidationError):
			frappe.get_doc(
				doctype="DEM Company", company_name="T Co 3", country="Saudi Arabia", cr_no="777"
			).insert()
		# country required
		self.assertTrue(frappe.get_meta("DEM Company").get_field("country").reqd)

	def test_portal_without_expiry_gets_no_reminder(self):
		from dem.reminders import send_reminders

		p = frappe.get_doc(
			doctype="DEM Official Documents", dem_entity=self.entity.name, document_type="Qiwa Portal"
		).insert()
		send_reminders("DEM Official Documents", "expiry_date")
		self.assertFalse(frappe.db.exists("ToDo", {"reference_name": p.name}))

	def test_dashboard_summary(self):
		from dem.api import get_dashboard_summary

		self._doc("Baladiya Licence", -1)
		self._doc("MISA Licence", 10)
		self._doc("Commercial Registration (CR)", 100)
		frappe.get_doc(
			doctype="DEM Official Documents", dem_entity=self.entity.name, document_type="Qiwa Portal"
		).insert()
		frappe.get_doc(
			doctype="DEM Employee",
			employee_name="S",
			dem_entity=self.entity.name,
			id_iqama_number="0088",
			id_iqama_expiry=add_days(today(), 3),
		).insert()
		s = get_dashboard_summary(company=self.company.name)
		self.assertEqual(
			s["totals"], {"valid": 1, "expiring_soon": 2, "expired": 1, "no_expiry": 1, "total": 5}
		)
		self.assertEqual(s["by_kind"]["employees"]["expiring_soon"], 1)
		self.assertEqual(s["by_company"][0]["company"], self.company.name)
		self.assertEqual(len(s["by_document_type"]), 4)
		by_client = get_dashboard_summary(client=self.client.name)
		self.assertEqual(by_client["totals"]["total"], 5)
		only_doc = get_dashboard_summary(company=self.company.name, document_type="MISA Licence")
		self.assertEqual(only_doc["totals"]["total"], 1)

	def _user(self, email, role="Accounts User"):
		return frappe.get_doc(
			doctype="User", email=email, first_name="T", send_welcome_email=0, roles=[{"role": role}]
		).insert()

	def test_company_detail_and_search(self):
		from dem.api import get_company_detail, search

		self._doc("Baladiya Licence", -1)
		frappe.get_doc(
			doctype="DEM Employee",
			employee_name="Zed Searchable",
			dem_entity=self.entity.name,
			id_iqama_number="5550001",
			id_iqama_expiry=add_days(today(), 40),
		).insert()
		d = get_company_detail(self.company.name)
		self.assertEqual(d["company"]["client"], self.client.name)
		self.assertEqual(d["entities"][0]["counts"], {"documents": 1, "employees": 1, "vehicles": 0})
		self.assertEqual(d["summary"]["totals"]["total"], 2)
		hits = search("5550001")
		self.assertEqual([(h["doctype"], h["title"]) for h in hits], [("DEM Employee", "Zed Searchable")])
		self.assertTrue(any(h["doctype"] == "DEM Company" for h in search("T Co")))
		self.assertEqual(search("a"), [])

	def test_client_wise_access(self):
		from dem.api import get_dashboard_summary, grant_client_access, revoke_client_access

		self._doc("Baladiya Licence", 5)
		other_co = frappe.get_doc(
			doctype="DEM Company", company_name="T Other", country="Saudi Arabia"
		).insert()
		other_ent = frappe.get_doc(
			doctype="DEM Entity",
			entity_name="O",
			entity_type="Parent",
			dem_company=other_co.name,
			country="Saudi Arabia",
		).insert()
		frappe.get_doc(
			doctype="DEM Official Documents",
			dem_entity=other_ent.name,
			document_type="MISA Licence",
			expiry_date=add_days(today(), 5),
		).insert()
		user = self._user("dem_acl@example.com").name
		grant_client_access(user, self.client.name)
		# company created later under the same client is added automatically
		later = frappe.get_doc(
			doctype="DEM Company", company_name="T Later", country="Saudi Arabia", client=self.client.name
		).insert()
		frappe.set_user(user)
		try:
			companies = frappe.get_list("DEM Company", pluck="name")
			self.assertIn(self.company.name, companies)
			self.assertIn(later.name, companies)
			self.assertNotIn(other_co.name, companies)
			self.assertEqual(
				frappe.get_list("DEM Official Documents", pluck="dem_company"), [self.company.name]
			)
			self.assertEqual(get_dashboard_summary()["totals"]["total"], 1)
		finally:
			frappe.set_user("Administrator")
		revoke_client_access(user, self.client.name)
		self.assertFalse(frappe.db.exists("User Permission", {"user": user}))

	def test_admin_only_actions(self):
		from dem.api import grant_client_access, run_reminders_now

		user = self._user("dem_nonadmin@example.com", "Accounts Manager").name
		frappe.set_user(user)
		try:
			with self.assertRaises(frappe.PermissionError):
				run_reminders_now()
			with self.assertRaises(frappe.PermissionError):
				grant_client_access(user, self.client.name)
		finally:
			frappe.set_user("Administrator")

	def test_dashboard_summary_status_filter(self):
		from dem.api import get_dashboard_summary

		self._doc("Baladiya Licence", -1)
		self._doc("MISA Licence", 10)
		self._doc("Commercial Registration (CR)", 100)
		s = get_dashboard_summary(company=self.company.name, status="Expired")
		self.assertEqual(
			s["totals"], {"valid": 0, "expiring_soon": 0, "expired": 1, "no_expiry": 0, "total": 1}
		)
		self.assertEqual([d["document_type"] for d in s["by_document_type"]], ["Baladiya Licence"])
		self.assertEqual(s["by_company"][0]["total"], 1)
