// Between what the server stores and what the form shows: dates as dayjs, checks as
// booleans, empty text as null (so clearing a field really clears it), file tables as
// { name, file } rows (a saved row keeps its name; one without is added).

import dayjs from "dayjs";

import type { FileRow } from "./MultiAttachField";
import type { FieldDef } from "./types";

const API_DATE = "YYYY-MM-DD";

export function toFormValues(fields: FieldDef[], doc?: Record<string, unknown>) {
	const values: Record<string, unknown> = {};
	for (const f of fields) {
		const stored = doc?.[f.name];
		if (f.type === "date") values[f.name] = stored ? dayjs(String(stored)) : undefined;
		else if (f.type === "check") values[f.name] = doc ? !!stored : (f.defaultValue ?? false);
		else if (f.type === "attachments") values[f.name] = Array.isArray(stored) ? stored : [];
		else values[f.name] = stored ?? (doc ? undefined : f.defaultValue);
	}
	return values;
}

export function toPayload(fields: FieldDef[], values: Record<string, unknown>) {
	const payload: Record<string, unknown> = {};
	for (const f of fields) {
		const value = values[f.name];
		if (f.type === "date")
			payload[f.name] = value ? dayjs(value as dayjs.Dayjs).format(API_DATE) : null;
		else if (f.type === "check") payload[f.name] = value ? 1 : 0;
		else if (f.type === "attachments")
			payload[f.name] = ((value as FileRow[] | undefined) ?? []).map(({ name, file }) =>
				name ? { name, file } : { file },
			);
		else payload[f.name] = typeof value === "string" ? value.trim() || null : (value ?? null);
	}
	return payload;
}
