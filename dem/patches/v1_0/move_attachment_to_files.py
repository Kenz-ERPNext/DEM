# Copyright (c) 2026, Kenz and contributors
# A document used to have one "attachment"; it now has a table of files. Move each old
# attachment into the table (as the first file) and clear the old field. Safe to run twice.

import frappe

DOCTYPE = "DEM Official Documents"


def execute():
	for row in frappe.get_all(DOCTYPE, filters={"attachment": ("is", "set")}, fields=["name", "attachment"]):
		doc = frappe.get_doc(DOCTYPE, row.name)
		if not any(f.file == row.attachment for f in doc.attachments):
			child = doc.append("attachments", {"file": row.attachment})
			child.idx = len(doc.attachments)
			child.db_insert()
		frappe.db.set_value(DOCTYPE, row.name, "attachment", None, update_modified=False)
