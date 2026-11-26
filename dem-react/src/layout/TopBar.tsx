// Top of every page: greeting and date on the left, search, alerts and the user menu.

import { Space } from "antd";

import { getBoot } from "@/lib/boot";

import AlertsBell from "./AlertsBell";
import GlobalSearch from "./GlobalSearch";
import UserMenu from "./UserMenu";

function greeting(hour: number): string {
	return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

export default function TopBar() {
	const now = new Date();
	const name = getBoot().full_name || getBoot().user;
	const date = new Intl.DateTimeFormat("en-GB", {
		weekday: "long",
		day: "2-digit",
		month: "long",
		year: "numeric",
	}).format(now);

	return (
		<header className="dem-topbar">
			<div className="hello">
				<h1>
					{greeting(now.getHours())}, {name}
				</h1>
				<p>{date}</p>
			</div>
			<GlobalSearch />
			<Space size={10}>
				<AlertsBell />
				<UserMenu />
			</Space>
		</header>
	);
}
