"""Expiring records and renewals."""

import frappe
from frappe import _
from frappe.utils import getdate

from dem.reminders import TRACKED


@frappe.whitelist()
def get_upcoming_expiries(
	company=None, entity=None, document_type=None, employee=None, within_days=30, status=None
):
	"""Dashboard data: expiring/expired records across documents, employees and vehicles."""
	within_days = int(within_days or 30)
	out = []

	def common(filters):
		if company:
			filters["dem_company"] = company
		if entity:
			filters["dem_entity"] = entity
		if status:
			filters["status"] = status
		else:
			filters["days_left"] = ("<=", within_days)
		return filters

	if not employee:
		f = common({"expiry_date": ("is", "set")})
		if document_type:
			f["document_type"] = document_type
		for r in frappe.get_list(
			"DEM Official Documents",
			filters=f,
			fields=[
				"name",
				"dem_company",
				"dem_entity",
				"document_type as label",
				"expiry_date",
				"days_left",
				"status",
			],
		):
			out.append(dict(r, doctype="DEM Official Documents", kind="Document"))

	if not document_type:
		f = common({})
		if employee:
			f["name"] = employee
		for r in frappe.get_list(
			"DEM Employee",
			filters=f,
			fields=[
				"name",
				"dem_company",
				"dem_entity",
				"employee_name as label",
				"id_iqama_expiry as expiry_date",
				"days_left",
				"status",
			],
		):
			out.append(dict(r, doctype="DEM Employee", kind="Employee"))
		if not employee:
			f = common({"expiry_date": ("is", "set")})
			for r in frappe.get_list(
				"DEM Vehicle",
				filters=f,
				fields=[
					"name",
					"dem_company",
					"dem_entity",
					"vehicle_number as label",
					"expiry_date",
					"days_left",
					"status",
				],
			):
				out.append(dict(r, doctype="DEM Vehicle", kind="Vehicle"))

	out.sort(key=lambda x: x["days_left"] if x["days_left"] is not None else 10**9)
	return out


@frappe.whitelist()
def renew(doctype, name, new_expiry, document_number=None, attachment=None):
	"""Renew a record: set new expiry (history kept by Track Changes) and close open reminders."""
	if doctype not in TRACKED:
		frappe.throw(_("{0} cannot be renewed").format(doctype))
	doc = frappe.get_doc(doctype, name)
	doc.check_permission("write")
	date_field = TRACKED[doctype]
	if getdate(new_expiry) <= getdate(doc.get(date_field)):
		frappe.throw(_("New expiry must be later than the current expiry ({0})").format(doc.get(date_field)))
	old_expiry = doc.get(date_field)
	doc.set(date_field, new_expiry)
	if document_number and doc.meta.has_field("document_number"):
		doc.document_number = document_number
	if attachment and doc.meta.has_field("attachments"):
		doc.append("attachments", {"file": attachment})  # kept with the earlier files
	elif attachment and doc.meta.has_field("attachment"):
		doc.attachment = attachment
	doc.save()
	for todo in frappe.get_all(
		"ToDo",
		filters={
			"reference_type": doctype,
			"reference_name": name,
			"status": "Open",
			"description": ("like", "%[DEM:%"),
		},
		pluck="name",
	):
		frappe.db.set_value("ToDo", todo, "status", "Closed")
	_send_renewal_email(doctype, doc.name, date_field, old_expiry)
	return {"name": doc.name, "expiry": doc.get(date_field), "days_left": doc.days_left, "status": doc.status}


def _send_renewal_email(doctype, name, date_field, old_expiry):
	"""Tell the staff and the client a record was renewed; a mail failure never blocks the renewal."""
	from dem.email_templates import build_renewal_email
	from dem.reminders import send_dem_mail

	try:
		subject, html = build_renewal_email(doctype, name, date_field, old_expiry)
		send_dem_mail(doctype, name, subject, html)
	except Exception:
		frappe.log_error(title="DEM renewal email failed")
