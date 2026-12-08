import { describe, expect, it } from "vitest";

import { MAX_SCALE, MIN_SCALE, fitView, zoomAt } from "./canvasMath";

describe("zoomAt", () => {
	it("keeps the point under the cursor still", () => {
		const view = zoomAt({ x: 10, y: 20, scale: 1 }, 2, 110, 120);
		expect(view.scale).toBe(2);
		// content point under the cursor: (110 - 10) / 1 = 100 -> still at 110 after zoom
		expect(view.x + 100 * view.scale).toBe(110);
		expect(view.y + 100 * view.scale).toBe(120);
	});

	it("stays within the zoom limits", () => {
		expect(zoomAt({ x: 0, y: 0, scale: 1 }, 100, 0, 0).scale).toBe(MAX_SCALE);
		expect(zoomAt({ x: 0, y: 0, scale: 1 }, 0.001, 0, 0).scale).toBe(MIN_SCALE);
	});
});

describe("fitView", () => {
	it("shrinks wide content and centres it", () => {
		const view = fitView({ width: 2000, height: 400 }, { width: 1064, height: 600 });
		expect(view.scale).toBe(0.5);
		expect(view.x).toBe(32);
		expect(view.y).toBe(72); // below the legend
	});

	it("fits tall content between the legend and the bottom", () => {
		const view = fitView({ width: 400, height: 992 }, { width: 1000, height: 600 });
		expect(view.scale).toBe(0.5);
	});

	it("never enlarges small content", () => {
		expect(fitView({ width: 200, height: 100 }, { width: 1000, height: 600 }).scale).toBe(1);
	});

	it("handles empty content", () => {
		expect(fitView({ width: 0, height: 0 }, { width: 1000, height: 600 }).scale).toBe(1);
	});
});
