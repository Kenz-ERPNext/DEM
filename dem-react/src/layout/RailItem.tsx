// One page row of the rail: icon and label. `index` staggers the slide-in (rail.css).

import type { CSSProperties } from "react";

import type { AppResource } from "@/config/resources";

interface Props {
	page: AppResource;
	active: boolean;
	index: number;
	/** False while its section is folded, so Tab skips it. */
	focusable: boolean;
	onGo: (path: string) => void;
}

export default function RailItem({ page, active, index, focusable, onGo }: Props) {
	return (
		<button
			type="button"
			tabIndex={focusable ? undefined : -1}
			aria-current={active ? "page" : undefined}
			className={`dem-rail-item ${active ? "active" : ""}`}
			style={{ "--i": index } as CSSProperties}
			onClick={() => onGo(page.path)}
		>
			<span className="ic">{page.icon}</span>
			<span>{page.label}</span>
		</button>
	);
}
