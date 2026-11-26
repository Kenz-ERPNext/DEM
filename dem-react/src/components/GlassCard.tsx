// A frosted-glass card with an optional title row. The look is in theme/glass.css.

import type { CSSProperties, ReactNode } from "react";

interface Props {
	title?: ReactNode;
	extra?: ReactNode;
	children: ReactNode;
	className?: string;
	bodyStyle?: CSSProperties;
}

export default function GlassCard({ title, extra, children, className = "", bodyStyle }: Props) {
	return (
		<section className={`dem-glass dem-card dem-fade dem-hover ${className}`}>
			{(title || extra) && (
				<div className="dem-card-head">
					<h2>{title}</h2>
					{extra}
				</div>
			)}
			<div style={{ flex: 1, minHeight: 0, ...bodyStyle }}>{children}</div>
		</section>
	);
}
