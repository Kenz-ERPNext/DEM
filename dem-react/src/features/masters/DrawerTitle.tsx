// The drawer's header: the page's icon, "New client" / "Edit client" and a hint line.

import { iconFor } from "@/config/icons";
import { tokens } from "@/theme/tokens";

import type { MasterDef } from "./types";

export default function DrawerTitle({ def, record }: { def: MasterDef; record: string }) {
	const editing = !!record;
	return (
		<div style={{ display: "flex", alignItems: "center", gap: tokens.space.md }}>
			<span
				style={{
					display: "grid",
					placeItems: "center",
					width: 40,
					height: 40,
					borderRadius: tokens.radius.md + 2,
					background: tokens.color.primary,
					color: tokens.color.onPrimary,
					fontSize: 18,
				}}
			>
				{iconFor(def.key)}
			</span>
			<div>
				<div
					style={{
						fontFamily: tokens.font.display,
						fontSize: tokens.font.size.lg,
						fontWeight: 600,
						lineHeight: 1.2,
					}}
				>
					{editing
						? `Edit ${def.single.toLowerCase()}`
						: `New ${def.single.toLowerCase()}`}
				</div>
				<div
					style={{
						color: tokens.color.textMuted,
						fontSize: tokens.font.size.sm,
						fontWeight: 400,
					}}
				>
					{editing ? record : "Fields marked * are required"}
				</div>
			</div>
		</div>
	);
}
