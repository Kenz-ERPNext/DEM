// How one table cell is shown, by the column's kind.

import { Tag } from "antd";

import StatusPill from "@/components/StatusPill";
import { daysText, formatDate } from "@/lib/format";
import { statusKey } from "@/lib/status";
import { tokens } from "@/theme/tokens";

import type { CellKind } from "./types";

export function renderCell(
	kind: CellKind | undefined,
	value: unknown,
	row: Record<string, unknown>,
) {
	const empty = value === null || value === undefined || value === "";
	// A record without an expiry date (a portal) has no status: say so, do not leave it blank.
	if (kind === "status") return <StatusPill status={statusKey(empty ? "" : String(value))} />;
	if (kind === "date" && empty)
		return <span style={{ color: tokens.color.textMuted }}>No expiry</span>;
	if (empty) return "-";
	// days_left is 0 for such a record, which would read "Today"
	if (kind === "days" && !row.status) return "-";
	switch (kind) {
		case "date":
			return formatDate(String(value));
		case "days":
			return (
				<span
					style={{
						color: tokens.status[statusKey(String(row.status))].fg,
						fontWeight: 600,
					}}
				>
					{daysText(Number(value))}
				</span>
			);
		case "tag":
			return (
				<Tag
					color={tokens.color.primaryBg}
					style={{ color: tokens.color.primary, border: 0 }}
				>
					{String(value)}
				</Tag>
			);
		case "check":
			return value ? "Yes" : "-";
		default:
			return String(value);
	}
}
