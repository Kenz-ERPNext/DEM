// DEM design tokens: every colour, size and space the UI uses. Components get them
// through the Ant Design theme (antdTheme.ts), never as raw values.
// Colours come from the Kenz logo: navy (KENZ) is the main colour, teal (the E bar and
// the second chevron) the accent. Status colours are separate and only mean status.

export const tokens = {
	color: {
		primary: "#1E3D69",
		primaryHover: "#2A5190",
		/** Text and icons on a primary (navy) surface. */
		onPrimary: "#FFFFFF",
		primaryBg: "#E8EEF8",
		/** Lighter navy tint for hover and alternate rows. */
		primaryBgSoft: "#F2F6FC",
		/** Deep navy for the brand panel (with primary, as a gradient). */
		primaryDark: "#132A4C",
		accent: "#33B2A1",
		/** Teal dark enough for text and links on light surfaces. */
		accentText: "#1B8577",
		/** Light teal wash: the login art and soft highlights. */
		accentBg: "#E4F5F2",
		bg: "#F3F6FB",
		surface: "#FFFFFF",
		border: "#E3E8F0",
		/** A field's border on hover and focus: a soft navy, quieter than primary. */
		borderFocus: "#7A90B2",
		text: "#0F1F3D",
		textMuted: "#5B6B86",
		success: "#10B981",
		warning: "#F59E0B",
		danger: "#EF4444",
		info: "#2563EB",
		/** Bars of charts: the logo teal, deepened enough to read on white. */
		chart: "#2A9E8E",
		grid: "#E9EEF5",
	},

	/** Expiry status: `fill` for bars, dots and the donut; `fg` for text and icons (darker, so it
	 *  reads on white); `bg` a soft tint behind a pill or icon. */
	status: {
		valid: { fill: "#5CCBAA", fg: "#177A62", bg: "#E5F6F0" },
		soon: { fill: "#F4C875", fg: "#93620F", bg: "#FDF3DF" },
		expired: { fill: "#F09A94", fg: "#B0413A", bg: "#FCEBEA" },
		none: { fill: "#C2CCDC", fg: "#64748B", bg: "#EEF2F7" },
	},

	/** Levels of the hierarchy chart: `fill` for the stripe, icon and lines, `bg` a soft tint.
	 *  Kept clear of the status colours (green, amber, red), which only mean status. */
	level: {
		client: { fill: "#1E3D69", bg: "#E8EEF8" },
		company: { fill: "#1B9C8B", bg: "#E2F4F1" },
		entity: { fill: "#6D4FC2", bg: "#F0ECFB" },
		group: { fill: "#2B7BD6", bg: "#E8F1FC" },
	},

	/** Frosted-glass cards over the soft background field (see glass.css). */
	glass: {
		bg: "rgba(255, 255, 255, 0.74)",
		bgStrong: "rgba(255, 255, 255, 0.9)",
		border: "rgba(255, 255, 255, 0.9)",
		blur: "18px",
		shadow: "0 8px 30px rgba(30, 61, 105, 0.08)",
		head: "rgba(30, 61, 105, 0.05)",
	},
	/** The page background: a pale wash lit by three soft navy and teal orbs. */
	field: { base: "#F3F6FB", orbA: "#B4C8EC", orbB: "#9BE3D6", orbC: "#D5DFF5" },

	space: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 },
	radius: { sm: 6, md: 8, lg: 12, xl: 20 },
	font: {
		family: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
		display: "Sora, Inter, system-ui, sans-serif",
		size: { sm: 12, md: 14, lg: 16, xl: 20, xxl: 24, hero: 38 },
	},
	layout: { headerHeight: 56, siderWidth: 232, pageMaxWidth: 1280 },
	/** Hover and load animations (see motion.css). */
	motion: {
		fast: "150ms",
		medium: "280ms",
		slow: "600ms",
		ease: "cubic-bezier(0.2, 0, 0, 1)",
		lift: "-3px",
		shadow: "0 6px 16px rgba(30, 61, 105, 0.12)",
	},
} as const;

export type StatusKey = keyof typeof tokens.status;
