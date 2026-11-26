// The bell: the latest DEM alerts. Unread ones have a blue dot, read ones are greyed with a
// tick. Click one to open its record (and mark it read); "View all alerts" opens the Alerts page.

import { BellOutlined, CheckCircleOutlined } from "@ant-design/icons";
import { Badge, Button, Empty, Popover } from "antd";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useState } from "react";
import { useNavigate } from "react-router";

import { recordPath } from "@/features/masters/masters";

import AlertRow from "./AlertRow";
import { useAlerts, type Alert } from "./useAlerts";

dayjs.extend(relativeTime);

export default function AlertsBell() {
	const { alerts, unread, markRead, markAllRead } = useAlerts();
	const [open, setOpen] = useState(false);
	const navigate = useNavigate();

	const openAlert = async (alert: Alert) => {
		setOpen(false);
		if (!alert.read) await markRead(alert.name);
		const path = recordPath(alert.document_type, alert.document_name);
		if (path) navigate(path);
	};

	const content = (
		<div className="dem-alerts">
			<div className="head">
				<strong>Alerts</strong>
				{unread > 0 ? (
					<span className="new">{unread} new</span>
				) : (
					<span className="caught-up">
						<CheckCircleOutlined /> All caught up
					</span>
				)}
				<Button
					type="link"
					size="small"
					disabled={unread === 0}
					onClick={() => void markAllRead()}
				>
					Mark all as read
				</Button>
			</div>
			<div className="list">
				{alerts.length === 0 && (
					<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No alerts yet" />
				)}
				{alerts.map((a) => (
					<AlertRow key={a.name} alert={a} onOpen={() => void openAlert(a)} />
				))}
			</div>
			<button
				type="button"
				className="more"
				onClick={() => {
					setOpen(false);
					navigate("/dem/alerts");
				}}
			>
				View all alerts
			</button>
		</div>
	);

	return (
		<Popover
			content={content}
			arrow={false}
			trigger="click"
			placement="bottomRight"
			overlayClassName="dem-alerts-pop"
			open={open}
			onOpenChange={setOpen}
		>
			<button
				type="button"
				className="dem-pill-btn"
				aria-label="Alerts"
				style={{ width: 42, justifyContent: "center", padding: 0 }}
			>
				<Badge count={unread} size="small" offset={[2, -2]}>
					<BellOutlined style={{ fontSize: 18 }} />
				</Badge>
			</button>
		</Popover>
	);
}
