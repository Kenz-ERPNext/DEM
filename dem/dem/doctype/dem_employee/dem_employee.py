# Copyright (c) 2026, sreejith and contributors
# For license information, please see license.txt

import frappe
from frappe import _
from frappe.model.document import Document

from dem.utils import set_expiry_status


class DEMEmployee(Document):
	def validate(self):
		self.id_iqama_number = (self.id_iqama_number or "").strip()
		if not self.id_iqama_number.isdigit():
			frappe.throw(_("ID / Iqama Number must contain digits only"))
		set_expiry_status(self, "id_iqama_expiry")
