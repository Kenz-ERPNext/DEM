import frappe

PORTALS = {"Muqeem Portal", "Qiwa Portal", "Tamm Portal", "SPL / National Address"}
TYPES = [
	"MISA Licence",
	"Commercial Registration (CR)",
	"Baladiya Licence",
	"Muqeem Portal",
	"Qiwa Portal",
	"Tamm Portal",
	"SPL / National Address",
]


def execute():
	for t in TYPES:
		if not frappe.db.exists("DEM Document Type", t):
			frappe.get_doc(
				{
					"doctype": "DEM Document Type",
					"document_type_name": t,
					"country": "Saudi Arabia",
					"is_portal": int(t in PORTALS),
					"enabled": 1,
				}
			).insert(ignore_permissions=True)
