// Every menu item in one place: Refine resource, path, icon and menu group. The DocType pages
// come from features/masters/masters.ts; Dashboard and Hierarchy are the two other pages.
// Adding a page = adding it here and its route in AppRoutes.tsx.

import { ApartmentOutlined, DashboardOutlined, TagsOutlined } from "@ant-design/icons";
import type { ResourceProps } from "@refinedev/core";
import type { ReactNode } from "react";

import { MASTERS } from "@/features/masters/masters";
import { iconFor } from "./icons";
import { DASHBOARD, HOME } from "@/lib/redirect";

export type MenuGroup = "Overview" | "Organisation" | "Expiry tracking" | "Setup";

export interface AppResource {
	name: string;
	label: string;
	path: string;
	icon: ReactNode;
	group: MenuGroup;
}

export const appResources: AppResource[] = [
	{
		name: "dashboard",
		label: "Dashboard",
		path: DASHBOARD,
		icon: <DashboardOutlined />,
		group: "Overview",
	},
	{
		name: "hierarchy",
		label: "Hierarchy",
		path: `${HOME}/hierarchy`,
		icon: <ApartmentOutlined />,
		group: "Overview",
	},
	...MASTERS.map((m) => ({
		name: m.key,
		label: m.title,
		path: m.path,
		icon: iconFor(m.key),
		group: m.group,
	})),
];

export const MENU_GROUPS: MenuGroup[] = ["Overview", "Organisation", "Expiry tracking", "Setup"];

/** Always shown, not a dropdown: the pages used every day. */
export const PINNED_GROUP: MenuGroup = "Overview";

// kept for Refine's resource list (breadcrumbs, access control)
export const refineResources: ResourceProps[] = appResources.map((r) => ({
	name: r.name,
	list: r.path,
	meta: { label: r.label, icon: <TagsOutlined /> },
}));
