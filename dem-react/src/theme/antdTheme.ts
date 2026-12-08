// Design tokens → Ant Design theme (used by ConfigProvider in App.tsx).

import type { ThemeConfig } from "antd";

import { tokens } from "./tokens";

const { color, radius, font, layout, space, glass } = tokens;

/** Form fields: a thin soft border on hover and focus, no glow around it. */
const FIELD = {
	hoverBorderColor: color.borderFocus,
	activeBorderColor: color.borderFocus,
	activeShadow: "none",
};

export const antdTheme: ThemeConfig = {
	token: {
		colorPrimary: color.primary,
		colorSuccess: color.success,
		colorWarning: color.warning,
		colorError: color.danger,
		colorInfo: color.info,
		colorLink: color.primary,
		colorText: color.text,
		colorTextSecondary: color.textMuted,
		colorBorder: color.border,
		colorBgLayout: color.bg,
		colorBgContainer: color.surface,
		borderRadius: radius.md,
		fontFamily: font.family,
		fontSize: font.size.md,
	},
	components: {
		Select: { ...FIELD, activeOutlineColor: "transparent" },
		Input: FIELD,
		DatePicker: FIELD,
		Layout: {
			headerBg: color.surface,
			headerHeight: layout.headerHeight,
			headerPadding: `0 ${space.xl}px`,
			siderBg: color.surface,
			bodyBg: color.bg,
		},
		// Every table: tinted header in the main colour, light hover, compact rows.
		Table: {
			colorBgContainer: "transparent",
			headerBg: glass.head,
			headerColor: color.primary,
			headerSplitColor: "transparent",
			headerBorderRadius: radius.md,
			rowHoverBg: color.primaryBgSoft,
			borderColor: color.border,
			cellPaddingBlock: space.md,
		},
		Segmented: {
			trackBg: color.primaryBg,
			itemColor: color.textMuted,
			itemHoverColor: color.primary,
			itemSelectedBg: color.primary,
			itemSelectedColor: color.surface,
		},
		Menu: {
			itemSelectedBg: color.primaryBg,
			itemSelectedColor: color.primary,
			itemHoverBg: color.bg,
		},
		Card: { borderRadiusLG: radius.lg },
	},
};
