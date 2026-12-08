// Hierarchy: Client > Company > Entity > records, with expired and expiring-soon counts on
// every collapsed node. A company without a client is listed under "Direct companies".

import { BankOutlined, FolderOutlined, UserOutlined } from "@ant-design/icons";
import { Empty, Skeleton } from "antd";

import GlassCard from "@/components/GlassCard";
import { plural } from "@/lib/format";

import EntityNode from "./EntityNode";
import TreeNode from "./TreeNode";
import { companyRecords, countStatuses, useHierarchy, type TreeCompany } from "./useHierarchy";

function CompanyNode({ company, index }: { company: TreeCompany; index: number }) {
	const records = companyRecords(company);
	return (
		<TreeNode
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

export default function HierarchyPage() {
	const { tree, loading } = useHierarchy();
	const empty = tree && !tree.clients.length && !tree.direct_companies.length;
	return (
		<GlassCard title="Hierarchy" extra="Client › Company › Entity › records">
			{loading && <Skeleton active />}
			{empty && <Empty description="Add a client or a company to see it here" />}
			{tree?.clients.map((client, i) => (
				<TreeNode
					key={client.name}
					index={i}
					icon={<UserOutlined />}
					title={client.name}
					subtitle={plural(client.companies.length, "company", "companies")}
					defaultOpen
				>
					{client.companies.map((c, j) => (
						<CompanyNode key={c.name} company={c} index={j} />
					))}
				</TreeNode>
			))}
			{!!tree?.direct_companies.length && (
				<TreeNode
					index={tree.clients.length}
					icon={<FolderOutlined />}
					title="Direct companies"
					subtitle="no client"
					defaultOpen
				>
					{tree.direct_companies.map((c, j) => (
						<CompanyNode key={c.name} company={c} index={j} />
					))}
				</TreeNode>
			)}
		</GlassCard>
	);
}
