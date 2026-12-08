// The Kenz DEM logo files (dem/public/images) and the brand gradient: the logo's navy
// flowing into its teal.

import { tokens } from "@/theme/tokens";

const IMAGES = "/assets/dem/images";

/** Full lockup, navy and teal, for light backgrounds. */
export const LOGO = `${IMAGES}/kenz-dem-logo.svg`;
/** The illustration beside the login form. */
export const LOGIN_ART = `${IMAGES}/dem-login-art.svg`;

export const BRAND_GRADIENT = (angle = 135) =>
	`linear-gradient(${angle}deg, ${tokens.color.primaryDark} 0%, ${tokens.color.primary} 45%, ${tokens.color.accent} 100%)`;
