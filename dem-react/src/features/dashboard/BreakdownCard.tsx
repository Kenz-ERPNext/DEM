// A card listing rows (companies, document types), each with a stacked status bar. Rows are
// worst first. With `limit` only that many show, then "View all N" (onViewAll).

import { Button, Empty } from "antd";

import GlassCard from "@/components/GlassCard";
import { tokens } from "@/theme/tokens";

import BreakdownRows, { type BreakdownRow } from "./BreakdownRows";

interface Props {
	title: string;
	rows: BreakdownRow[];
	badges?: boolean;
	limit?: number;
	/** What the rows are, for the "View all 12 companies" button. */
	noun?: string;
	onViewAll?: () => void;
	onPick?: (label: string) => void;
}

export default function BreakdownCard({
	title,
	rows,
	badges,
	limit,
	noun = "rows",
	onViewAll,
	onPick,
}: Props) {
	const shown = limit ? rows.slice(0, limit) : rows;
	return (
		<GlassCard
			title={title}
			bodyStyle={{
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-around",
				gap: tokens.space.lg,
			}}
		>
			{rows.length === 0 && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />}
			<BreakdownRows rows={shown} badges={badges} onPick={onPick} />
			{limit && rows.length > limit && (
				<Button
					type="link"
					onClick={onViewAll}
					style={{ alignSelf: "flex-start", padding: 0 }}
				>
					View all {rows.length} {noun}
				</Button>
			)}
		</GlassCard>
	);
}
