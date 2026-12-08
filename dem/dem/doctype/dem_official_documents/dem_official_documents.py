# Copyright (c) 2026, sreejith and contributors
# For license information, please see license.txt

import frappe
from frappe import _
from frappe.model.document import Document

from dem.utils import set_expiry_status


class DEMOfficialDocuments(Document):
	def validate(self):
		dt = frappe.db.get_value(
			"DEM Document Type", self.document_type, ["country", "is_portal"], as_dict=True
		)
		entity_country = frappe.db.get_value("DEM Entity", self.dem_entity, "country")
		if dt.country and dt.country != entity_country:
			frappe.throw(
				_("Document Type {0} is for {1}, but the entity is in {2}").format(
					self.document_type, dt.country, entity_country
				)
			)
		if not dt.is_portal and not self.expiry_date:
			frappe.throw(_("Expiry Date is required for {0}").format(self.document_type))
		dup = frappe.db.exists(
			"DEM Official Documents",
			{"dem_entity": self.dem_entity, "document_type": self.document_type, "name": ("!=", self.name)},
		)
		if dup:
			frappe.throw(
				_("{0} already exists for {1}: {2}").format(self.document_type, self.dem_entity, dup)
			)
		set_expiry_status(self, "expiry_date")
