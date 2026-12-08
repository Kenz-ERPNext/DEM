// The expiry status the server sets ("Valid", "Expiring Soon", "Expired", or "No Expiry" for a
// record without an expiry date), as a key for tokens.status and a label.

import type { StatusKey } from "@/theme/tokens";

const KEYS: Record<string, StatusKey> = {
	Valid: "valid",
	"Expiring Soon": "soon",
	Expired: "expired",
	"No Expiry": "none",
};

export const STATUS_LABEL: Record<StatusKey, string> = {
	valid: "Valid",
	soon: "Expiring Soon",
	expired: "Expired",
	none: "No expiry",
};

export const statusKey = (status?: string | null): StatusKey => KEYS[status ?? ""] ?? "none";

/** The status text the server stores and filters by. */
export const STATUS_API: Record<StatusKey, string> = {
	valid: "Valid",
	soon: "Expiring Soon",
	expired: "Expired",
	none: "No Expiry",
};
