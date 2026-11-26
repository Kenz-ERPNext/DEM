import { describe, expect, it } from "vitest";

import type { ExpiryMonth } from "./month";
import { upcoming } from "./UpcomingDates";

const item = (date: string) => ({ label: date, company: "C", date, kind: "documents" });
const month = (...dates: string[]) => ({ items: dates.map(item) }) as ExpiryMonth;

describe("upcoming", () => {
	it("keeps today and later, earliest first, up to the limit", () => {
		const months = [month("2026-12-05", "2026-11-20"), month("2026-11-26", "2027-01-02")];
		const got = upcoming(months, new Date("2026-11-26T10:00:00Z"), 3).map((i) => i.date);
		expect(got).toEqual(["2026-11-26", "2026-12-05", "2027-01-02"]);
	});
});
