import { HOME } from "@/lib/redirect";

import type { MasterDef } from "../types";

export const entity: MasterDef = {
	key: "entities",
	doctype: "DEM Entity",
	title: "Entities",
	single: "Entity",
	path: `${HOME}/entities`,
	group: "Organisation",
	companyFilter: true,
	search: ["entity_name", "cr_number", "dem_company"],
	columns: [
		{ field: "entity_name", title: "Entity" },
		{ field: "entity_type", title: "Type", kind: "tag", width: 130 },
		{ field: "dem_company", title: "Company" },
		{ field: "client", title: "Client" },
		{ field: "country", title: "Country", width: 140 },
		{ field: "cr_number", title: "CR / registration", width: 160 },
	],
	fields: [
		{
			name: "entity_name",
			section: "Entity",
			label: "Entity name",
			type: "text",
			required: true,
			wide: true,
			help: "e.g. Jeddah Shop",
		},
		{
			name: "entity_type",
			section: "Entity",
			label: "Type",
			type: "select",
			required: true,
			options: ["Parent", "Branch", "Subsidiary"],
			help: "One Parent per company",
		},
		{
			name: "country",
			section: "Entity",
			label: "Country",
			type: "link",
			doctype: "Country",
			required: true,
		},
		{
			name: "dem_company",
			section: "Entity",
			label: "Company",
			type: "link",
			doctype: "DEM Company",
			required: true,
			lockOnEdit: true,
			wide: true,
		},
		{
			name: "cr_number",
			section: "Registration",
			label: "CR / registration number",
			type: "text",
			wide: true,
		},
	],
};
