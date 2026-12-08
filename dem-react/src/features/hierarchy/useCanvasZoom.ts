// Figma-style pan and zoom for the hierarchy canvas: drag anywhere to move, scroll to move,
// Ctrl/⌘ + scroll (or a trackpad pinch) to zoom at the cursor, and buttons/keys to zoom in,
// zoom out, go back to 100% or fit everything on screen. A drag never counts as a click,
// so cards only open when they are clicked, not when the canvas is dragged over them.

import {
	useEffect,
	useRef,
	useState,
	type KeyboardEvent,
	type MouseEvent,
	type PointerEvent,
	type RefObject,
} from "react";

import { fitView, zoomAt, type View } from "./canvasMath";

const STEP = 1.2;
const DRAG_START = 4; // pixels the pointer must move before it is a drag

const view0: View = { x: 0, y: 0, scale: 1 };

type Div = RefObject<HTMLDivElement | null>;

function measureFit(viewport: Div, content: Div): View | null {
	const box = viewport.current?.getBoundingClientRect();
	const el = content.current;
	if (!box || !el) return null;
	return fitView({ width: el.offsetWidth, height: el.offsetHeight }, box);
}

export function useCanvasZoom(viewport: Div, content: Div) {
	// Hidden until the first fit, so the chart never shows at the wrong size.
	const [view, setView] = useState<View & { hidden?: boolean }>({
		x: 0,
		y: 0,
		scale: 1,
		hidden: true,
	});
	const drag = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
	const dragged = useRef(false);

	const centre = () => {
		const box = viewport.current?.getBoundingClientRect();
		return box ? [box.width / 2, box.height / 2] : [0, 0];
	};
	const fit = () => {
		const fitted = measureFit(viewport, content);
		if (fitted) setView({ ...fitted, smooth: true });
	};
	const zoomBy = (factor: number) => {
		const [cx, cy] = centre();
		setView((v) => ({ ...zoomAt(v, factor, cx, cy), smooth: true }));
	};
	const zoomIn = () => zoomBy(STEP);
	const zoomOut = () => zoomBy(1 / STEP);
	const actualSize = () => zoomBy(1 / view.scale);

	// Open fitted to the screen (on the next frame, once the chart has its size).
	useEffect(() => {
		const id = requestAnimationFrame(() => setView(measureFit(viewport, content) ?? view0));
		return () => cancelAnimationFrame(id);
	}, [viewport, content]);

	// Wheel: a passive listener cannot stop the page from scrolling, so add it by hand.
	useEffect(() => {
		const el = viewport.current;
		if (!el) return;
		const onWheel = (e: WheelEvent) => {
			e.preventDefault();
			if (e.ctrlKey || e.metaKey) {
				const r = el.getBoundingClientRect();
				const factor = Math.exp(-e.deltaY * 0.0025);
				setView((v) => zoomAt(v, factor, e.clientX - r.left, e.clientY - r.top));
			} else {
				setView((v) => ({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY, smooth: false }));
			}
		};
		el.addEventListener("wheel", onWheel, { passive: false });
		return () => el.removeEventListener("wheel", onWheel);
	}, [viewport]);

	const handlers = {
		onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
			if (e.button !== 0) return;
			drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
			dragged.current = false;
		},
		onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
			const d = drag.current;
			if (!d) return;
			const dx = e.clientX - d.x;
			const dy = e.clientY - d.y;
			if (!dragged.current) {
				if (Math.hypot(dx, dy) < DRAG_START) return;
				dragged.current = true;
				e.currentTarget.setPointerCapture(e.pointerId);
			}
			setView((v) => ({ ...v, x: d.vx + dx, y: d.vy + dy, smooth: false }));
		},
		onPointerUp: () => {
			drag.current = null;
		},
		onClickCapture: (e: MouseEvent) => {
			if (!dragged.current) return;
			e.stopPropagation();
			e.preventDefault();
			dragged.current = false;
		},
		onKeyDown: (e: KeyboardEvent) => {
			const action = { "+": zoomIn, "=": zoomIn, "-": zoomOut, "0": actualSize, "1": fit }[
				e.key
			];
			if (!action) return;
			e.preventDefault();
			action();
		},
	};

	return { view, fit, zoomIn, zoomOut, actualSize, handlers };
}
