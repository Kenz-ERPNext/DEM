// Where to go after login: ?to= (set by the router when a page needed a login), a full
// site path such as /dem/dashboard. Only paths inside the app are allowed, so a crafted
// link cannot send the user elsewhere.

export const HOME = "/dem";
export const LOGIN = "/dem/login";
export const DASHBOARD = "/dem/dashboard";
export const FORGOT_PASSWORD = "/dem/forgot-password";

export function afterLoginPath(search: string): string {
	const target = new URLSearchParams(search).get("to");
	if (!target || !target.startsWith(`${HOME}/`) || target.startsWith("//")) return DASHBOARD;
	return target === LOGIN || target === FORGOT_PASSWORD ? DASHBOARD : target;
}
