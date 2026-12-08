// Hierarchy: Client > Company > Entity > records, with expired and expiring-soon counts on
// every node. A company without a client is listed under "Direct companies".
// A toggle shows the tree as an indented list (vertical: starts closed, one level opens per
// click, one client at a time) or as an org chart on a zoomable canvas (horizontal: all
// open); the choice is remembered in this browser.

import { Empty, Segmented, Skeleton } from "antd";
import { useState } from "react";

import GlassCard from "@/components/GlassCard";

import HierarchyCanvas from "./HierarchyCanvas";
import HierarchyTree from "./HierarchyTree";
import { useHierarchy } from "./useHierarchy";

type Layout = "vertical" | "horizontal";
const LAYOUT_KEY = "dem.hierarchy.layout";

function useLayout() {
	const [layout, setLayout] = useState<Layout>(() =>
		localStorage.getItem(LAYOUT_KEY) === "horizontal" ? "horizontal" : "vertical",
	);
	const change = (next: Layout) => {
		localStorage.setItem(LAYOUT_KEY, next);
		setLayout(next);
	};
	return [layout, change] as const;
}

export default function HierarchyPage() {
	const { tree, loading } = useHierarchy();
	const [layout, setLayout] = useLayout();
	const empty = tree && !tree.clients.length && !tree.direct_companies.length;
	return (
		<GlassCard
			title="Hierarchy"
			extra={
				<Segmented<Layout>
					value={layout}
					onChange={setLayout}
					options={[
						{ value: "vertical", label: "Vertical" },
						{ value: "horizontal", label: "Horizontal" },
					]}
				/>
			}
		>
			{loading && <Skeleton active />}
			{empty && <Empty description="Add a client or a company to see it here" />}
			{tree && !empty && layout === "horizontal" && (
				<HierarchyCanvas>
					<HierarchyTree tree={tree} />
				</HierarchyCanvas>
			)}
			{tree && !empty && layout === "vertical" && <HierarchyTree tree={tree} accordion />}
		</GlassCard>
	);
}
