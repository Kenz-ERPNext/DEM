import { HOME } from "@/lib/redirect";

import type { MasterDef } from "../types";

export const documentType: MasterDef = {
	key: "document-types",
	doctype: "DEM Document Type",
	title: "Document types",
	single: "Document type",
	path: `${HOME}/document-types`,
	group: "Setup",
	search: ["document_type_name", "country"],
	columns: [
		{ field: "document_type_name", title: "Document type" },
		{ field: "country", title: "Country", width: 160 },
		{ field: "is_portal", title: "Portal", kind: "check", width: 100 },
		{ field: "enabled", title: "Enabled", kind: "check", width: 100 },
	],
	fields: [
		{
			name: "document_type_name",
			section: "Details",
			label: "Document type",
			type: "text",
			required: true,
			lockOnEdit: true,
			wide: true,
		},
		{
			name: "country",
			section: "Details",
			label: "Country",
			type: "link",
			doctype: "Country",
			help: "Empty = every country",
		},
		{
			name: "is_portal",
			section: "Options",
			label: "Is portal",
			type: "check",
			help: "A portal's expiry date may stay empty",
		},
		{
			name: "enabled",
			section: "Options",
			label: "Enabled",
			type: "check",
			defaultValue: true,
		},
	],
};
