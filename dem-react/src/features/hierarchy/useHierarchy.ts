// The Client > Company > Entity tree with each entity's records (dem.api.get_hierarchy).

import { useCustom } from "@refinedev/core";

export interface TreeRecord {
	name: string;
	label: string;
	expiry_date: string | null;
	status: string;
	days_left: number;
}

export interface TreeEntity {
	name: string;
	entity_name: string;
	entity_type: string;
	country: string;
	documents: TreeRecord[];
	employees: TreeRecord[];
	vehicles: TreeRecord[];
}

export interface TreeCompany {
	name: string;
	country: string;
	entities: TreeEntity[];
}

export interface Hierarchy {
	clients: { name: string; companies: TreeCompany[] }[];
	direct_companies: TreeCompany[];
}

export function useHierarchy() {
	const { query } = useCustom<Hierarchy>({ url: "dem.api.get_hierarchy", method: "get" });
	return { tree: query.data?.data, loading: query.isLoading };
}

export interface StatusCounts {
	expired: number;
	soon: number;
}

/** How many of the records are expired or expiring soon (shown on collapsed nodes). */
export function countStatuses(records: TreeRecord[]): StatusCounts {
	return {
		expired: records.filter((r) => r.status === "Expired").length,
		soon: records.filter((r) => r.status === "Expiring Soon").length,
	};
}

export const entityRecords = (e: TreeEntity): TreeRecord[] => [
	...e.documents,
	...e.employees,
	...e.vehicles,
];
export const companyRecords = (c: TreeCompany): TreeRecord[] => c.entities.flatMap(entityRecords);
