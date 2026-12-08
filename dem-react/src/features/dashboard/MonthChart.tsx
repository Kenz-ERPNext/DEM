// "Expiries by month": how many records expire in each of the next months. The bars grow when
// the card appears; hover one for the split by kind. The current month is amber.

import { Tooltip } from "antd";

import GlassCard from "@/components/GlassCard";
import { useAfterFirstFrame } from "@/lib/useCountUp";
import { tokens } from "@/theme/tokens";

import { barHeight, type ExpiryMonth } from "./month";

interface Props {
	months: ExpiryMonth[];
}

export default function MonthChart({ months }: Props) {
	const grown = useAfterFirstFrame();
	const max = Math.max(0, ...months.map((m) => m.count));
	const total = months.reduce((sum, m) => sum + m.count, 0);

	return (
		<GlassCard
			title="Expiries by month"
			extra={
				<span style={{ color: tokens.color.textMuted }}>
					{total} in the next {months.length} months
				</span>
			}
		>
			<div className="dem-months" role="img" aria-label="Expiries by month">
				{months.map((m, i) => (
					<Tooltip
						key={m.month}
						title={`${m.label} ${m.year}: ${m.documents} documents, ${m.employees} employees, ${m.vehicles} vehicles`}
					>
						<div className="col">
							<span className="n">{m.count}</span>
							<div className="well">
								<div
									className={`bar${i === 0 ? " now" : ""}`}
									style={{
										height: grown ? `${barHeight(m.count, max)}%` : 0,
										transitionDelay: `${i * 70}ms`,
									}}
								/>
							</div>
							<span className="m">{m.label}</span>
						</div>
					</Tooltip>
				))}
			</div>
		</GlassCard>
	);
}
