// How dates and counts are shown. Dates are DD/MM/YYYY (the client's requirement).

import dayjs from "dayjs";

export const DATE_FORMAT = "DD/MM/YYYY";

export function formatDate(value?: string | null): string {
	return value ? dayjs(value).format(DATE_FORMAT) : "No expiry";
}

/** "in 12 days", "Today", "5 days ago". */
export function daysText(days?: number | null): string {
	if (days === null || days === undefined) return "-";
	if (days === 0) return "Today";
	const n = Math.abs(days);
	const unit = n === 1 ? "day" : "days";
	return days > 0 ? `in ${n} ${unit}` : `${n} ${unit} ago`;
}

/** "1 company", "4 companies". */
export function plural(n: number, one: string, many: string): string {
	return `${n} ${n === 1 ? one : many}`;
}

export function initials(name: string): string {
	const parts = name.split(/\s+/).filter(Boolean);
	return (parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2)).toUpperCase();
}

/** Share of `part` in `whole`, as a whole percent (0 when `whole` is 0). */
export function percent(part: number, whole: number): number {
	return whole ? Math.round((part / whole) * 100) : 0;
}
