import { HOME } from "@/lib/redirect";

import type { MasterDef } from "../types";

export const company: MasterDef = {
	key: "companies",
	doctype: "DEM Company",
	title: "Companies",
	single: "Company",
	path: `${HOME}/companies`,
	group: "Organisation",
	search: ["company_name", "cr_no", "tax_id", "client"],
	columns: [
		{ field: "company_name", title: "Company" },
		{ field: "client", title: "Client" },
		{ field: "country", title: "Country", width: 140 },
		{ field: "cr_no", title: "CR number", width: 140 },
		{ field: "contact_person", title: "Contact person" },
		{ field: "phone", title: "Phone", width: 150 },
	],
	fields: [
		{
			name: "company_name",
			section: "Company",
			label: "Company name",
			type: "text",
			required: true,
			lockOnEdit: true,
			wide: true,
		},
		{
			name: "client",
			section: "Company",
			label: "Client",
			type: "link",
			doctype: "DEM Client",
			help: "Leave empty for a direct company",
		},
		{
			name: "country",
			section: "Company",
			label: "Country",
			type: "link",
			doctype: "Country",
			required: true,
		},
		{
			name: "cr_no",
			section: "Registration",
			label: "CR number",
			type: "text",
			help: "Must not repeat across companies",
		},
		{ name: "tax_id", section: "Registration", label: "Tax ID", type: "text" },
		{
			name: "currency",
			section: "Registration",
			label: "Currency",
			type: "link",
			doctype: "Currency",
		},
		{ name: "owner_name", section: "Contact", label: "Owner name", type: "text" },
		{ name: "contact_person", section: "Contact", label: "Contact person", type: "text" },
		{ name: "phone", section: "Contact", label: "Phone", type: "text" },
		{ name: "email", section: "Contact", label: "Email", type: "email", wide: true },
	],
};
