# Copyright (c) 2026, sreejith and contributors
# For license information, please see license.txt

from frappe.model.document import Document

from dem.utils import set_expiry_status


class DEMVehicle(Document):
	def validate(self):
		set_expiry_status(self, "expiry_date")
