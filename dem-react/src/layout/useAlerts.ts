// The DEM alerts of the signed-in user (made by the reminder job): the latest few for the bell,
// a paged list for the Alerts page, the unread count, and marking them read (Frappe's
// Notification Log methods). The bell refreshes every minute.

import { useInvalidate, useList, type CrudFilters } from "@refinedev/core";

import { getBoot } from "@/lib/boot";
import { callMethod } from "@/lib/frappe";

export interface Alert {
	name: string;
	subject: string;
	creation: string;
	document_type: string;
	document_name: string;
	read: 0 | 1;
}

const REFRESH_MS = 60_000;
const LOG = "frappe.desk.doctype.notification_log.notification_log";
const FIELDS = ["name", "subject", "creation", "document_type", "document_name", "read"];

const mine = (): CrudFilters => [
	{ field: "for_user", operator: "eq", value: getBoot().user },
	{ field: "document_type", operator: "contains", value: "DEM" },
];

/** `pageSize` latest alerts (read or not) of the page `current`; `unreadOnly` hides the read ones. */
export function useAlertList(pageSize: number, current = 1, unreadOnly = false) {
	const filters = unreadOnly ? [...mine(), { field: "read", operator: "eq", value: 0 }] : mine();
	const { query } = useList<Alert>({
		resource: "Notification Log",
		filters: filters as CrudFilters,
		sorters: [{ field: "creation", order: "desc" }],
		pagination: { pageSize, currentPage: current },
		meta: { fields: FIELDS },
		queryOptions: { refetchInterval: REFRESH_MS },
	});
	return {
		alerts: query.data?.data ?? [],
		total: query.data?.total ?? 0,
		loading: query.isLoading,
	};
}

export function useAlerts(pageSize = 6) {
	const invalidate = useInvalidate();
	const { alerts } = useAlertList(pageSize);
	const { total: unread } = useAlertList(1, 1, true);
	const refresh = () => invalidate({ resource: "Notification Log", invalidates: ["list"] });

	return {
		alerts,
		unread,
		markRead: async (name: string) => (
			await callMethod(`${LOG}.mark_as_read`, { docname: name }),
			refresh()
		),
		markAllRead: async () => (await callMethod(`${LOG}.mark_all_as_read`), refresh()),
	};
}
