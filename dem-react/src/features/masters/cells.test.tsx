import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderCell } from "./cells";

const text = (node: unknown) => render(<>{node}</>).container.textContent;

describe("renderCell for a record without an expiry date", () => {
	const portal = { status: "", days_left: 0 };

	it("shows a No expiry status, not a blank", () => {
		expect(text(renderCell("status", "", portal))).toBe("No expiry");
		expect(text(renderCell("status", null, portal))).toBe("No expiry");
	});
	it("says No expiry in the date column", () => {
		expect(text(renderCell("date", null, portal))).toBe("No expiry");
	});
	it("does not read days_left 0 as Today", () => {
		expect(text(renderCell("days", 0, portal))).toBe("-");
	});
});

describe("renderCell for a normal record", () => {
	it("shows the status, the date and the time left", () => {
		const row = { status: "Expired", days_left: -2 };
		expect(text(renderCell("status", "Expired", row))).toBe("Expired");
		expect(text(renderCell("date", "2026-11-24", row))).toBe("24/11/2026");
		expect(text(renderCell("days", -2, row))).toBe("2 days ago");
	});
});
