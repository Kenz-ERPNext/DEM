// On a record with an expiry date: the status, the date and the time left, at the top of
// the edit form.

import StatusPill from "@/components/StatusPill";
import { daysText, formatDate } from "@/lib/format";
import { statusKey } from "@/lib/status";
import { tokens } from "@/theme/tokens";

import type { MasterDef } from "./types";

export default function RecordStatus({
	def,
	doc,
}: {
	def: MasterDef;
	doc?: Record<string, unknown>;
}) {
	const dateField = def.columns.find((c) => c.kind === "date")?.field;
	const expiry = dateField ? (doc?.[dateField] as string | undefined) : undefined;
	if (!def.hasStatus || !expiry) return null;
	const status = statusKey(String(doc?.status ?? ""));
	return (
		<div
			style={{
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				gap: tokens.space.md,
				marginBottom: tokens.space.lg,
				padding: `${tokens.space.md}px ${tokens.space.lg}px`,
				borderRadius: tokens.radius.lg,
				background: tokens.status[status].bg,
			}}
		>
			<StatusPill status={status} />
			<span style={{ color: tokens.status[status].fg, fontWeight: 600 }}>
				Expires {formatDate(expiry)} · {daysText(Number(doc?.days_left))}
			</span>
		</div>
	);
}
