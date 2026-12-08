// The filter row: the company picker. The status is picked with the KPI cards (click one again to clear).

import { Select } from "antd";

interface Props {
	companies: string[];
	company?: string;
	onCompany: (company?: string) => void;
}

export default function DashboardHeader({ companies, company, onCompany }: Props) {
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
		</div>
	);
}
