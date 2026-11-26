// A DocType page: search and filters, the table (server paging) and the add / edit drawer.
// The drawer's state is in the URL (?new=1 or ?edit=<name>), so links from the bell, the
// hierarchy and the search can open a record directly.

import { PlusOutlined } from "@ant-design/icons";
import { useList, type CrudFilter } from "@refinedev/core";
import { Button, Input, Select, Table, type TableColumnsType } from "antd";
import { useState } from "react";
import { useSearchParams } from "react-router";

import GlassCard from "@/components/GlassCard";
import StatusChips from "@/components/StatusChips";
import { STATUS_API } from "@/lib/status";
import { tokens, type StatusKey } from "@/theme/tokens";

import { renderCell } from "./cells";
import MasterFormDrawer from "./MasterFormDrawer";
import type { MasterDef } from "./types";

type Row = Record<string, unknown> & { name: string };

const PAGE_SIZE = 10;

export default function MasterListPage({ def }: { def: MasterDef }) {
	const [params, setParams] = useSearchParams();
	const [page, setPage] = useState(1);
	const [search, setSearch] = useState("");
	const [status, setStatus] = useState<StatusKey>();
	const [company, setCompany] = useState<string>();

	const filters: CrudFilter[] = [
		...(company ? [{ field: "dem_company", operator: "eq" as const, value: company }] : []),
		...(status
			? [{ field: "status", operator: "eq" as const, value: STATUS_API[status] }]
			: []),
		...(search
			? [
					{
						operator: "or" as const,
						value: def.search.map((field) => ({
							field,
							operator: "contains" as const,
							value: search,
						})),
					},
				]
			: []),
	];
	const { query } = useList<Row>({
		resource: def.doctype,
		filters,
		sorters: [{ field: "modified", order: "desc" }],
		pagination: { currentPage: page, pageSize: PAGE_SIZE },
		meta: { fields: ["name", ...def.columns.map((c) => c.field)] },
	});
	const companies = useList<Row>({
		resource: "DEM Company",
		pagination: { pageSize: 200 },
		meta: { fields: ["name"] },
		queryOptions: { enabled: !!def.companyFilter },
	});

	const record = params.has("new") ? "" : params.get("edit");
	const restart =
		<T,>(set: (value: T) => void) =>
		(value: T) => (set(value), setPage(1));

	const columns: TableColumnsType<Row> = def.columns.map((c, i) => ({
		title: c.title,
		dataIndex: c.field,
		width: c.width,
		ellipsis: true,
		render: (value: unknown, row) => {
			const cell = renderCell(c.kind, value, row);
			return i === 0 ? (
				<strong style={{ color: tokens.color.primary }}>{cell}</strong>
			) : (
				cell
			);
		},
	}));

	return (
		<>
			<GlassCard
				title={def.title}
				extra={
					<Button
						type="primary"
						icon={<PlusOutlined />}
						onClick={() => setParams({ new: "1" })}
					>
						Add {def.single.toLowerCase()}
					</Button>
				}
			>
				<div className="dem-filters" style={{ marginBottom: tokens.space.lg }}>
					<Input.Search
						allowClear
						placeholder={`Search ${def.title.toLowerCase()}`}
						style={{ width: 280 }}
						onSearch={(v) => restart(setSearch)(v.trim())}
					/>
					{def.companyFilter && (
						<Select
							allowClear
							showSearch
							placeholder="All companies"
							style={{ minWidth: 220 }}
							value={company}
							onChange={restart(setCompany)}
							options={(companies.query.data?.data ?? []).map((c) => ({
								value: c.name,
								label: c.name,
							}))}
						/>
					)}
					{def.hasStatus && (
						<StatusChips status={status} onChange={restart(setStatus)} withNone />
					)}
				</div>
				<Table<Row>
					className="dem-row-table"
					rowKey="name"
					columns={columns}
					dataSource={query.data?.data}
					loading={query.isLoading}
					scroll={{ x: "max-content" }}
					onRow={(row) => ({
						onClick: () => setParams({ edit: row.name }),
						style: { cursor: "pointer" },
					})}
					locale={{ emptyText: `No ${def.title.toLowerCase()} found` }}
					pagination={{
						current: page,
						pageSize: PAGE_SIZE,
						total: query.data?.total ?? 0,
						showSizeChanger: false,
						hideOnSinglePage: true,
						onChange: setPage,
						showTotal: (total, [from, to]) => `${from}–${to} of ${total}`,
					}}
				/>
			</GlassCard>
			<MasterFormDrawer def={def} record={record} onClose={() => setParams({})} />
		</>
	);
}
