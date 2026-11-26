// All DEM alerts, newest first, with paging. Unread ones are bold; a read one has a light
// background. Click a row to open its record (and mark it read).

import { Button, Empty, Segmented, Table, Tag } from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { useNavigate } from "react-router";

import GlassCard from "@/components/GlassCard";
import { useAlertList, useAlerts, type Alert } from "@/layout/useAlerts";
import { recordPath } from "@/features/masters/masters";
import { tokens } from "@/theme/tokens";

const PAGE_SIZE = 10;

export default function AlertsPage() {
	const [unreadOnly, setUnreadOnly] = useState(false);
	const [page, setPage] = useState(1);
	const { alerts, total, loading } = useAlertList(PAGE_SIZE, page, unreadOnly);
	const { unread, markRead, markAllRead } = useAlerts(1);
	const navigate = useNavigate();

	const open = async (alert: Alert) => {
		if (!alert.read) await markRead(alert.name);
		const path = recordPath(alert.document_type, alert.document_name);
		if (path) navigate(path);
	};

	return (
		<GlassCard
			title="Alerts"
			extra={
				<div style={{ display: "flex", gap: tokens.space.md, alignItems: "center" }}>
					<Segmented
						value={unreadOnly ? "unread" : "all"}
						options={[
							{ value: "all", label: "All" },
							{ value: "unread", label: `Unread (${unread})` },
						]}
						onChange={(value) => {
							setUnreadOnly(value === "unread");
							setPage(1);
						}}
					/>
					<Button disabled={unread === 0} onClick={() => void markAllRead()}>
						Mark all as read
					</Button>
				</div>
			}
		>
			<Table<Alert>
				rowKey="name"
				loading={loading}
				dataSource={alerts}
				locale={{
					emptyText: (
						<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No alerts" />
					),
				}}
				pagination={{
					current: page,
					pageSize: PAGE_SIZE,
					total,
					showSizeChanger: false,
					hideOnSinglePage: true,
					onChange: setPage,
				}}
				onRow={(a) => ({
					onClick: () => void open(a),
					style: { cursor: "pointer", background: a.read ? tokens.color.bg : undefined },
				})}
				columns={[
					{
						title: "Alert",
						dataIndex: "subject",
						render: (subject: string, a) => (
							<span style={{ fontWeight: a.read ? 400 : 600 }}>{subject}</span>
						),
					},
					{
						title: "When",
						dataIndex: "creation",
						width: 180,
						render: (v: string) => dayjs(v).format("DD/MM/YYYY HH:mm"),
					},
					{
						title: "",
						dataIndex: "read",
						width: 90,
						render: (read: number) =>
							read ? <Tag>Read</Tag> : <Tag color="blue">New</Tag>,
					},
				]}
			/>
		</GlassCard>
	);
}
