// A Link field: a searchable dropdown of the records of a DocType (Frappe's search_link, so
// the user's permissions apply). With `creatable` the list ends in "Create <typed text>".

import { useCreate } from "@refinedev/core";
import { App, Select } from "antd";
import { useRef, useState } from "react";

import { callMethod } from "@/lib/frappe";

import type { FieldDef, FormContext } from "./types";

interface Hit {
	value: string;
	description?: string;
}

interface Props {
	id?: string;
	field: FieldDef;
	ctx: FormContext;
	value?: string | null;
	onChange?: (value?: string) => void;
	disabled?: boolean;
}

const CREATE = "__create__:";
const DEBOUNCE_MS = 250;
const PAGE_LENGTH = 20;

export default function LinkField({ id, field, ctx, value, onChange, disabled }: Props) {
	const { message } = App.useApp();
	const [hits, setHits] = useState<Hit[]>([]);
	const [typed, setTyped] = useState("");
	const timer = useRef<number>(undefined);
	const { mutateAsync: create } = useCreate();

	const load = async (text: string) => {
		const filters = field.queryFilters?.(ctx);
		const found = await callMethod<Hit[]>(
			"frappe.desk.search.search_link",
			{
				doctype: field.doctype,
				txt: text,
				query: field.query,
				filters,
				page_length: PAGE_LENGTH,
			},
			"GET",
		).catch(() => []);
		setHits(found);
	};

	const search = (text: string) => {
		setTyped(text.trim());
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => void load(text), DEBOUNCE_MS);
	};

	const pick = async (chosen?: string) => {
		if (!chosen?.startsWith(CREATE) || !field.doctype || !field.creatable)
			return onChange?.(chosen);
		const name = chosen.slice(CREATE.length);
		try {
			await create({ resource: field.doctype, values: { [field.creatable]: name } });
			onChange?.(name);
		} catch (error) {
			message.error(error instanceof Error ? error.message : "Could not create it");
		}
	};

	const options = hits.map((h) => ({ value: h.value, label: h.value }));
	if (value && !options.some((o) => o.value === value)) options.unshift({ value, label: value });
	const canCreate =
		field.creatable &&
		typed &&
		!options.some((o) => o.value.toLowerCase() === typed.toLowerCase());
	if (canCreate) options.push({ value: `${CREATE}${typed}`, label: `Create "${typed}"` });

	return (
		<Select
			id={id}
			showSearch
			allowClear
			disabled={disabled}
			value={value ?? undefined}
			options={options}
			filterOption={false}
			onSearch={search}
			onFocus={() => void load("")}
			onChange={(v) => void pick(v)}
			placeholder={`Select ${field.label.toLowerCase()}`}
		/>
	);
}
