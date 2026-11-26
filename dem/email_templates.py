"""HTML email for expiry reminders."""

import frappe
from frappe import _
from frappe.utils import escape_html, formatdate, get_url_to_form


def _urgency(days):
	if days <= 0:
		return "#dc2626", _("Expires today") if days == 0 else _("Expired")
	if days <= 7:
		return "#ea580c", _("Expires in {0} days").format(days)
	if days <= 15:
		return "#d97706", _("Expires in {0} days").format(days)
	return "#2563eb", _("Expires in {0} days").format(days)


def _details(doctype, doc):
	"""-> (kind, title, [(label, value), ...])"""
	if doctype == "DEM Official Documents":
		return (
			_("Official Document"),
			doc.document_type,
			[
				(_("Document Type"), doc.document_type),
				(_("Document Number"), doc.document_number),
				(_("Entity"), doc.dem_entity),
				(_("Company"), doc.dem_company),
			],
		)
	if doctype == "DEM Employee":
		return (
			_("Employee ID / Iqama"),
			doc.employee_name,
			[
				(_("Employee"), doc.employee_name),
				(_("ID / Iqama Number"), doc.id_iqama_number),
				(_("Profession"), doc.profession),
				(_("Entity"), doc.dem_entity),
				(_("Company"), doc.dem_company),
			],
		)
	return (
		_("Vehicle"),
		doc.vehicle_number,
		[
			(_("Vehicle Number"), doc.vehicle_number),
			(_("Make / Model"), " ".join(filter(None, [doc.make, doc.model]))),
			(_("Entity"), doc.dem_entity),
			(_("Company"), doc.dem_company),
		],
	)


def build_reminder_email(doctype, name, expiry_field):
	doc = frappe.get_doc(doctype, name)
	color, headline = _urgency(doc.days_left)
	kind, title, rows = _details(doctype, doc)
	rows += [(_("Expiry Date"), formatdate(doc.get(expiry_field))), (_("Status"), doc.status)]
	table = "".join(
		f'<tr><td style="padding:8px 0;color:#6b7280;width:38%;font-size:14px">{escape_html(str(l))}</td>'
		f'<td style="padding:8px 0;color:#111827;font-size:14px;font-weight:500">{escape_html(str(v or "-"))}</td></tr>'
		for l, v in rows
	)
	url = get_url_to_form(doctype, name)
	html = f"""
<div style="max-width:560px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden">
  <div style="background:{color};color:#fff;padding:18px 24px">
    <div style="font-size:12px;letter-spacing:.6px;text-transform:uppercase;opacity:.9">{escape_html(str(kind))} &middot; {_("Expiry Reminder")}</div>
    <div style="font-size:22px;font-weight:700;margin-top:4px">{escape_html(str(title))}</div>
    <div style="font-size:15px;margin-top:2px">{escape_html(str(headline))}</div>
  </div>
  <div style="padding:20px 24px;background:#fff">
    <table style="width:100%;border-collapse:collapse">{table}</table>
    <div style="margin-top:22px">
      <a href="{url}" style="background:{color};color:#fff;text-decoration:none;padding:10px 20px;border-radius:6px;font-size:14px;font-weight:600;display:inline-block">{_("Open in DEM")}</a>
    </div>
    <p style="margin:18px 0 0;color:#6b7280;font-size:12px">{_("After renewal, open the record and use the Renew button to enter the new expiry date.")}</p>
  </div>
</div>"""
	subject = f"[DEM] {title} - {headline.lower()} ({doc.dem_company})"
	return subject, html
