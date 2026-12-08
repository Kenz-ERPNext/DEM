# Copyright (c) 2026, Kenz and contributors
# Records without an expiry date (portals) used to have an empty status; it is now "No Expiry".
# Fill it in for the existing records. Safe to run twice.

import frappe

from dem.utils import NO_EXPIRY

DATE_FIELDS = {
	"DEM Official Documents": "expiry_date",
	"DEM Employee": "id_iqama_expiry",
	"DEM Vehicle": "expiry_date",
}


def execute():
	for doctype, date_field in DATE_FIELDS.items():
		frappe.db.sql(
			f"update `tab{doctype}` set status = %s where ifnull(`{date_field}`, '') = '' and ifnull(status, '') != %s",
			(NO_EXPIRY, NO_EXPIRY),
		)
