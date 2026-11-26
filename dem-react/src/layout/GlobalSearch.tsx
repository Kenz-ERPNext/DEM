// Search box in the top bar: clients, companies, entities, documents, employees and
// vehicles by name or number (dem.api.search). System Managers open the hit in ERPNext;
// the DEM detail pages are not built yet.

import { SearchOutlined } from "@ant-design/icons";
import { App, AutoComplete, Input } from "antd";
import { useRef, useState } from "react";

import { getBoot } from "@/lib/boot";
import { callMethod } from "@/lib/frappe";

interface Hit {
	doctype: string;
	name: string;
	title: string;
	subtitle?: string;
}

const DEBOUNCE_MS = 250;
const MIN_CHARS = 2;
const slug = (doctype: string) => doctype.toLowerCase().replace(/ /g, "-");

export default function GlobalSearch() {
	const { message } = App.useApp();
	const [hits, setHits] = useState<Hit[]>([]);
	const timer = useRef<number>(undefined);

	const search = (text: string) => {
		window.clearTimeout(timer.current);
		if (text.trim().length < MIN_CHARS) return setHits([]);
		timer.current = window.setTimeout(async () => {
			const found = await callMethod<Hit[]>(
				"dem.api.search",
				{ txt: text.trim() },
				"GET",
			).catch(() => []);
			setHits(found);
		}, DEBOUNCE_MS);
	};

	const open = (value: string) => {
		const hit = hits.find((h) => `${h.doctype}:${h.name}` === value);
		if (!hit) return;
		if (getBoot().is_admin)
			window.open(`/app/${slug(hit.doctype)}/${encodeURIComponent(hit.name)}`, "_blank");
		else message.info("Detail pages are coming soon");
	};

	return (
		<AutoComplete
			className="search"
			style={{ width: "100%" }}
			onSearch={search}
			onSelect={open}
			options={hits.map((h) => ({
				value: `${h.doctype}:${h.name}`,
				label: (
					<div>
						<strong>{h.title}</strong>
						<div style={{ fontSize: 12, opacity: 0.65 }}>
							{h.doctype.replace("DEM ", "")}
							{h.subtitle ? ` · ${h.subtitle}` : ""}
						</div>
					</div>
				),
			}))}
		>
			<Input
				size="large"
				prefix={<SearchOutlined />}
				placeholder="Search name, CR, Iqama, plate"
				allowClear
			/>
		</AutoComplete>
	);
}
