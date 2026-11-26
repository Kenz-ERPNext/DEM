import frappe
from frappe.tests.utils import FrappeTestCase
from frappe.utils import add_months, get_first_day, today

from dem.api import get_expiry_calendar


class TestCalendar(FrappeTestCase):
	def setUp(self):
		self.company = frappe.get_doc(
			doctype="DEM Company", company_name="Cal Co", country="Saudi Arabia"
		).insert()
		self.entity = frappe.get_doc(
			doctype="DEM Entity",
			entity_name="Cal HQ",
			entity_type="Parent",
			dem_company=self.company.name,
			country="Saudi Arabia",
		).insert()

	def _doc(self, months_ahead, dtype):
		date = add_months(get_first_day(today()), months_ahead)
		frappe.get_doc(
			doctype="DEM Official Documents",
			dem_entity=self.entity.name,
			document_type=dtype,
			document_number=f"C{months_ahead}",
			expiry_date=date,
		).insert()

	def test_counts_per_month_and_company_filter(self):
		self._doc(0, "Baladiya Licence")
		self._doc(2, "MISA Licence")
		self._doc(2, "Commercial Registration (CR)")
		rows = get_expiry_calendar(company=self.company.name)
		self.assertEqual(len(rows), 6)
		self.assertEqual([r["count"] for r in rows], [1, 0, 2, 0, 0, 0])
		self.assertEqual(rows[2]["documents"], 2)
		self.assertEqual(len(rows[2]["items"]), 2)
		self.assertEqual(rows[0]["items"][0]["label"], "Baladiya Licence")
		self.assertEqual(rows[0]["items"][0]["date"], str(get_first_day(today())))

	def test_out_of_range_not_counted_and_months_clamped(self):
		self._doc(7, "Baladiya Licence")
		self.assertEqual(sum(r["count"] for r in get_expiry_calendar(company=self.company.name)), 0)
		self.assertEqual(len(get_expiry_calendar(months=99)), 12)
		self.assertEqual(len(get_expiry_calendar(months=0)), 6)
