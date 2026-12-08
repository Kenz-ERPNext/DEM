// A small coloured pill for an expiry status: dot and label in the status colours.

import { STATUS_LABEL } from "@/lib/status";
import { tokens, type StatusKey } from "@/theme/tokens";

export default function StatusPill({ status, label }: { status: StatusKey; label?: string }) {
	const { fg, bg, fill } = tokens.status[status];
	return (
		<span
			style={{
				display: "inline-flex",
				alignItems: "center",
				gap: tokens.space.sm - 2,
				padding: `2px ${tokens.space.md}px 2px ${tokens.space.sm}px`,
				borderRadius: tokens.radius.xl,
				background: bg,
				color: fg,
				fontSize: tokens.font.size.sm,
				fontWeight: 600,
				whiteSpace: "nowrap",
			}}
		>
			<span style={{ width: 6, height: 6, borderRadius: "50%", background: fill }} />
			{label ?? STATUS_LABEL[status]}
		</span>
	);
}
