// What the DEM API returns for the dashboard (dem/api/dashboard.py, expiries.py).

import type { StatusKey } from "@/theme/tokens";

export type KindKey = "documents" | "employees" | "vehicles";

export interface Counts {
	valid: number;
	expiring_soon: number;
	expired: number;
	no_expiry: number;
	total: number;
}

export interface Summary {
	totals: Counts;
	by_kind: Record<KindKey, Counts>;
	by_company: (Counts & { company: string })[];
	by_document_type: (Counts & { document_type: string })[];
}

export interface ExpiryRow {
	name: string;
	doctype: string;
	kind: "Document" | "Employee" | "Vehicle";
	label: string;
	dem_company: string;
	dem_entity: string;
	expiry_date: string;
	days_left: number;
	status: string;
}

/** Order of the segments in bars and the donut, worst first. */
export const SEGMENTS: { count: keyof Counts; status: StatusKey }[] = [
	{ count: "expired", status: "expired" },
	{ count: "expiring_soon", status: "soon" },
	{ count: "valid", status: "valid" },
	{ count: "no_expiry", status: "none" },
];
