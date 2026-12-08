import { describe, expect, it } from "vitest";

import { canManage, hasDemAccess } from "./roles";

describe("hasDemAccess", () => {
	it("follows what the server says", () => {
		expect(hasDemAccess({ user: "a", has_access: true })).toBe(true);
		expect(hasDemAccess({ user: "a", has_access: false })).toBe(false);
	});
	it("keeps a guest or an incomplete boot out", () => {
		expect(hasDemAccess({ user: "Guest" })).toBe(false);
	});
});

describe("canManage", () => {
	it("is only for managers", () => {
		expect(canManage({ user: "a", has_access: true, can_manage: true })).toBe(true);
		expect(canManage({ user: "a", has_access: true })).toBe(false);
	});
});
