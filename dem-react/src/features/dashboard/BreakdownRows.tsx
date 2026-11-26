// The rows of a breakdown: a label (with an optional initials badge) and a stacked status
// bar. A row can be clickable (picking a company filters the dashboard).

import StackedBar from "@/components/StackedBar";
import { initials } from "@/lib/format";
import { STATUS_LABEL } from "@/lib/status";
import { tokens } from "@/theme/tokens";

import { SEGMENTS, type Counts } from "./types";

/** The numbers behind a bar: a dot and a count for each status that has records. */
function StatusCounts({ counts }: { counts: Counts }) {
	return (
		<div className="dem-counts">
			{SEGMENTS.filter(({ count }) => counts[count] > 0).map(({ count, status }) => (
				<span key={status}>
					<i style={{ background: tokens.status[status].fill }} />
					{counts[count]} {STATUS_LABEL[status].toLowerCase()}
				</span>
			))}
		</div>
	);
}

/** Each row's bar starts this much later than the one above it. */
const ROW_STAGGER_MS = 70;

export interface BreakdownRow {
	label: string;
	counts: Counts;
}

interface Props {
	rows: BreakdownRow[];
	/** Show the first letters of the label in a badge (companies). */
	badges?: boolean;
	onPick?: (label: string) => void;
}

export default function BreakdownRows({ rows, badges, onPick }: Props) {
	return (
		<>
			{rows.map(({ label, counts }, i) => (
				<div
					key={label}
					className={onPick ? "dem-nudge" : undefined}
					role={onPick ? "button" : undefined}
					tabIndex={onPick ? 0 : undefined}
					onClick={() => onPick?.(label)}
					onKeyDown={(e) => e.key === "Enter" && onPick?.(label)}
					style={{
						display: "flex",
						alignItems: "center",
						gap: tokens.space.md,
						cursor: onPick ? "pointer" : undefined,
					}}
				>
					{badges && (
						<span
							style={{
								display: "grid",
								placeItems: "center",
								width: 40,
								height: 40,
								flex: "none",
								borderRadius: tokens.radius.md + 2,
								background: tokens.color.primaryBg,
								color: tokens.color.primary,
								fontWeight: 700,
							}}
						>
							{initials(label)}
						</span>
					)}
					<div style={{ flex: 1, minWidth: 0 }}>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								gap: tokens.space.md,
								marginBottom: 6,
							}}
						>
							<strong
								style={{
									overflow: "hidden",
									textOverflow: "ellipsis",
									whiteSpace: "nowrap",
								}}
							>
								{label}
							</strong>
							<span
								style={{
									color: tokens.color.textMuted,
									fontSize: tokens.font.size.sm,
									whiteSpace: "nowrap",
								}}
							>
								{counts.total} total
							</span>
						</div>
						<StackedBar counts={counts} delay={i * ROW_STAGGER_MS} />
						{badges && <StatusCounts counts={counts} />}
					</div>
				</div>
			))}
		</>
	);
}
