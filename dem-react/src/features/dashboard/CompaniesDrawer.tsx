// "View all companies": every company with its status bar, searchable. Picking one filters
// the dashboard to it.

import { SearchOutlined } from "@ant-design/icons";
import { Drawer, Empty, Input } from "antd";
import { useState } from "react";

import { tokens } from "@/theme/tokens";

import BreakdownRows, { type BreakdownRow } from "./BreakdownRows";

interface Props {
	open: boolean;
	rows: BreakdownRow[];
	onClose: () => void;
	onPick: (company: string) => void;
}

export default function CompaniesDrawer({ open, rows, onClose, onPick }: Props) {
	const [text, setText] = useState("");
	const shown = rows.filter((r) => r.label.toLowerCase().includes(text.trim().toLowerCase()));
	return (
		<Drawer
			open={open}
			onClose={onClose}
			width={480}
			title={`All companies (${rows.length})`}
			destroyOnHidden
		>
			<Input
				allowClear
				size="large"
				prefix={<SearchOutlined />}
				placeholder="Search companies"
				value={text}
				onChange={(e) => setText(e.target.value)}
				style={{ marginBottom: tokens.space.xl }}
			/>
			<div style={{ display: "grid", gap: tokens.space.xl }}>
				<BreakdownRows
					rows={shown}
					badges
					onPick={(company) => (onPick(company), onClose())}
				/>
			</div>
			{shown.length === 0 && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />}
		</Drawer>
	);
}
