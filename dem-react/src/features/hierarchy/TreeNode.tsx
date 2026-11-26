// One collapsible row of the hierarchy: icon, title, a small summary on the right, and the
// children below. Opening and closing slide (hierarchy.css); `index` staggers the fade-in of
// the rows when they appear.

import { RightOutlined } from "@ant-design/icons";
import { useState, type CSSProperties, type ReactNode } from "react";

import { plural } from "@/lib/format";
import { tokens } from "@/theme/tokens";

import type { StatusCounts } from "./useHierarchy";

interface Props {
	icon: ReactNode;
	title: ReactNode;
	subtitle?: string;
	counts?: StatusCounts;
	total?: number;
	defaultOpen?: boolean;
	/** Place among its neighbours: later ones fade in a little after earlier ones. */
	index?: number;
	children: ReactNode;
}

const Badge = ({ n, status }: { n: number; status: "expired" | "soon" }) =>
	n ? (
		<span
			className="dem-pop"
			style={{
				padding: "1px 9px",
				borderRadius: 999,
				fontSize: tokens.font.size.sm,
				fontWeight: 600,
				color: tokens.status[status].fg,
				background: tokens.status[status].bg,
			}}
		>
			{n} {status === "soon" ? "soon" : "expired"}
		</span>
	) : null;

export default function TreeNode({
	icon,
	title,
	subtitle,
	counts,
	total,
	defaultOpen,
	index = 0,
	children,
}: Props) {
	const [open, setOpen] = useState(!!defaultOpen);
	return (
		<div className="dem-tree-node" style={{ "--i": index } as CSSProperties}>
			<button
				type="button"
				className="dem-tree-head"
				aria-expanded={open}
				onClick={() => setOpen(!open)}
			>
				<RightOutlined className="chev" />
				<span className="dem-tree-icon">{icon}</span>
				<span style={{ flex: 1, minWidth: 0 }}>
					<strong>{title}</strong>
					{subtitle && (
						<span
							style={{
								color: tokens.color.textMuted,
								marginLeft: tokens.space.sm,
								fontSize: tokens.font.size.sm,
							}}
						>
							{subtitle}
						</span>
					)}
				</span>
				{counts && <Badge n={counts.expired} status="expired" />}
				{counts && <Badge n={counts.soon} status="soon" />}
				{total !== undefined && (
					<span style={{ color: tokens.color.textMuted, fontSize: tokens.font.size.sm }}>
						{plural(total, "record", "records")}
					</span>
				)}
			</button>
			<div className={`dem-tree-children ${open ? "open" : ""}`} aria-hidden={!open}>
				<div className="inner">{children}</div>
			</div>
		</div>
	);
}
