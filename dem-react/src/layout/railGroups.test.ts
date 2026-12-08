import { describe, expect, it } from "vitest";

import { clickGroup, openGroup } from "./railGroups";

describe("openGroup", () => {
	it("opens the section of the page being viewed by default", () => {
		expect(openGroup(undefined, "/dem/documents", "Expiry tracking")).toBe("Expiry tracking");
	});
	it("follows a click on the same page", () => {
		expect(
			openGroup(
				{ path: "/dem/documents", group: "Setup" },
				"/dem/documents",
				"Expiry tracking",
			),
		).toBe("Setup");
		expect(
			openGroup(
				{ path: "/dem/documents", group: null },
				"/dem/documents",
				"Expiry tracking",
			),
		).toBeUndefined();
	});
	it("forgets the click on another page", () => {
		expect(
			openGroup({ path: "/dem/documents", group: "Setup" }, "/dem/clients", "Organisation"),
		).toBe("Organisation");
	});
});

describe("clickGroup", () => {
	it("opens a closed section and closes the open one", () => {
		expect(clickGroup("Expiry tracking", "Setup", "/p").group).toBe("Setup");
		expect(clickGroup("Expiry tracking", "Expiry tracking", "/p").group).toBeNull();
	});
});
