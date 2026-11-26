"""Expiries by month: how many records expire in each of the next months."""

import frappe
from frappe.utils import add_months, cint, get_first_day, getdate, today

from dem.api.summary import SUMMARY_SOURCES
from dem.reminders import TRACKED

MAX_MONTHS = 12
# what to call a record in the list under a month
LABEL_FIELDS = {
	"DEM Official Documents": "document_type",
	"DEM Employee": "employee_name",
	"DEM Vehicle": "vehicle_number",
}


@frappe.whitelist()
def get_expiry_calendar(company=None, months=6):
	"""Counts per month (this month first) of records that expire, split by kind.

	`company` limits it to one company; `months` is 1 to 12 (default 6).
	"""
	months = max(1, min(cint(months) or 6, MAX_MONTHS))
	start = get_first_day(today())
	end = add_months(start, months)

	result = []
	for i in range(months):
		first = getdate(add_months(start, i))
		result.append(
			{
				"month": first.strftime("%Y-%m"),
				"label": first.strftime("%b"),
				"year": first.year,
				"count": 0,
				"documents": 0,
				"employees": 0,
				"vehicles": 0,
				"items": [],
			}
		)
	by_month = {r["month"]: r for r in result}

	for kind, doctype in SUMMARY_SOURCES.items():
		field = TRACKED[doctype]
		filters = [[field, ">=", start], [field, "<", end]]
		if company:
			filters.append(["dem_company", "=", company])
		for row in frappe.get_list(
			doctype,
			filters=filters,
			fields=[field, f"{LABEL_FIELDS[doctype]} as label", "dem_company"],
			order_by=f"{field} asc",
		):
			bucket = by_month.get(getdate(row[field]).strftime("%Y-%m"))
			if bucket:
				bucket[kind] += 1
				bucket["count"] += 1
				bucket["items"].append(
					{"label": row.label, "company": row.dem_company, "date": str(row[field]), "kind": kind}
				)
	for r in result:
		r["items"].sort(key=lambda i: i["date"])
	return result
