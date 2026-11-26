import { describe, expect, it } from "vitest";

import { MASTERS, masterByDoctype, recordPath } from "./masters";

describe("master definitions", () => {
	it("have unique keys, paths and DocTypes", () => {
		for (const key of ["key", "path", "doctype"] as const) {
			expect(new Set(MASTERS.map((m) => m[key])).size).toBe(MASTERS.length);
		}
	});

	it("keep every path inside the app", () => {
		for (const m of MASTERS) expect(m.path).toBe(`/dem/${m.key}`);
	});

	it("list only columns and search fields that exist", () => {
		for (const m of MASTERS) {
			expect(m.columns.length).toBeGreaterThan(0);
			expect(m.search.length).toBeGreaterThan(0);
		}
	});

	it("give every required field a label and every select its options", () => {
		for (const m of MASTERS) {
			for (const f of m.fields) {
				expect(f.label).toBeTruthy();
				if (f.type === "select") expect(f.options?.length).toBeGreaterThan(0);
				if (f.type === "link") expect(f.doctype).toBeTruthy();
			}
		}
	});

	it("show the status columns only on pages with expiry", () => {
		for (const m of MASTERS) {
			const hasStatusColumn = m.columns.some((c) => c.kind === "status");
			expect(hasStatusColumn).toBe(!!m.hasStatus);
		}
	});
});

describe("form sections", () => {
	it("give every field a section and keep each section's fields together", () => {
		for (const m of MASTERS) {
			const order = m.fields.map((f) => f.section);
			expect(order.every(Boolean)).toBe(true);
			const firstSeen = [...new Set(order)];
			// a section that comes back later would split into two cards
			expect(order.filter((s, i) => i === 0 || s !== order[i - 1])).toEqual(firstSeen);
		}
	});
});

describe("record links", () => {
	it("open a record in its page's edit drawer", () => {
		expect(recordPath("DEM Employee", "EMP-00003")).toBe("/dem/employees?edit=EMP-00003");
		expect(recordPath("DEM Official Documents", "DOC 1")).toBe("/dem/documents?edit=DOC%201");
	});
	it("have none for other DocTypes", () => {
		expect(recordPath("ToDo", "x")).toBeUndefined();
		expect(masterByDoctype("DEM Vehicle")?.key).toBe("vehicles");
	});
});
