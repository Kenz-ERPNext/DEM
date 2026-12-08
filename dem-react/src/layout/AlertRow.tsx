// One alert in the bell: an icon for what it is about (document, employee, vehicle), the text,
// the time, and on the right a blue dot if unread or a tick if read. See theme/alerts.css.

import { CarOutlined, CheckOutlined, FileTextOutlined, UserOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import type { ReactNode } from "react";

import type { Alert } from "./useAlerts";

const ICONS: Record<string, ReactNode> = {
	"DEM Official Documents": <FileTextOutlined />,
	"DEM Employee": <UserOutlined />,
	"DEM Vehicle": <CarOutlined />,
};

export default function AlertRow({ alert, onOpen }: { alert: Alert; onOpen: () => void }) {
	return (
		<button type="button" className={`dem-alert${alert.read ? " read" : ""}`} onClick={onOpen}>
			<span className="ic">{ICONS[alert.document_type] ?? <FileTextOutlined />}</span>
			<span className="body">
				<span className="subject">{alert.subject}</span>
				<span className="time">{dayjs(alert.creation).fromNow()}</span>
			</span>
			{alert.read ? (
				<span className="state" title="Read">
					<CheckOutlined />
				</span>
			) : (
				<span className="dot" title="Unread" />
			)}
		</button>
	);
}
