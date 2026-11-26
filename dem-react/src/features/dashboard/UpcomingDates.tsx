// "Upcoming expiry dates": the next records to expire, each with the day it expires and how
// long is left. Comes from the same data as the month chart.

import { Empty } from "antd";

import GlassCard from "@/components/GlassCard";
import { daysText } from "@/lib/format";

import type { ExpiryItem, ExpiryMonth } from "./month";

const SHOWN = 5;

/** The next `limit` expiries from today on, earliest first. */
export function upcoming(months: ExpiryMonth[], today: Date, limit = SHOWN): ExpiryItem[] {
	const from = today.toISOString().slice(0, 10);
	return months
		.flatMap((m) => m.items)
		.filter((item) => item.date >= from)
		.sort((a, b) => a.date.localeCompare(b.date))
		.slice(0, limit);
}

function daysLeft(date: string, today: Date): number {
	const start = new Date(today.toISOString().slice(0, 10)).getTime();
	return Math.round((new Date(date).getTime() - start) / 86_400_000);
}

export default function UpcomingDates({ months }: { months: ExpiryMonth[] }) {
	const today = new Date();
	const items = upcoming(months, today);

	return (
		<GlassCard title="Upcoming expiry dates">
			{items.length === 0 && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />}
			<div className="dem-dates">
				{items.map((item) => {
					const d = new Date(item.date);
					const left = daysLeft(item.date, today);
					return (
						<div
							key={`${item.kind}-${item.label}-${item.date}`}
							className="dem-date-row"
						>
							<span className="chip">
								<strong>{d.getDate()}</strong>
								{d.toLocaleDateString("en-GB", { month: "short" })}
							</span>
							<span className="what">
								<strong>{item.label}</strong>
								<small>
									{item.kind} · {item.company}
								</small>
							</span>
							<span className={`left${left <= 7 ? " hot" : ""}`}>
								{daysText(left)}
							</span>
						</div>
					);
				})}
			</div>
		</GlassCard>
	);
}
