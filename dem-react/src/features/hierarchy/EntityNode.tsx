// One entity (Parent, Branch or Subsidiary) with its documents, employees and vehicles.
// A record opens in its page's edit drawer.

import { ApartmentOutlined, CarOutlined, FileTextOutlined, TeamOutlined } from "@ant-design/icons";
import type { CSSProperties, ReactNode } from "react";
import { useNavigate } from "react-router";

import StatusPill from "@/components/StatusPill";
import { daysText, formatDate } from "@/lib/format";
import { statusKey } from "@/lib/status";
import { tokens } from "@/theme/tokens";

import { recordPath } from "../masters/masters";
import TreeNode from "./TreeNode";
import { countStatuses, entityRecords, type TreeEntity, type TreeRecord } from "./useHierarchy";

const GROUPS: {
	key: "documents" | "employees" | "vehicles";
	label: string;
	doctype: string;
	icon: ReactNode;
}[] = [
	{
		key: "documents",
		label: "Documents",
		doctype: "DEM Official Documents",
		icon: <FileTextOutlined />,
	},
	{ key: "employees", label: "Employees", doctype: "DEM Employee", icon: <TeamOutlined /> },
	{ key: "vehicles", label: "Vehicles", doctype: "DEM Vehicle", icon: <CarOutlined /> },
];

function RecordRow({
	record,
	doctype,
	index,
}: {
	record: TreeRecord;
	doctype: string;
	index: number;
}) {
	const navigate = useNavigate();
	return (
		<button
			type="button"
			className="dem-tree-row"
			style={{ "--i": index } as CSSProperties}
			onClick={() => navigate(recordPath(doctype, record.name) ?? "")}
		>
			<StatusPill status={statusKey(record.status)} />
			<span style={{ flex: 1, minWidth: 0 }}>{record.label}</span>
			<span style={{ color: tokens.color.textMuted, fontSize: tokens.font.size.sm }}>
				{record.expiry_date
					? `${formatDate(record.expiry_date)} · ${daysText(record.days_left)}`
					: "No expiry"}
			</span>
		</button>
	);
}

export default function EntityNode({ entity, index }: { entity: TreeEntity; index: number }) {
	const records = entityRecords(entity);
	return (
		<TreeNode
			kind="entity"
			index={index}
			icon={<ApartmentOutlined />}
			title={entity.entity_name}
			subtitle={`${entity.entity_type} · ${entity.country}`}
			counts={countStatuses(records)}
			total={records.length}
		>
			{GROUPS.map(({ key, label, doctype, icon }, g) =>
				entity[key].length ? (
					<TreeNode
						key={key}
						kind="group"
						index={g}
						icon={icon}
						title={label}
						total={entity[key].length}
						counts={countStatuses(entity[key])}
					>
						{entity[key].map((r, i) => (
							<RecordRow key={r.name} record={r} doctype={doctype} index={i} />
						))}
					</TreeNode>
				) : null,
			)}
		</TreeNode>
	);
}
