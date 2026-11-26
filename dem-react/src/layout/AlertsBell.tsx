// The bell: unread DEM alerts. Click one to open its record (and mark it read); "Mark all
// as read" clears the list.

import { BellOutlined } from "@ant-design/icons";
import { Badge, Button, Empty, Popover } from "antd";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useState } from "react";
import { useNavigate } from "react-router";

import { recordPath } from "@/features/masters/masters";
import { tokens } from "@/theme/tokens";

import { useAlerts, type Alert } from "./useAlerts";

dayjs.extend(relativeTime);

export default function AlertsBell() {
	const { alerts, total, markRead, markAllRead } = useAlerts();
	const [open, setOpen] = useState(false);
	const navigate = useNavigate();

	const openAlert = async (alert: Alert) => {
		setOpen(false);
		await markRead(alert.name);
		const path = recordPath(alert.document_type, alert.document_name);
		if (path) navigate(path);
	};

	const content = (
		<div style={{ width: 320 }}>
			{alerts.length === 0 && (
				<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No new alerts" />
			)}
			{alerts.map((a) => (
				<button
					key={a.name}
					type="button"
					onClick={() => void openAlert(a)}
					style={{
						display: "block",
						width: "100%",
						padding: `${tokens.space.sm}px 0`,
						border: 0,
						borderBottom: `1px solid ${tokens.color.border}`,
						background: "transparent",
						textAlign: "left",
						cursor: "pointer",
						font: "inherit",
					}}
				>
					<div style={{ fontWeight: 600 }}>{a.subject}</div>
					<div style={{ color: tokens.color.textMuted, fontSize: tokens.font.size.sm }}>
						{dayjs(a.creation).fromNow()}
					</div>
				</button>
			))}
			{total > 0 && (
				<Button
					type="link"
					onClick={() => void markAllRead()}
					style={{ padding: 0, marginTop: tokens.space.sm }}
				>
					Mark all as read ({total})
				</Button>
			)}
		</div>
	);

	return (
		<Popover
			content={content}
			title="Alerts"
			trigger="click"
			placement="bottomRight"
			open={open}
			onOpenChange={setOpen}
		>
			<button
				type="button"
				className="dem-pill-btn"
				aria-label="Alerts"
				style={{ width: 42, justifyContent: "center", padding: 0 }}
			>
				<Badge count={total} size="small" offset={[2, -2]}>
					<BellOutlined style={{ fontSize: 18 }} />
				</Badge>
			</button>
		</Popover>
	);
}
