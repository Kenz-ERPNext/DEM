// The numbers at the top: all records, expired, expiring soon, valid, no expiry. Click one to filter
// the page by that status; click again to clear.

import type { StatusKey } from "@/theme/tokens";

import KpiCard from "./KpiCard";
import { SEGMENTS, type Counts } from "./types";

interface Props {
	counts?: Counts;
	active?: StatusKey;
	onSelect: (status?: StatusKey) => void;
}

export default function KpiCards({ counts, active, onSelect }: Props) {
	return (
		<div className="dem-row kpis">
			<KpiCard
				status="all"
				count={counts?.total ?? 0}
				total={counts?.total ?? 0}
				selected={!active}
				onClick={() => onSelect(undefined)}
			/>
			{SEGMENTS.map(({ count, status }) => (
				<KpiCard
					key={status}
					status={status}
					count={counts?.[count] ?? 0}
					total={counts?.total ?? 0}
					selected={active === status}
					onClick={() => onSelect(active === status ? undefined : status)}
				/>
			))}
		</div>
	);
}
