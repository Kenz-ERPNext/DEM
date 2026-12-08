"""Global search and the document type link query."""

import frappe

SEARCH_SOURCES = [
	# doctype, title field, subtitle field, fields searched
	("DEM Client", "client_name", "contact_person", ["client_name", "contact_person", "email", "phone"]),
	("DEM Company", "company_name", "client", ["company_name", "cr_no", "tax_id"]),
	("DEM Entity", "entity_name", "dem_company", ["entity_name", "cr_number"]),
	("DEM Official Documents", "document_type", "document_number", ["document_number", "document_type"]),
	("DEM Employee", "employee_name", "id_iqama_number", ["employee_name", "id_iqama_number", "employee_id"]),
	("DEM Vehicle", "vehicle_number", "model", ["vehicle_number", "make", "model"]),
]


@frappe.whitelist()
def search(txt, limit=5):
	"""Search clients, companies, entities, documents, employees and vehicles by name or number."""
	txt = (txt or "").strip()
	if len(txt) < 2:
		return []
	limit = min(int(limit or 5), 20)
	out = []
	for doctype, title, subtitle, fields in SEARCH_SOURCES:
		has_status = frappe.get_meta(doctype).has_field("status")
		cols = ["name", f"{title} as title", f"{subtitle} as subtitle"] + (["status"] if has_status else [])
		rows = frappe.get_list(
			doctype,
			fields=cols,
			or_filters=[[f, "like", f"%{txt}%"] for f in fields],
			limit_page_length=limit,
		)
		out += [dict(r, doctype=doctype) for r in rows]
	return out


@frappe.whitelist()
def document_type_query(doctype, txt, searchfield, start, page_len, filters):
	"""Link search for Document Type: enabled types that apply to the entity's country (or all countries)."""
	country = (filters or {}).get("country")
	return frappe.db.sql(
		"""select name from `tabDEM Document Type`
		where enabled = 1 and name like %(txt)s
		and (ifnull(country, '') = '' or country = %(country)s)
		order by name limit %(start)s, %(page_len)s""",
		{"txt": f"%{txt}%", "country": country or "", "start": int(start), "page_len": int(page_len)},
	)
