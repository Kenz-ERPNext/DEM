// Data for the dashboard: the summary, the records that need attention and renewing a record
// (dem/api/*.py).

import { useCustom, useCustomMutation } from "@refinedev/core";
import { useQueryClient } from "@tanstack/react-query";

import type { ExpiryMonth } from "./month";
import type { ExpiryRow, Summary } from "./types";

/** "Needs attention" shows records that expire within this many days (or already did). */
const WITHIN_DAYS = 30;

/** `status` (the API text) counts only records with that status. */
export function useSummary(company?: string, status?: string) {
	const { query } = useCustom<Summary>({
		url: "dem.api.get_dashboard_summary",
		method: "get",
		config: { query: { company, status } },
	});
	return { summary: query.data?.data, loading: query.isLoading };
}

export function useExpiries(company?: string, status?: string) {
	const { query } = useCustom<ExpiryRow[]>({
		url: "dem.api.get_upcoming_expiries",
		method: "get",
		config: { query: { company, status, within_days: WITHIN_DAYS } },
	});
	return { rows: query.data?.data ?? [], loading: query.isLoading };
}

/** Renew one record, then refresh the dashboard. */
export function useDashboardActions() {
	const { mutateAsync } = useCustomMutation();
	const queryClient = useQueryClient();
	const call = async (url: string, payload: Record<string, unknown>) => {
		const result = await mutateAsync({ url, method: "post", values: payload });
		await queryClient.invalidateQueries();
		return result;
	};
	return {
		renew: (row: ExpiryRow, newExpiry: string, documentNumber?: string) =>
			call("dem.api.renew", {
				doctype: row.doctype,
				name: row.name,
				new_expiry: newExpiry,
				document_number: documentNumber,
			}),
	};
}

/** Records expiring in each of the next six months. */
export function useExpiryCalendar(company?: string) {
	const { query } = useCustom<ExpiryMonth[]>({
		url: "dem.api.get_expiry_calendar",
		method: "get",
		config: { query: { company } },
	});
	return query.data?.data ?? [];
}
