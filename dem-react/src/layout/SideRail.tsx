// The glass rail on the left: the logo, then the pages. Dashboard and Hierarchy are always
// shown; Organisation, Expiry tracking and Setup are an accordion (one open at a time, the page being
// viewed opens its own). On a phone the rail is a bar at the bottom with every page (rail.css).

import { DownOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

import { appResources, MENU_GROUPS, PINNED_GROUP } from "@/config/resources";
import { LOGO } from "@/lib/brand";

import RailItem from "./RailItem";
import { clickGroup, openGroup, type Choice } from "./railGroups";

export default function SideRail() {
	const { pathname } = useLocation();
	const navigate = useNavigate();
	const [choice, setChoice] = useState<Choice>();
	const active = appResources.find((page) => page.path === pathname)?.group;
	const open = openGroup(choice, pathname, active);

	return (
		<aside className="dem-rail dem-glass">
			<img className="logo" src={LOGO} alt="Kenz DEM" />
			<nav aria-label="Pages">
				{MENU_GROUPS.map((group) => {
					const pages = appResources.filter((page) => page.group === group);
					if (group === PINNED_GROUP) {
						return (
							<div key={group} className="dem-rail-group pinned">
								{pages.map((page, i) => (
									<RailItem
										key={page.name}
										page={page}
										active={pathname === page.path}
										index={i}
										focusable
										onGo={navigate}
									/>
								))}
							</div>
						);
					}
					const isOpen = open === group;
					return (
						<div key={group} className={`dem-rail-group ${isOpen ? "" : "collapsed"}`}>
							<button
								type="button"
								className="dem-rail-title"
								aria-expanded={isOpen}
								onClick={() => setChoice(clickGroup(open, group, pathname))}
							>
								{group}
								<DownOutlined className="chev" />
							</button>
							<div className="dem-rail-items">
								<div className="inner">
									{pages.map((page, i) => (
										<RailItem
											key={page.name}
											page={page}
											active={pathname === page.path}
											index={i}
											focusable={isOpen}
											onGo={navigate}
										/>
									))}
								</div>
							</div>
						</div>
					);
				})}
			</nav>
		</aside>
	);
}
