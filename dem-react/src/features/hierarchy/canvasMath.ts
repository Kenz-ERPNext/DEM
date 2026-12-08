// Pan and zoom maths for the hierarchy canvas. A view is where the content sits in the
// viewport (x, y in screen pixels) and how much it is scaled.

export interface View {
	x: number;
	y: number;
	scale: number;
	/** Animate the move (buttons); off while dragging or scrolling so it follows the hand. */
	smooth?: boolean;
}

export interface Size {
	width: number;
	height: number;
}

export const MIN_SCALE = 0.2;
export const MAX_SCALE = 2;

export const clampScale = (scale: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));

/** Zoom by `factor` keeping the point (px, py) of the viewport still under the cursor. */
export function zoomAt(view: View, factor: number, px: number, py: number): View {
	const scale = clampScale(view.scale * factor);
	const k = scale / view.scale;
	return { scale, x: px - (px - view.x) * k, y: py - (py - view.y) * k };
}

/** Scale the content down (never up) to fit the box, centred across, below the legend. */
export function fitView(content: Size, box: Size, pad = 32, top = 72): View {
	if (!content.width || !content.height) return { x: pad, y: top, scale: 1 };
	const scale = clampScale(
		Math.min(
			1,
			(box.width - pad * 2) / content.width,
			(box.height - top - pad) / content.height,
		),
	);
	return { scale, x: (box.width - content.width * scale) / 2, y: top };
}
