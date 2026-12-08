import { describe, expect, it } from "vitest";

import { STATUS_API, STATUS_LABEL, statusKey } from "./status";

describe("statusKey", () => {
	it("maps what the server sets", () => {
		expect(statusKey("Valid")).toBe("valid");
		expect(statusKey("Expiring Soon")).toBe("soon");
		expect(statusKey("Expired")).toBe("expired");
	});
	it("reads the No Expiry status of a record without an expiry date", () => {
		expect(statusKey("No Expiry")).toBe("none");
	});
	it("treats empty or unknown as no expiry", () => {
		expect(statusKey("")).toBe("none");
		expect(statusKey(null)).toBe("none");
		expect(statusKey("Whatever")).toBe("none");
	});
	it("round-trips through the API text", () => {
		for (const [key, text] of Object.entries(STATUS_API)) {
			expect(statusKey(text)).toBe(key);
			expect(STATUS_LABEL[key as keyof typeof STATUS_API].toLowerCase()).toBe(
				text.toLowerCase(),
			);
		}
	});
});
