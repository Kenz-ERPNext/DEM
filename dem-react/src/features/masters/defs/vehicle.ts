import { HOME } from "@/lib/redirect";

import type { MasterDef } from "../types";

export const vehicle: MasterDef = {
	key: "vehicles",
	doctype: "DEM Vehicle",
	title: "Vehicles",
	single: "Vehicle",
	path: `${HOME}/vehicles`,
	group: "Expiry tracking",
	hasStatus: true,
	companyFilter: true,
	search: ["vehicle_number", "make", "model", "dem_entity"],
	columns: [
		{ field: "vehicle_number", title: "Vehicle" },
		{ field: "make", title: "Make", width: 140 },
		{ field: "model", title: "Model", width: 140 },
		{ field: "dem_entity", title: "Entity" },
		{ field: "expiry_date", title: "Expiry", kind: "date", width: 120 },
		{ field: "days_left", title: "Time left", kind: "days", width: 130 },
		{ field: "status", title: "Status", kind: "status", width: 150 },
	],
	fields: [
		{
			name: "vehicle_number",
			section: "Vehicle",
			label: "Vehicle number",
			type: "text",
			required: true,
			lockOnEdit: true,
		},
		{ name: "make", section: "Vehicle", label: "Make", type: "text" },
		{ name: "model", section: "Vehicle", label: "Model", type: "text" },
		{
			name: "dem_entity",
			section: "Assignment",
			label: "Entity",
			type: "link",
			doctype: "DEM Entity",
			required: true,
		},
		{
			name: "expiry_date",
			section: "Validity",
			label: "Registration / insurance expiry",
			type: "date",
			wide: true,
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
