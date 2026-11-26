// Numbers that count up to their value (and from the old value to a new one, when a filter
// changes), and a flag that turns true one frame after the first render so bars and rings
// can grow from nothing. Both are skipped for people who asked for reduced motion.

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 700;

/** Starts fast, slows near the end. */
export const easeOutCubic = (progress: number): number => 1 - Math.pow(1 - progress, 3);

/** The value `progress` (0 to 1) of the way from `from` to `to`, as a whole number. */
export function interpolate(from: number, to: number, progress: number): number {
	return Math.round(from + (to - from) * easeOutCubic(Math.min(1, Math.max(0, progress))));
}

const prefersReducedMotion = (): boolean =>
	typeof window !== "undefined" &&
	!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function useCountUp(target: number, duration = DURATION_MS): number {
	const [value, setValue] = useState(0);
	const shown = useRef(0);

	useEffect(() => {
		const from = shown.current;
		const start = performance.now();
		let frame = 0;
		const tick = (now: number) => {
			const progress = (now - start) / duration;
			shown.current = interpolate(from, target, progress);
			setValue(shown.current);
			if (progress < 1) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [target, duration]);

	return prefersReducedMotion() ? target : value;
}

/** False for the first frame, then true: lets a bar or ring start empty and grow. */
export function useAfterFirstFrame(): boolean {
	const [ready, setReady] = useState(false);
	useEffect(() => {
		const frame = requestAnimationFrame(() => setReady(true));
		return () => cancelAnimationFrame(frame);
	}, []);
	return ready || prefersReducedMotion();
}
