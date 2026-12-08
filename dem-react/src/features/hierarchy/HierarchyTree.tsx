// The hierarchy's nodes: clients (and "Direct companies" for companies without a client),
// their companies and the companies' entities. The same nodes draw both layouts.
// With `accordion` (the vertical list) everything starts closed: all clients are listed, a
// click opens one level, and opening a client closes the others. Without it (the canvas)
// everything is open.

import { BankOutlined, FolderOutlined, UserOutlined } from "@ant-design/icons";
import { useState } from "react";

import { plural } from "@/lib/format";

import EntityNode from "./EntityNode";
import TreeNode from "./TreeNode";
import { StartOpen } from "./treeOpen";
import { companyRecords, countStatuses, type Hierarchy, type TreeCompany } from "./useHierarchy";

function CompanyNode({ company, index }: { company: TreeCompany; index: number }) {
	const records = companyRecords(company);
	return (
		<TreeNode
			kind="company"
			index={index}
			icon={<BankOutlined />}
			title={company.name}
			subtitle={plural(company.entities.length, "entity", "entities")}
			counts={countStatuses(records)}
			total={records.length}
		>
			{company.entities.map((e, i) => (
				<EntityNode key={e.name} entity={e} index={i} />
			))}
		</TreeNode>
	);
}

const DIRECT = "\u0000direct"; // key of "Direct companies" (no client can be named this)

export default function HierarchyTree({
	tree,
	accordion = false,
}: {
	tree: Hierarchy;
	accordion?: boolean;
}) {
	const [openKey, setOpenKey] = useState<string | null>(null);
	const control = (key: string) =>
		accordion
			? {
					open: openKey === key,
					onToggle: () => setOpenKey((current) => (current === key ? null : key)),
				}
			: {};
	return (
		<StartOpen.Provider value={!accordion}>
			{tree.clients.map((client, i) => (
				<TreeNode
					key={client.name}
					kind="client"
					index={i}
					icon={<UserOutlined />}
					title={client.name}
					subtitle={plural(client.companies.length, "company", "companies")}
					{...control(client.name)}
				>
					{client.companies.map((c, j) => (
						<CompanyNode key={c.name} company={c} index={j} />
					))}
				</TreeNode>
			))}
			{!!tree.direct_companies.length && (
				<TreeNode
					kind="client"
					index={tree.clients.length}
					icon={<FolderOutlined />}
					title="Direct companies"
					subtitle="no client"
					{...control(DIRECT)}
				>
					{tree.direct_companies.map((c, j) => (
						<CompanyNode key={c.name} company={c} index={j} />
					))}
				</TreeNode>
			)}
		</StartOpen.Provider>
	);
}
