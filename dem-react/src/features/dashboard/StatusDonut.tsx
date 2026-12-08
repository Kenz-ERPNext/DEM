// Status mix as a donut, with the legend and the split by kind (documents, employees,
// vehicles) under it.

import { useState } from "react";

import GlassCard from "@/components/GlassCard";
import { percent } from "@/lib/format";
import { STATUS_LABEL } from "@/lib/status";
import { useAfterFirstFrame, useCountUp } from "@/lib/useCountUp";
import { tokens } from "@/theme/tokens";

import KindChips from "./KindChips";
import { SEGMENTS, type Counts, type KindKey } from "./types";

const SIZE = 176;
const STROKE = 18;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 4;

interface Props {
	totals?: Counts;
	byKind?: Record<KindKey, Counts>;
}

export default function StatusDonut({ totals, byKind }: Props) {
	const lengths = SEGMENTS.map(({ count }) =>
		totals?.total ? (totals[count] / totals.total) * CIRCUMFERENCE : 0,
	);
	const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0));
	// The arc (or legend row) under the pointer: the middle then shows that status.
	const [hover, setHover] = useState<number>();
	const hovered = hover === undefined ? undefined : SEGMENTS[hover];
	// the arcs draw themselves round when the donut appears; the number in the middle counts up
	const grown = useAfterFirstFrame();
	const middle = useCountUp(hovered ? (totals?.[hovered.count] ?? 0) : (totals?.total ?? 0));

	return (
		<GlassCard title="Status mix">
			<div
				style={{
					display: "flex",
					gap: tokens.space.xl,
					alignItems: "center",
					flexWrap: "wrap",
				}}
			>
				<div style={{ position: "relative", width: SIZE, height: SIZE, flex: "none" }}>
					<svg
						width={SIZE}
						height={SIZE}
						role="img"
						aria-label="Status mix"
						style={{ transform: "rotate(-90deg)" }}
					>
						<circle
							cx={SIZE / 2}
							cy={SIZE / 2}
							r={RADIUS}
							fill="none"
							stroke={tokens.color.grid}
							strokeWidth={STROKE}
						/>
						{SEGMENTS.map(({ status }, i) => (
							<circle
								key={status}
								onMouseEnter={() => setHover(i)}
								onMouseLeave={() => setHover(undefined)}
								opacity={hover === undefined || hover === i ? 1 : 0.35}
								cx={SIZE / 2}
								cy={SIZE / 2}
								r={RADIUS}
								fill="none"
								stroke={tokens.status[status].fill}
								strokeWidth={hover === i ? STROKE + 4 : STROKE}
								className="dem-arc"
								style={{
									transitionDelay: hover === undefined ? `${i * 120}ms` : "0ms",
								}}
								strokeDasharray={`${grown ? Math.max(lengths[i] - GAP, 0) : 0} ${CIRCUMFERENCE}`}
								strokeDashoffset={-starts[i]}
								strokeLinecap="round"
							/>
						))}
					</svg>
					<div
						style={{
							position: "absolute",
							inset: 0,
							display: "grid",
							placeContent: "center",
							textAlign: "center",
						}}
					>
						<div
							style={{
								fontFamily: tokens.font.display,
								fontSize: 34,
								fontWeight: 600,
								lineHeight: 1,
							}}
						>
							{middle}
						</div>
						<div
							style={{
								color: hovered
									? tokens.status[hovered.status].fg
									: tokens.color.textMuted,
							}}
						>
							{hovered ? STATUS_LABEL[hovered.status] : "records"}
						</div>
					</div>
				</div>
				<div style={{ flex: 1, minWidth: 170, display: "grid", gap: tokens.space.md }}>
					{SEGMENTS.map(({ count, status }, i) => (
						<div
							key={status}
							onMouseEnter={() => setHover(i)}
							onMouseLeave={() => setHover(undefined)}
							style={{
								display: "flex",
								alignItems: "center",
								gap: tokens.space.md,
								opacity: hover === undefined || hover === i ? 1 : 0.45,
								transition: "opacity var(--dem-fast)",
							}}
						>
							<span
								style={{
									width: 10,
									height: 10,
									borderRadius: 3,
									background: tokens.status[status].fill,
								}}
							/>
							<span style={{ flex: 1, color: tokens.color.textMuted }}>
								{STATUS_LABEL[status]}
							</span>
							<strong>{totals?.[count] ?? 0}</strong>
							<span
								style={{
									width: 38,
									textAlign: "right",
									color: tokens.color.textMuted,
									fontSize: tokens.font.size.sm,
								}}
							>
								{percent(totals?.[count] ?? 0, totals?.total ?? 0)}%
							</span>
						</div>
					))}
				</div>
			</div>
			<KindChips byKind={byKind} />
		</GlassCard>
	);
}
