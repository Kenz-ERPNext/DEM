// The form inside the drawer: loads the record (when editing), shows the fields and saves.

import { useCreate, useInvalidate, useOne, useUpdate } from "@refinedev/core";
import { App, Form, Skeleton, type FormInstance } from "antd";

import FormFields from "./FormFields";
import FormValues from "./FormValues";
import RecordStatus from "./RecordStatus";
import { toFormValues, toPayload } from "./fieldValues";
import type { MasterDef } from "./types";

interface Props {
	def: MasterDef;
	/** The record's name when editing, empty for a new one. */
	name?: string;
	form: FormInstance;
	onSaved: () => void;
	onSaving: (saving: boolean) => void;
}

export default function RecordForm({ def, name, form, onSaved, onSaving }: Props) {
	const { message } = App.useApp();
	const invalidate = useInvalidate();
	const { mutateAsync: create } = useCreate();
	const { mutateAsync: update } = useUpdate();
	const { query } = useOne({
		resource: def.doctype,
		id: name,
		queryOptions: { enabled: !!name },
	});

	const entity = Form.useWatch("dem_entity", form) as string | undefined;
	const entityDoc = useOne({
		resource: "DEM Entity",
		id: entity,
		queryOptions: { enabled: !!entity && def.key === "documents" },
	});
	const ctx = {
		values: form.getFieldsValue(),
		entityCountry: entityDoc.query.data?.data?.country as string | undefined,
	};

	const save = async (values: Record<string, unknown>) => {
		onSaving(true);
		try {
			const payload = toPayload(def.fields, values);
			if (name)
				await update({
					resource: def.doctype,
					id: name,
					values: payload,
					successNotification: false,
				});
			else
				await create({
					resource: def.doctype,
					values: payload,
					successNotification: false,
				});
			await invalidate({ resource: def.doctype, invalidates: ["list", "many", "detail"] });
			message.success(`${def.single} saved`);
			onSaved();
		} catch (error) {
			message.error(error instanceof Error ? error.message : "Could not save");
		} finally {
			onSaving(false);
		}
	};

	const doc = query.data?.data as Record<string, unknown> | undefined;
	if (name && query.isLoading) return <Skeleton active paragraph={{ rows: 8 }} />;
	return (
		<Form
			key={name ?? "new"}
			form={form}
			layout="vertical"
			size="large"
			onFinish={save}
			initialValues={toFormValues(
				def.fields,
				query.data?.data as Record<string, unknown> | undefined,
			)}
		>
			<RecordStatus
				def={def}
				doc={query.data?.data as Record<string, unknown> | undefined}
			/>
			<FormFields fields={def.fields} editing={!!name} ctx={ctx} />
			<FormValues form={form} fields={def.fields} doc={doc} />
		</Form>
	);
}
