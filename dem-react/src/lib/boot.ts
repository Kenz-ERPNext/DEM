// Startup data from the server: who is logged in and what they may do.
// Production: dem/www/dem.html puts it on window. Dev server: fetched from get_boot.

export interface Boot {
	user: string;
	full_name?: string;
	roles?: string[];
	/** Has one of the staff roles (dem/roles.py): may use DEM. */
	has_access?: boolean;
	/** A manager role (System Manager, Admin, Accounts Manager): may delete. */
	can_manage?: boolean;
	is_admin?: boolean;
	csrf_token?: string;
}

declare global {
	interface Window {
		boot?: Boot;
		csrf_token?: string;
	}
}

const GUEST: Boot = { user: "Guest" };

export function getBoot(): Boot {
	return window.boot ?? GUEST;
}

export function isLoggedIn(boot: Boot = getBoot()): boolean {
	return boot.user !== "Guest";
}

/** Make sure window.boot and window.csrf_token are set before the app starts. */
export async function loadBoot(): Promise<Boot> {
	if (window.boot) return window.boot;
	const res = await fetch("/api/method/dem.api.get_boot", {
		headers: { Accept: "application/json" },
	});
	const boot: Boot = res.ok ? (await res.json()).message : GUEST;
	window.boot = boot;
	window.csrf_token = boot.csrf_token;
	return boot;
}
