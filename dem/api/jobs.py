"""Reminder job controls for administrators."""

import frappe

from dem.roles import MANAGER_ROLES


@frappe.whitelist()
def run_reminders_now():
	"""Queue the daily reminder job immediately (System Manager only)."""
	frappe.only_for("System Manager")
	frappe.get_doc("Scheduled Job Type", {"method": "dem.reminders.run_daily"}).enqueue(force=True)
	return {"queued": True}


@frappe.whitelist()
def get_reminder_status():
	"""Last runs of the reminder job, with what was sent."""
	frappe.only_for(MANAGER_ROLES)
	return frappe.get_all(
		"Scheduled Job Log",
		filters={"scheduled_job_type": ("like", "%reminders.run_daily%")},
		fields=["creation", "status", "details"],
		order_by="creation desc",
		limit=10,
	)
