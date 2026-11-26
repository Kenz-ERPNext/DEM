# Copyright (c) 2026, sreejith and contributors
# For license information, please see license.txt

import frappe
from frappe import _
from frappe.model.document import Document


class DEMCompany(Document):
	def validate(self):
		if self.cr_no:
			self.cr_no = self.cr_no.strip()
			dup = frappe.db.exists("DEM Company", {"cr_no": self.cr_no, "name": ("!=", self.name)})
			if dup:
				frappe.throw(_("CR Number {0} is already used by company {1}").format(self.cr_no, dup))

	def after_insert(self):
		# staff limited to this client automatically get the new company too
		if self.client:
			from dem.api import allow_user, client_users

			for user in client_users(self.client):
				allow_user(user, "DEM Company", self.name)
