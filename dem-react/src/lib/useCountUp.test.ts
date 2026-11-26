import { describe, expect, it } from "vitest";

import { easeOutCubic, interpolate } from "./useCountUp";

describe("interpolate", () => {
	it("starts at the old value and ends at the new one", () => {
		expect(interpolate(0, 49, 0)).toBe(0);
		expect(interpolate(0, 49, 1)).toBe(49);
		expect(interpolate(20, 5, 1)).toBe(5);
	});
	it("counts down as well as up", () => {
		const mid = interpolate(20, 0, 0.5);
		expect(mid).toBeLessThan(20);
		expect(mid).toBeGreaterThanOrEqual(0);
	});
	it("stays inside the range for any progress", () => {
		expect(interpolate(0, 10, -1)).toBe(0);
		expect(interpolate(0, 10, 5)).toBe(10);
	});
	it("is quick at first and slow at the end", () => {
		expect(easeOutCubic(0.5)).toBeGreaterThan(0.5);
	});
});
