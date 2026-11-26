import { describe, expect, it } from "vitest";

import { companyRecords, countStatuses, type TreeCompany, type TreeRecord } from "./useHierarchy";

const rec = (status: string): TreeRecord => ({
	name: status,
	label: status,
	expiry_date: null,
	status,
	days_left: 0,
});

describe("countStatuses", () => {
	it("counts expired and expiring soon", () => {
		const c = countStatuses([
			rec("Expired"),
			rec("Expiring Soon"),
			rec("Expired"),
			rec("Valid"),
			rec(""),
		]);
		expect(c).toEqual({ expired: 2, soon: 1 });
	});
});

describe("companyRecords", () => {
	it("gathers the records of every entity", () => {
		const company = {
			name: "C",
			country: "X",
			entities: [
				{
					name: "e1",
					entity_name: "e1",
					entity_type: "Parent",
					country: "X",
					documents: [rec("Valid")],
					employees: [rec("Expired")],
					vehicles: [],
				},
				{
					name: "e2",
					entity_name: "e2",
					entity_type: "Branch",
					country: "X",
					documents: [],
					employees: [],
					vehicles: [rec("Valid")],
				},
			],
		} satisfies TreeCompany;
		expect(companyRecords(company)).toHaveLength(3);
	});
});
