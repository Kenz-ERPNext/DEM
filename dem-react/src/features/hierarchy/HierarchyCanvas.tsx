// The horizontal hierarchy on a Figma-style canvas: a dotted board you can drag around and
// zoom, with the org chart drawn on it, a legend of the level colours and a zoom toolbar.
// Opens fitted to the screen.

import {
	CompressOutlined,
	DragOutlined,
	ZoomInOutlined,
	ZoomOutOutlined,
} from "@ant-design/icons";
import { Button, Tooltip } from "antd";
import { useRef, type CSSProperties, type ReactNode } from "react";

import { useCanvasZoom } from "./useCanvasZoom";

const GRID = 22; // spacing of the board's dots at 100%

const LEGEND = [
	["client", "Client"],
	["company", "Company"],
	["entity", "Entity"],
	["group", "Records"],
] as const;

export default function HierarchyCanvas({ children }: { children: ReactNode }) {
	const viewport = useRef<HTMLDivElement>(null);
	const content = useRef<HTMLDivElement>(null);
	const { view, fit, zoomIn, zoomOut, actualSize, handlers } = useCanvasZoom(viewport, content);

	const board: CSSProperties = {
		backgroundSize: `${GRID * view.scale}px ${GRID * view.scale}px`,
		backgroundPosition: `${view.x}px ${view.y}px`,
	};
	const sheet: CSSProperties = {
		transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
		transition: view.smooth ? "transform var(--dem-med) var(--dem-ease)" : "none",
		visibility: view.hidden ? "hidden" : undefined,
	};

	return (
		<div
			ref={viewport}
			className="dem-canvas"
			style={board}
			tabIndex={0}
			aria-label="Hierarchy canvas. Drag to move, Ctrl and scroll to zoom."
			{...handlers}
		>
			<div ref={content} className="dem-canvas-sheet" style={sheet}>
				<div className="dem-tree-h">{children}</div>
			</div>

			<div className="dem-canvas-legend" aria-label="Colours of the levels">
				{LEGEND.map(([kind, label]) => (
					<span key={kind} data-kind={kind}>
						{label}
					</span>
				))}
			</div>

			<div className="dem-canvas-hint">
				<DragOutlined /> Drag to move · Ctrl + scroll to zoom
			</div>

			<div className="dem-canvas-tools" onPointerDown={(e) => e.stopPropagation()}>
				<Tooltip title="Zoom out (−)">
					<Button type="text" icon={<ZoomOutOutlined />} onClick={zoomOut} />
				</Tooltip>
				<Tooltip title="Actual size (0)">
					<Button type="text" className="dem-canvas-pct" onClick={actualSize}>
						{Math.round(view.scale * 100)}%
					</Button>
				</Tooltip>
				<Tooltip title="Zoom in (+)">
					<Button type="text" icon={<ZoomInOutlined />} onClick={zoomIn} />
				</Tooltip>
				<Tooltip title="Fit to screen (1)">
					<Button type="text" icon={<CompressOutlined />} onClick={fit} />
				</Tooltip>
			</div>
		</div>
	);
}
