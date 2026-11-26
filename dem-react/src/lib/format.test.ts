import { describe, expect, it } from "vitest";

import { daysText, formatDate, initials, percent, plural } from "./format";

describe("formatDate", () => {
	it("shows DD/MM/YYYY", () => expect(formatDate("2026-12-05")).toBe("05/12/2026"));
	it("says so when there is no date", () => {
		expect(formatDate(null)).toBe("No expiry");
		expect(formatDate(undefined)).toBe("No expiry");
	});
});

describe("daysText", () => {
	it("reads naturally", () => {
		expect(daysText(12)).toBe("in 12 days");
		expect(daysText(1)).toBe("in 1 day");
		expect(daysText(0)).toBe("Today");
		expect(daysText(-5)).toBe("5 days ago");
		expect(daysText(null)).toBe("-");
	});
});

describe("initials and percent", () => {
	it("takes two letters", () => {
		expect(initials("Ahmed Khan")).toBe("AK");
		expect(initials("administrator")).toBe("AD");
	});
	it("rounds and never divides by zero", () => {
		expect(percent(1, 3)).toBe(33);
		expect(percent(5, 0)).toBe(0);
	});
});

describe("plural", () => {
	it("picks one or many", () => {
		expect(plural(1, "company", "companies")).toBe("1 company");
		expect(plural(0, "company", "companies")).toBe("0 companies");
	});
});
