import frappe
from frappe.utils import date_diff, getdate, today

EXPIRING_SOON_DAYS = 30  # move to DEM Settings later
NO_EXPIRY = "No Expiry"  # status of a record without an expiry date (a portal)


def set_expiry_status(doc, date_field):
	"""Set days_left and status on doc from its expiry date field.

	A record without an expiry date gets the status "No Expiry" (never blank)."""
	expiry = doc.get(date_field)
	if not expiry:
		doc.days_left = None
		doc.status = NO_EXPIRY
		return
	days = date_diff(getdate(expiry), getdate(today()))
	doc.days_left = days
	if days < 0:
		doc.status = "Expired"
	elif days <= EXPIRING_SOON_DAYS:
		doc.status = "Expiring Soon"
	else:
		doc.status = "Valid"
