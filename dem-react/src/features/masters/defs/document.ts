import { HOME } from "@/lib/redirect";

import type { MasterDef } from "../types";

export const document: MasterDef = {
	key: "documents",
	doctype: "DEM Official Documents",
	title: "Documents",
	single: "Document",
	path: `${HOME}/documents`,
	group: "Expiry tracking",
	hasStatus: true,
	companyFilter: true,
	search: ["document_type", "document_number", "dem_entity"],
	columns: [
		{ field: "document_type", title: "Document" },
		{ field: "document_number", title: "Number", width: 150 },
		{ field: "dem_entity", title: "Entity" },
		{ field: "expiry_date", title: "Expiry", kind: "date", width: 120 },
		{ field: "days_left", title: "Time left", kind: "days", width: 130 },
		{ field: "status", title: "Status", kind: "status", width: 150 },
	],
	fields: [
		{
			name: "dem_entity",
			section: "Document",
			label: "Entity",
			type: "link",
			doctype: "DEM Entity",
			required: true,
			wide: true,
		},
		{
			name: "document_type",
			section: "Document",
			label: "Document type",
			type: "link",
			doctype: "DEM Document Type",
			query: "dem.api.document_type_query",
			queryFilters: (ctx) => ({ country: ctx.entityCountry }),
			required: true,
			help: "Only types for the entity's country",
		},
		{
			name: "document_number",
			section: "Document",
			label: "Document number",
			type: "text",
			help: "Portals: account or subscription number",
		},
		{
			name: "expiry_date",
			section: "Validity",
			label: "Expiry date",
			type: "date",
			help: "Portals may stay empty",
		},
		{
			name: "calendar_type",
			section: "Validity",
			label: "Calendar",
			type: "select",
			options: ["Gregorian", "Hijri"],
			defaultValue: "Gregorian",
		},
		{
			name: "attachment",
			section: "Attachment",
			label: "Supporting file",
			type: "attach",
			wide: true,
		},
	],
};
