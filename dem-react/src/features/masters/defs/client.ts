import { HOME } from "@/lib/redirect";

import type { MasterDef } from "../types";

export const client: MasterDef = {
	key: "clients",
	doctype: "DEM Client",
	title: "Clients",
	single: "Client",
	path: `${HOME}/clients`,
	group: "Organisation",
	search: ["client_name", "contact_person", "email", "phone"],
	columns: [
		{ field: "client_name", title: "Client" },
		{ field: "contact_person", title: "Contact person" },
		{ field: "email", title: "Email" },
		{ field: "phone", title: "Phone" },
		{ field: "disabled", title: "Disabled", kind: "check", width: 100 },
	],
	fields: [
		{
			name: "client_name",
			section: "Details",
			label: "Client name",
			type: "text",
			required: true,
			lockOnEdit: true,
			wide: true,
		},
		{ name: "contact_person", section: "Contact", label: "Contact person", type: "text" },
		{ name: "phone", section: "Contact", label: "Phone", type: "text" },
		{ name: "email", section: "Contact", label: "Email", type: "email", wide: true },
		{
			name: "disabled",
			section: "Status",
			label: "Disabled",
			type: "check",
			help: "Hides the client from new entries",
		},
	],
};
