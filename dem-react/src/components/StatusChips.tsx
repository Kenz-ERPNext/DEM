// The status filter chips: All, Expired, Expiring Soon, Valid.

import { STATUS_LABEL } from "@/lib/status";
import type { StatusKey } from "@/theme/tokens";

const CHIPS: (StatusKey | undefined)[] = [undefined, "expired", "soon", "valid"];
const CHIPS_WITH_NONE: (StatusKey | undefined)[] = [...CHIPS, "none"];

interface Props {
	status?: StatusKey;
	onChange: (status?: StatusKey) => void;
	/** Also offer "No expiry" (records without an expiry date), for the lists. */
	withNone?: boolean;
}

export default function StatusChips({ status, onChange, withNone }: Props) {
	return (
		<div className="dem-filters" role="group" aria-label="Status filter">
			{(withNone ? CHIPS_WITH_NONE : CHIPS).map((chip) => (
				<button
					key={chip ?? "all"}
					type="button"
					className="dem-chip"
					aria-pressed={status === chip}
					onClick={() => onChange(chip)}
				>
					{chip ? STATUS_LABEL[chip] : "All"}
				</button>
			))}
		</div>
	);
}
