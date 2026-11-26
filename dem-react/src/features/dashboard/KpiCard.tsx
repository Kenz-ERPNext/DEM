// One of the four number cards: the number counts up, the share bar grows. Click it to
// filter the page by that status; click again to clear.

import {
	CheckCircleOutlined,
	ClockCircleOutlined,
	FileOutlined,
	WarningOutlined,
} from "@ant-design/icons";
import type { CSSProperties, ReactNode } from "react";

import { percent } from "@/lib/format";
import { STATUS_LABEL } from "@/lib/status";
import { useAfterFirstFrame, useCountUp } from "@/lib/useCountUp";
import { tokens, type StatusKey } from "@/theme/tokens";

const ICONS: Record<StatusKey, ReactNode> = {
	expired: <WarningOutlined />,
	soon: <ClockCircleOutlined />,
	valid: <CheckCircleOutlined />,
	none: <FileOutlined />,
};
const HINTS: Record<StatusKey, string> = {
	expired: "need renewal now",
	soon: "within 30 days",
	valid: "more than 30 days left",
	none: "portals without a date",
};

interface Props {
	status: StatusKey;
	count: number;
	total: number;
	selected: boolean;
	onClick: () => void;
}

export default function KpiCard({ status, count, total, selected, onClick }: Props) {
	const { fg, bg, fill } = tokens.status[status];
	const share = percent(count, total);
	const shown = useCountUp(count);
	const grown = useAfterFirstFrame();
	const clickable = status !== "none";

	return (
		<button
			type="button"
			className="dem-glass dem-lift dem-fade"
			aria-pressed={selected}
			disabled={!clickable}
			onClick={onClick}
			style={
				{
					padding: tokens.space.lg + 4,
					textAlign: "left",
					cursor: clickable ? "pointer" : "default",
					color: "inherit",
					borderColor: selected ? fill : undefined,
					"--glow": fill,
					boxShadow: selected ? `0 0 0 3px ${bg}` : undefined,
				} as CSSProperties
			}
		>
			<div
				style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
			>
				<span style={{ fontWeight: 600, color: tokens.color.textMuted }}>
					{STATUS_LABEL[status]}
				</span>
				<span
					className="ic"
					style={{
						display: "grid",
						placeItems: "center",
						width: 34,
						height: 34,
						borderRadius: tokens.radius.md + 2,
						background: bg,
						color: fg,
						fontSize: 17,
					}}
				>
					{ICONS[status]}
				</span>
			</div>
			<div
				style={{
					fontFamily: tokens.font.display,
					fontSize: 42,
					fontWeight: 600,
					lineHeight: 1.15,
					margin: `${tokens.space.sm}px 0 2px`,
					fontVariantNumeric: "tabular-nums",
				}}
			>
				{shown}
			</div>
			<div style={{ color: tokens.color.textMuted, fontSize: tokens.font.size.sm }}>
				{share}% of {total} · {HINTS[status]}
			</div>
			<div
				style={{
					height: 6,
					marginTop: tokens.space.md,
					borderRadius: 6,
					background: tokens.color.grid,
					overflow: "hidden",
				}}
			>
				<div
					className="dem-seg"
					style={{
						width: grown ? `${share}%` : 0,
						height: "100%",
						background: fill,
						borderRadius: 6,
					}}
				/>
			</div>
		</button>
	);
}
