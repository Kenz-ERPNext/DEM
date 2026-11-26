// "Needs attention": records that are expired or expire soon, worst first, with Renew.

import { Button, Table, type TableColumnsType } from "antd";

import GlassCard from "@/components/GlassCard";
import StatusPill from "@/components/StatusPill";
import { daysText, formatDate } from "@/lib/format";
import { statusKey } from "@/lib/status";
import { tokens } from "@/theme/tokens";

import type { ExpiryRow } from "./types";

interface Props {
	title: string;
	rows: ExpiryRow[];
	loading: boolean;
	onRenew: (row: ExpiryRow) => void;
}

export default function AttentionTable({ title, rows, loading, onRenew }: Props) {
	const columns: TableColumnsType<ExpiryRow> = [
		{
			title: "Status",
			dataIndex: "status",
			width: 150,
			render: (status: string) => <StatusPill status={statusKey(status)} />,
		},
		{
			title: "Record",
			ellipsis: true,
			render: (_, row) => (
				<div style={{ minWidth: 0 }}>
					<div style={{ fontWeight: 600 }}>{row.label}</div>
					<div style={{ color: tokens.color.textMuted, fontSize: tokens.font.size.sm }}>
						{row.kind} · {row.dem_company} ›{" "}
						{row.dem_entity.replace(`${row.dem_company}-`, "")}
					</div>
				</div>
			),
		},
		{ title: "Expiry", dataIndex: "expiry_date", width: 110, render: formatDate },
		{
			title: "Time left",
			dataIndex: "days_left",
			width: 120,
			render: (days: number, row) => (
				<span style={{ color: tokens.status[statusKey(row.status)].fg, fontWeight: 600 }}>
					{daysText(days)}
				</span>
			),
		},
		{
			title: "",
			width: 90,
			align: "right",
			render: (_, row) => (
				<Button size="small" type="primary" ghost onClick={() => onRenew(row)}>
					Renew
				</Button>
			),
		},
	];

	return (
		<GlassCard
			title={title}
			extra={<span style={{ color: tokens.color.textMuted }}>{rows.length} records</span>}
		>
			<Table
				className="dem-row-table"
				rowKey={(row) => `${row.doctype}:${row.name}`}
				columns={columns}
				dataSource={rows}
				loading={loading}
				tableLayout="fixed"
				pagination={{
					pageSize: 7,
					hideOnSinglePage: true,
					showSizeChanger: false,
					size: "small",
				}}
				scroll={{ x: 640 }}
				locale={{ emptyText: "Nothing here. Everything is up to date." }}
			/>
		</GlassCard>
	);
}
