"""Client > Company > Entity tree."""

import frappe


@frappe.whitelist()
def get_hierarchy():
	"""Client -> Company -> Entity tree with employees, vehicles and documents (permission aware)."""
	clients = frappe.get_list("DEM Client", fields=["name"], order_by="name")
	companies = frappe.get_list("DEM Company", fields=["name", "client", "country"], order_by="name")
	entities = frappe.get_list(
		"DEM Entity",
		fields=["name", "entity_name", "entity_type", "country", "dem_company"],
		order_by="entity_type, entity_name",
	)

	def rows(doctype, label, expiry):
		return frappe.get_list(
			doctype,
			fields=[
				"name",
				"dem_entity",
				f"{label} as label",
				f"{expiry} as expiry_date",
				"status",
				"days_left",
			],
			order_by="days_left",
		)

	items = {
		"employees": rows("DEM Employee", "employee_name", "id_iqama_expiry"),
		"vehicles": rows("DEM Vehicle", "vehicle_number", "expiry_date"),
		"documents": rows("DEM Official Documents", "document_type", "expiry_date"),
	}
	by_entity = {}
	for key, lst in items.items():
		for r in lst:
			by_entity.setdefault(r.dem_entity, {"employees": [], "vehicles": [], "documents": []})[
				key
			].append(r)

	ent_by_company = {}
	for e in entities:
		e.update(by_entity.get(e.name, {"employees": [], "vehicles": [], "documents": []}))
		ent_by_company.setdefault(e.dem_company, []).append(e)
	for c in companies:
		c["entities"] = ent_by_company.get(c.name, [])

	comp_by_client = {}
	for c in companies:
		comp_by_client.setdefault(c.client or "", []).append(c)
	for cl in clients:
		cl["companies"] = comp_by_client.get(cl.name, [])
	return {"clients": clients, "direct_companies": comp_by_client.get("", [])}
