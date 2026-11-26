// The bell's data: unread DEM alerts of the signed-in user (made by the reminder job),
// refreshed every minute, and marking them read (Frappe's Notification Log methods).

import { useInvalidate, useList } from "@refinedev/core";

import { getBoot } from "@/lib/boot";
import { callMethod } from "@/lib/frappe";

export interface Alert {
	name: string;
	subject: string;
	creation: string;
	document_type: string;
	document_name: string;
}

const REFRESH_MS = 60_000;
const LOG = "frappe.desk.doctype.notification_log.notification_log";

export function useAlerts() {
	const invalidate = useInvalidate();
	const { query } = useList<Alert>({
		resource: "Notification Log",
		filters: [
			{ field: "for_user", operator: "eq", value: getBoot().user },
			{ field: "read", operator: "eq", value: 0 },
			{ field: "document_type", operator: "contains", value: "DEM" },
		],
		sorters: [{ field: "creation", order: "desc" }],
		pagination: { pageSize: 8 },
		meta: { fields: ["name", "subject", "creation", "document_type", "document_name"] },
		queryOptions: { refetchInterval: REFRESH_MS },
	});
	const refresh = () => invalidate({ resource: "Notification Log", invalidates: ["list"] });

	return {
		alerts: query.data?.data ?? [],
		total: query.data?.total ?? 0,
		markRead: async (name: string) => (
			await callMethod(`${LOG}.mark_as_read`, { docname: name }),
			refresh()
		),
		markAllRead: async () => (await callMethod(`${LOG}.mark_all_as_read`), refresh()),
	};
}
