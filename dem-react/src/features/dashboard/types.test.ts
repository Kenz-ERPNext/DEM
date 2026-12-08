import { describe, expect, it } from "vitest";

import { tokens } from "@/theme/tokens";

import { SEGMENTS } from "./types";

describe("SEGMENTS", () => {
	it("lists every status once, worst first", () => {
		expect(SEGMENTS.map((s) => s.status)).toEqual(["expired", "soon", "valid", "none"]);
	});
	it("has a colour in the tokens for each status", () => {
		for (const { status } of SEGMENTS) expect(tokens.status[status].fg).toMatch(/^#/);
	});
});
