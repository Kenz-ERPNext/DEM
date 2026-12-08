"""Daily expiry refresh and reminders."""

import frappe
from frappe import _
from frappe.utils import getdate, today

from dem.roles import ALERT_ROLES
from dem.utils import set_expiry_status

REMINDER_DAYS = (30, 15, 7, 0)  # 0 = expires today

# doctype -> (expiry field, label field)
TRACKED = {
	"DEM Official Documents": "expiry_date",
	"DEM Employee": "id_iqama_expiry",
	"DEM Vehicle": "expiry_date",
}


def run_daily():
	sent = []
	for doctype, date_field in TRACKED.items():
		refresh_statuses(doctype, date_field)
		sent += send_reminders(doctype, date_field) or []
	# show what was sent in the Scheduled Job Log
	log = frappe.db.get_value(
		"Scheduled Job Log",
		{"details": ("is", "not set"), "status": "Start"},
		"name",
		order_by="creation desc",
	)
	summary = "\n".join(sent) or "No reminders due today."
	frappe.logger("dem").info(summary)
	if log:
		frappe.db.set_value("Scheduled Job Log", log, "details", summary)


def refresh_statuses(doctype, date_field):
	"""Recompute days_left/status so records age without being re-saved."""
	rows = frappe.get_all(
		doctype, fields=["name", "days_left", "status", date_field], filters={date_field: ("is", "set")}
	)
	for r in rows:
		tmp = frappe._dict(r)
		set_expiry_status(tmp, date_field)
		if tmp.days_left != r.days_left or tmp.status != r.status:
			frappe.db.set_value(
				doctype, r.name, {"days_left": tmp.days_left, "status": tmp.status}, update_modified=False
			)


def get_recipients():
	users = []
	# site_config `dem_alerts_to_staff: 0` keeps alerts off the staff (a test or copy of a live site)
	if frappe.conf.get("dem_alerts_to_staff", 1):
		users = frappe.get_all(
			"Has Role", filters={"role": ("in", ALERT_ROLES), "parenttype": "User"}, pluck="parent"
		)
	users = [
		u
		for u in set(users)
		if u not in ("Administrator", "Guest") and frappe.db.get_value("User", u, "enabled")
	]
	return users or ["Administrator"]  # nobody else configured: Administrator gets the alerts


def send_reminders(doctype, date_field):
	recipients = get_recipients()
	sent = []
	rows = frappe.get_all(
		doctype,
		fields=["name", "days_left", date_field],
		filters={"days_left": ("in", REMINDER_DAYS), date_field: ("is", "set")},
	)
	for r in rows:
		key = f"[DEM:{doctype}:{r.name}:{r.days_left}:{r.get(date_field)}]"
		if frappe.db.exists("ToDo", {"description": ("like", f"%{key}%")}):
			continue  # already reminded for this expiry/threshold
		sent.append(f"{doctype} {r.name} ({r.days_left} days) -> {', '.join(recipients)}")
		msg = (
			_("{0} {1} expires in {2} days ({3}).").format(doctype, r.name, r.days_left, r.get(date_field))
			if r.days_left
			else _("{0} {1} expires today ({2}).").format(doctype, r.name, r.get(date_field))
		)
		for user in recipients:
			frappe.get_doc(
				{
					"doctype": "ToDo",
					"allocated_to": user,
					"reference_type": doctype,
					"reference_name": r.name,
					"priority": "High" if r.days_left <= 7 else "Medium",
					"date": today(),
					"description": f"{msg} {key}",
				}
			).insert(ignore_permissions=True)
			frappe.get_doc(
				{
					"doctype": "Notification Log",
					"for_user": user,
					"type": "Alert",
					"subject": msg,
					"document_type": doctype,
					"document_name": r.name,
				}
			).insert(ignore_permissions=True)
		try:
			from dem.email_templates import build_reminder_email

			subject, html = build_reminder_email(doctype, r.name, date_field)
			frappe.sendmail(
				recipients=[frappe.db.get_value("User", u, "email") or u for u in recipients],
				subject=subject,
				message=html,
				reference_doctype=doctype,
				reference_name=r.name,
			)
		except Exception:
			frappe.log_error(title="DEM reminder email failed")
	return sent
