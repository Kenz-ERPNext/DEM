// One horizontal bar split by expiry status (expired, soon, valid, no expiry). The segments
// grow from the left when the bar appears (and glide when the numbers change). Hover a
// segment to see its status, count and share.

import { Tooltip } from "antd";

import { SEGMENTS, type Counts } from "@/features/dashboard/types";
import { percent } from "@/lib/format";
import { useAfterFirstFrame } from "@/lib/useCountUp";
import { STATUS_LABEL } from "@/lib/status";
import { tokens } from "@/theme/tokens";

interface Props {
	counts: Counts;
	height?: number;
	/** Milliseconds to wait before growing, so a list of bars fills one after the other. */
	delay?: number;
}

export default function StackedBar({ counts, height = 10, delay = 0 }: Props) {
	const grown = useAfterFirstFrame();
	return (
		<div
			style={{
				display: "flex",
				gap: 2,
				height,
				borderRadius: height,
				overflow: "hidden",
				background: tokens.color.grid,
			}}
		>
			{SEGMENTS.map(({ count, status }) =>
				counts[count] ? (
					<Tooltip
						key={status}
						title={`${STATUS_LABEL[status]}: ${counts[count]} (${percent(counts[count], counts.total)}%)`}
					>
						<div
							className="dem-seg"
							style={{
								width: grown ? `${(counts[count] / counts.total) * 100}%` : 0,
								transitionDelay: `${delay}ms`,
								background: tokens.status[status].fill,
							}}
						/>
					</Tooltip>
				) : null,
			)}
		</div>
	);
}
