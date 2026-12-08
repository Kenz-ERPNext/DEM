import { describe, expect, it } from "vitest";

import { barHeight } from "./month";

describe("barHeight", () => {
	it("scales to the tallest bar with a visible minimum", () => {
		expect(barHeight(10, 10)).toBe(100);
		expect(barHeight(1, 100)).toBe(6);
		expect(barHeight(0, 10)).toBe(0);
		expect(barHeight(3, 0)).toBe(0);
	});
});
