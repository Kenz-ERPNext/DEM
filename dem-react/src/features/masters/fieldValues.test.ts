import dayjs from "dayjs";
import { describe, expect, it } from "vitest";

import { toFormValues, toPayload } from "./fieldValues";
import type { FieldDef } from "./types";

const FIELDS: FieldDef[] = [
	{ name: "title", label: "Title", type: "text" },
	{ name: "due", label: "Due", type: "date" },
	{ name: "active", label: "Active", type: "check", defaultValue: true },
	{ name: "kind", label: "Kind", type: "select", options: ["A", "B"], defaultValue: "A" },
];

describe("toFormValues", () => {
	it("turns dates into dayjs and checks into booleans", () => {
		const v = toFormValues(FIELDS, { title: "x", due: "2026-12-05", active: 0, kind: "B" });
		expect(dayjs(v.due as dayjs.Dayjs).format("DD/MM/YYYY")).toBe("05/12/2026");
		expect(v.active).toBe(false);
		expect(v.kind).toBe("B");
	});
	it("starts a new record with the defaults", () => {
		const v = toFormValues(FIELDS);
		expect(v.active).toBe(true);
		expect(v.kind).toBe("A");
		expect(v.due).toBeUndefined();
	});
});

describe("toPayload", () => {
	it("sends API dates, 1/0 checks and null for empty text", () => {
		const p = toPayload(FIELDS, {
			title: "  ",
			due: dayjs("2026-12-05"),
			active: true,
			kind: "A",
		});
		expect(p).toEqual({ title: null, due: "2026-12-05", active: 1, kind: "A" });
	});
	it("clears a removed date", () => {
		expect(toPayload(FIELDS, { due: undefined }).due).toBeNull();
	});
});

describe("file tables", () => {
	const files: FieldDef[] = [{ name: "attachments", label: "Files", type: "attachments" }];

	it("start empty and load the saved rows", () => {
		expect(toFormValues(files).attachments).toEqual([]);
		const rows = [{ name: "r1", file: "/private/files/a.pdf", idx: 1 }];
		expect(toFormValues(files, { attachments: rows }).attachments).toEqual(rows);
	});

	it("send saved rows with their name and new rows without", () => {
		const p = toPayload(files, {
			attachments: [
				{ name: "r1", file: "/private/files/a.pdf" },
				{ file: "/private/files/b.png" },
			],
		});
		expect(p.attachments).toEqual([
			{ name: "r1", file: "/private/files/a.pdf" },
			{ file: "/private/files/b.png" },
		]);
	});
});
