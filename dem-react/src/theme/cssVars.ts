// Puts the tokens the CSS files need (motion.css, the hierarchy levels...) on :root as CSS variables, so the
// CSS has no values of its own.

import { tokens } from "./tokens";

export function applyCssVars(root: HTMLElement = document.documentElement) {
	const { motion, color, radius, space, status, glass, field, font, level } = tokens;
	const vars: Record<string, string> = {
		"--dem-fast": motion.fast,
		"--dem-med": motion.medium,
		"--dem-slow": motion.slow,
		"--dem-ease": motion.ease,
		"--dem-lift": motion.lift,
		"--dem-shadow": motion.shadow,
		"--dem-hover-bg": color.primaryBgSoft,
		"--dem-primary": color.primary,
		"--dem-on-primary": color.onPrimary,
		"--dem-accent": color.accent,
		"--dem-border": color.border,
		"--dem-radius": `${radius.md}px`,
		"--dem-xs": `${space.xs}px`,
		"--dem-sm": `${space.sm}px`,
		"--dem-radius-lg": `${radius.lg + 6}px`,
		"--dem-text": color.text,
		"--dem-display": font.display,
		"--dem-muted": color.textMuted,
		"--dem-grid": color.grid,
		"--dem-glass-bg": glass.bg,
		"--dem-glass-strong": glass.bgStrong,
		"--dem-glass-border": glass.border,
		"--dem-blur": glass.blur,
		"--dem-glass-shadow": glass.shadow,
		"--dem-field-base": field.base,
		"--dem-orb-a": field.orbA,
		"--dem-orb-b": field.orbB,
		"--dem-orb-c": field.orbC,
		"--dem-valid": status.valid.fg,
		"--dem-soon": status.soon.fg,
		"--dem-expired": status.expired.fg,
		"--dem-none": status.none.fg,
	};
	for (const [kind, { fill, bg }] of Object.entries(level)) {
		vars[`--dem-level-${kind}`] = fill;
		vars[`--dem-level-${kind}-bg`] = bg;
	}
	for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
}
