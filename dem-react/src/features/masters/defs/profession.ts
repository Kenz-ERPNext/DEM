import { HOME } from "@/lib/redirect";

import type { MasterDef } from "../types";

export const profession: MasterDef = {
	key: "professions",
	doctype: "DEM Profession",
	title: "Professions",
	single: "Profession",
	path: `${HOME}/professions`,
	group: "Setup",
	search: ["profession_name"],
	columns: [{ field: "profession_name", title: "Profession" }],
	fields: [
		{
			name: "profession_name",
			section: "Details",
			label: "Profession",
			type: "text",
			required: true,
			lockOnEdit: true,
			wide: true,
		},
	],
};
