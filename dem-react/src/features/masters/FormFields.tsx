// The fields of one DocType form: titled cards (sections), two columns in each (a `wide` field
// takes the whole row).
// Form.Item hands each control its `value` and `onChange`; Control passes them on.

import { DatePicker, Form, Input, Select, Switch } from "antd";
import type { Dayjs } from "dayjs";

import { DATE_FORMAT } from "@/lib/format";

import AttachField from "./AttachField";
import LinkField from "./LinkField";
import MultiAttachField, { type FileRow } from "./MultiAttachField";
import type { FieldDef, FormContext } from "./types";

interface ControlProps {
	field: FieldDef;
	ctx: FormContext;
	disabled: boolean;
	/** Set by Form.Item: the label's `for` points at it. */
	id?: string;
	value?: unknown;
	onChange?: (value: unknown) => void;
}

function Control({ field, ctx, disabled, id, value, onChange }: ControlProps) {
	switch (field.type) {
		case "link":
			return (
				<LinkField
					id={id}
					field={field}
					ctx={ctx}
					disabled={disabled}
					value={value as string | undefined}
					onChange={onChange}
				/>
			);
		case "select":
			return (
				<Select
					id={id}
					disabled={disabled}
					value={value as string | undefined}
					onChange={onChange}
					options={field.options?.map((o) => ({ value: o, label: o }))}
				/>
			);
		case "date":
			return (
				<DatePicker
					id={id}
					format={DATE_FORMAT}
					style={{ width: "100%" }}
					disabled={disabled}
					value={value as Dayjs | undefined}
					onChange={(day) => onChange?.(day)}
				/>
			);
		case "check":
			return <Switch id={id} disabled={disabled} checked={!!value} onChange={onChange} />;
		case "attach":
			return <AttachField value={value as string | null} onChange={onChange} />;
		case "attachments":
			return <MultiAttachField value={value as FileRow[] | null} onChange={onChange} />;
		default:
			return (
				<Input
					id={id}
					type={field.type === "email" ? "email" : "text"}
					disabled={disabled}
					value={(value as string | undefined) ?? ""}
					onChange={(e) => onChange?.(e.target.value)}
				/>
			);
	}
}

interface Props {
	fields: FieldDef[];
	editing: boolean;
	ctx: FormContext;
}

/** The fields in order, with neighbouring fields of the same section together. */
function groupBySection(fields: FieldDef[]): { title: string; fields: FieldDef[] }[] {
	const groups: { title: string; fields: FieldDef[] }[] = [];
	for (const field of fields) {
		const title = field.section ?? "";
		const last = groups[groups.length - 1];
		if (last && last.title === title) last.fields.push(field);
		else groups.push({ title, fields: [field] });
	}
	return groups;
}

export default function FormFields({ fields, editing, ctx }: Props) {
	return (
		<>
			{groupBySection(fields).map((group) => (
				<section key={group.title} className="dem-form-section">
					{group.title && <h3>{group.title}</h3>}
					<div className="dem-form-grid">
						{group.fields.map((field) => (
							<Form.Item
								key={field.name}
								name={field.name}
								label={field.label}
								extra={field.help}
								rules={
									field.required
										? [
												{
													required: true,
													message: `${field.label} is required`,
												},
											]
										: undefined
								}
								className={field.wide ? "wide" : undefined}
							>
								<Control
									field={field}
									ctx={ctx}
									disabled={editing && !!field.lockOnEdit}
								/>
							</Form.Item>
						))}
					</div>
				</section>
			))}
		</>
	);
}
