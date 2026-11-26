// The app frame: soft background, glass rail on the left, top bar and the current page.

import { Outlet } from "react-router";

import AppBackground from "./AppBackground";
import SideRail from "./SideRail";
import TopBar from "./TopBar";

export default function AppLayout() {
	return (
		<div className="dem-shell">
			<AppBackground />
			<SideRail />
			<main className="dem-main">
				<TopBar />
				<Outlet />
			</main>
		</div>
	);
}
