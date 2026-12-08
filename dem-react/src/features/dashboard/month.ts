// Pure helper for the "Expiries by month" chart.

export interface ExpiryItem {
	label: string;
	company: string;
	date: string;
	kind: string;
}

export interface ExpiryMonth {
	month: string;
	label: string;
	year: number;
	count: number;
	documents: number;
	employees: number;
	vehicles: number;
	/** The records, earliest expiry first. */
	items: ExpiryItem[];
}

/** Bar height as a share of the chart height; the tallest month fills it, none is 0. */
export function barHeight(count: number, max: number): number {
	return max > 0 && count > 0 ? Math.max((count / max) * 100, 6) : 0;
}
