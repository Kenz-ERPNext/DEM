import { describe, expect, it } from "vitest";

import { afterLoginPath, DASHBOARD, LOGIN } from "./redirect";

describe("afterLoginPath", () => {
	it("goes to the dashboard by default", () => expect(afterLoginPath("")).toBe(DASHBOARD));
	it("follows a page inside the app", () => {
		expect(afterLoginPath("?to=/dem/dashboard")).toBe("/dem/dashboard");
		expect(afterLoginPath("?to=/dem/companies?x=1")).toBe("/dem/companies?x=1");
	});
	it("ignores other sites and other apps", () => {
		expect(afterLoginPath("?to=https://evil.example/dem/x")).toBe(DASHBOARD);
		expect(afterLoginPath("?to=//evil.example")).toBe(DASHBOARD);
		expect(afterLoginPath("?to=/app/user")).toBe(DASHBOARD);
	});
	it("never loops back to the login page", () => {
		expect(afterLoginPath(`?to=${LOGIN}`)).toBe(DASHBOARD);
	});
});
