// Under the donut: how many documents, employees and vehicles make up the numbers.

import { CarOutlined, FileTextOutlined, TeamOutlined } from "@ant-design/icons";
import type { ReactNode } from "react";

import { tokens } from "@/theme/tokens";

import type { Counts, KindKey } from "./types";

const KINDS: { key: KindKey; label: string; icon: ReactNode }[] = [
	{ key: "documents", label: "Documents", icon: <FileTextOutlined /> },
	{ key: "employees", label: "Employees", icon: <TeamOutlined /> },
	{ key: "vehicles", label: "Vehicles", icon: <CarOutlined /> },
];

export default function KindChips({ byKind }: { byKind?: Record<KindKey, Counts> }) {
	return (
		<div
			style={{
				display: "flex",
				gap: tokens.space.sm,
				marginTop: tokens.space.xl,
				paddingTop: tokens.space.lg,
				borderTop: `1px solid ${tokens.color.border}`,
			}}
		>
			{KINDS.map(({ key, label, icon }) => (
				<div
					key={key}
					style={{
						flex: 1,
						padding: tokens.space.md,
						borderRadius: tokens.radius.md + 2,
						background: tokens.glass.head,
					}}
				>
					<div style={{ color: tokens.color.textMuted, fontSize: tokens.font.size.sm }}>
						{icon} {label}
					</div>
					<div
						style={{
							fontFamily: tokens.font.display,
							fontSize: tokens.font.size.xl,
							fontWeight: 600,
						}}
					>
						{byKind?.[key].total ?? 0}
					</div>
				</div>
			))}
		</div>
	);
}
