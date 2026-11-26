// The filter row: the company picker and the status chips. The KPI cards set the same status.

import { Select } from "antd";

import StatusChips from "@/components/StatusChips";
import type { StatusKey } from "@/theme/tokens";

interface Props {
	companies: string[];
	company?: string;
	onCompany: (company?: string) => void;
	status?: StatusKey;
	onStatus: (status?: StatusKey) => void;
}

export default function DashboardHeader({
	companies,
	company,
	onCompany,
	status,
	onStatus,
}: Props) {
	return (
		<div className="dem-filters">
			<Select
				allowClear
				showSearch
				size="large"
				placeholder="All companies"
				style={{ minWidth: 240 }}
				value={company}
				onChange={onCompany}
				options={companies.map((c) => ({ value: c, label: c }))}
			/>
			<StatusChips status={status} onChange={onStatus} />
		</div>
	);
}
