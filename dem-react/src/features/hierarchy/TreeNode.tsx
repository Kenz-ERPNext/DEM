// One collapsible row of the hierarchy: icon, title, a small summary on the right, and the
// children below. Opening and closing slide (hierarchy.css); `index` staggers the fade-in of
// the rows when they appear.

import { RightOutlined } from "@ant-design/icons";
import { useContext, useState, type CSSProperties, type ReactNode } from "react";

import { plural } from "@/lib/format";
import { tokens } from "@/theme/tokens";

import { StartOpen } from "./treeOpen";
import type { StatusCounts } from "./useHierarchy";

interface Props {
	/** Which level this is; the canvas colours each level (hierarchy-canvas.css). */
	kind?: "client" | "company" | "entity" | "group";
	icon: ReactNode;
	title: ReactNode;
	subtitle?: string;
	counts?: StatusCounts;
	total?: number;
	/** Open when first shown. Unset: as the tree says (StartOpen in treeOpen.ts). */
	defaultOpen?: boolean;
	/** Controlled: the parent decides (an accordion); `onToggle` asks it to change. */
	open?: boolean;
	onToggle?: () => void;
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
	kind,
	icon,
	title,
	subtitle,
	counts,
	total,
	defaultOpen,
	open: openProp,
	onToggle,
	index = 0,
	children,
}: Props) {
	const startOpen = useContext(StartOpen);
	const [ownOpen, setOwnOpen] = useState(defaultOpen ?? startOpen);
	const open = openProp ?? ownOpen;
	const toggle = onToggle ?? (() => setOwnOpen(!ownOpen));
	return (
		<div className="dem-tree-node" data-kind={kind} style={{ "--i": index } as CSSProperties}>
			<button
				type="button"
				className="dem-tree-head"
				aria-expanded={open}
				data-alert={counts?.expired ? "" : undefined}
				onClick={toggle}
			>
				<RightOutlined className="chev" />
				<span className="dem-tree-icon">{icon}</span>
				<span className="dem-tree-title" style={{ flex: 1, minWidth: 0 }}>
					<strong>{title}</strong>
					{subtitle && (
						<span
							className="dem-tree-sub"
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
