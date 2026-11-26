import { cleanup, render, screen } from "@testing-library/react";
import { Form, Input } from "antd";
import { afterEach, beforeAll, describe, expect, it } from "vitest";

import FormValues from "./FormValues";
import type { FieldDef } from "./types";

// antd's grid asks the browser for matchMedia, which jsdom does not have.
beforeAll(() => {
	window.matchMedia ??= ((query: string) => ({
		matches: false,
		media: query,
		onchange: null,
		addEventListener: () => undefined,
		removeEventListener: () => undefined,
		addListener: () => undefined,
		removeListener: () => undefined,
		dispatchEvent: () => false,
	})) as typeof window.matchMedia;
});

/** A text input as the form uses it: an empty value shows as empty text. */
function TextInput({
	id,
	value,
	onChange,
}: {
	id?: string;
	value?: string;
	onChange?: (v: string) => void;
}) {
	return <Input id={id} value={value ?? ""} onChange={(e) => onChange?.(e.target.value)} />;
}

const FIELDS: FieldDef[] = [
	{ name: "entity", label: "Entity", type: "text" },
	{ name: "note", label: "Note", type: "text" },
];

// One form object kept across records, like the drawer's. FormValues comes after the fields.
function Drawer({
	doc,
	form,
}: {
	doc?: Record<string, unknown>;
	form: ReturnType<typeof Form.useForm>[0];
}) {
	return (
		<Form form={form}>
			<Form.Item name="entity" label="Entity">
				<TextInput />
			</Form.Item>
			<Form.Item name="note" label="Note">
				<TextInput />
			</Form.Item>
			<FormValues form={form} fields={FIELDS} doc={doc} />
		</Form>
	);
}

function Host({ doc }: { doc?: Record<string, unknown> }) {
	const [form] = Form.useForm();
	return <Drawer form={form} doc={doc} />;
}

afterEach(cleanup);

describe("FormValues", () => {
	it("shows the record's values, not the previous record's", () => {
		const a = { entity: "Desert Rose", note: "note of A" };
		const b = { entity: "Al Noor" };
		const { rerender } = render(<Host doc={a} />);
		expect((screen.getByLabelText("Entity") as HTMLInputElement).value).toBe("Desert Rose");
		rerender(<Host doc={b} />);
		expect((screen.getByLabelText("Entity") as HTMLInputElement).value).toBe("Al Noor");
		// a field the new record has no value for is empty, not left over from A
		expect((screen.getByLabelText("Note") as HTMLInputElement).value).toBe("");
	});

	it("starts a new record empty after an edited one", () => {
		const { rerender } = render(<Host doc={{ entity: "Desert Rose" }} />);
		rerender(<Host doc={undefined} />);
		expect((screen.getByLabelText("Entity") as HTMLInputElement).value).toBe("");
	});
});
