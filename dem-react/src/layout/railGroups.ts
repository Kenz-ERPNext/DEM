// Which menu section is open. Only one at a time (an accordion). By default it is the
// section of the page being viewed; clicking a title opens that section (closing the
// others) or closes it. A click holds only for the page it was made on, so going to a page
// in another section (a link from the bell, say) opens that page's section.

import type { MenuGroup } from "@/config/resources";

export interface Choice {
	/** The page the click was made on. */
	path: string;
	/** The section the user left open, or null when they closed it. */
	group: MenuGroup | null;
}

export function openGroup(
	choice: Choice | undefined,
	pathname: string,
	active?: MenuGroup,
): MenuGroup | undefined {
	return choice && choice.path === pathname ? (choice.group ?? undefined) : active;
}

/** The choice a click on `group`'s title makes. */
export function clickGroup(
	current: MenuGroup | undefined,
	group: MenuGroup,
	pathname: string,
): Choice {
	return { path: pathname, group: current === group ? null : group };
}
