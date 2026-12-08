"""Dashboard numbers: the overall summary and the company detail."""

import frappe

from dem.api.summary import SUMMARY_SOURCES, bucket_of, empty_counts


@frappe.whitelist()
def get_dashboard_summary(client=None, company=None, entity=None, document_type=None, status=None):
	"""Counts of Valid / Expiring Soon / Expired for the dashboard.

	Filters are optional. `document_type` limits the result to official documents; `status`
	("Valid", "Expiring Soon" or "Expired") counts only records with that status.
	Returns totals, a split by record kind, by company and by document type.
	"""
	filters = {}
	if status:
		filters["status"] = status
	if entity:
		filters["dem_entity"] = entity
	if company:
		filters["dem_company"] = company
	elif client:
		filters["dem_company"] = (
			"in",
			frappe.get_list("DEM Company", filters={"client": client}, pluck="name") or ["__none__"],
		)

	totals = empty_counts()
	by_kind = {}
	by_company = {}
	by_document_type = {}

	for kind, doctype in SUMMARY_SOURCES.items():
		by_kind[kind] = empty_counts()
		if document_type and kind != "documents":
			continue
		f = dict(filters)
		fields = ["dem_company", "status", "count(name) as n"]
		group = "dem_company, status"
		if kind == "documents":
			if document_type:
				f["document_type"] = document_type
			fields.insert(0, "document_type")
			group = "document_type, " + group
		for r in frappe.get_list(doctype, filters=f, fields=fields, group_by=group, order_by="dem_company"):
			b = bucket_of(r.status)
			for target in (totals, by_kind[kind], by_company.setdefault(r.dem_company, empty_counts())):
				target[b] += r.n
				target["total"] += r.n
			if kind == "documents":
				t = by_document_type.setdefault(r.document_type, empty_counts())
				t[b] += r.n
				t["total"] += r.n

	return {
		"totals": totals,
		"by_kind": by_kind,
		"by_company": [
			dict(company=k, **v) for k, v in sorted(by_company.items(), key=lambda x: -x[1]["expired"])
		],
		"by_document_type": [dict(document_type=k, **v) for k, v in sorted(by_document_type.items())],
	}


@frappe.whitelist()
def get_company_detail(company):
	"""One company with its entities; each entity has record counts and status counts."""
	doc = frappe.get_doc("DEM Company", company)
	doc.check_permission("read")
	entities = frappe.get_list(
		"DEM Entity",
		filters={"dem_company": company},
		fields=["name", "entity_name", "entity_type", "country", "cr_number"],
		order_by="entity_type, entity_name",
	)
	by_entity = {
		e.name: dict(e, counts={"documents": 0, "employees": 0, "vehicles": 0}, summary=empty_counts())
		for e in entities
	}
	for kind, doctype in SUMMARY_SOURCES.items():
		for r in frappe.get_list(
			doctype,
			filters={"dem_company": company},
			fields=["dem_entity", "status", "count(name) as n"],
			group_by="dem_entity, status",
		):
			e = by_entity.get(r.dem_entity)
			if not e:
				continue
			e["counts"][kind] += r.n
			e["summary"][bucket_of(r.status)] += r.n
			e["summary"]["total"] += r.n
	return {
		"company": {
			k: doc.get(k)
			for k in (
				"name",
				"company_name",
				"client",
				"country",
				"currency",
				"cr_no",
				"tax_id",
				"contact_person",
				"owner_name",
				"email",
				"phone",
			)
		},
		"summary": get_dashboard_summary(company=company),
		"entities": list(by_entity.values()),
	}
