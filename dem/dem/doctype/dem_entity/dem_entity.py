# Copyright (c) 2026, sreejith and contributors
# For license information, please see license.txt

import frappe
from frappe import _
from frappe.model.document import Document


class DEMEntity(Document):
	def validate(self):
		self.entity_name = (self.entity_name or "").strip()
		self.client = frappe.db.get_value("DEM Company", self.dem_company, "client")
		if self.entity_type == "Parent":
			existing = frappe.db.exists(
				"DEM Entity",
				{"dem_company": self.dem_company, "entity_type": "Parent", "name": ("!=", self.name)},
			)
			if existing:
				frappe.throw(
					_("Company {0} already has a Parent entity: {1}").format(self.dem_company, existing)
				)

	def on_trash(self):
		for dt in ("DEM Employee", "DEM Vehicle", "DEM Official Documents"):
			if frappe.db.exists(dt, {"dem_entity": self.name}):
				frappe.throw(_("Cannot delete: {0} records exist for this entity").format(dt))
