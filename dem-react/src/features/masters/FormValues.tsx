// Puts a record's values into the form. The drawer's form object outlives the drawer, so
// without this the values of the record opened before stayed in it, and saving would write
// them into the next record. Render it inside the Form, after the fields (so they have registered);
// it then runs before the screen is painted.

import type { FormInstance } from "antd";
import { useLayoutEffect } from "react";

import { toFormValues } from "./fieldValues";
import type { FieldDef } from "./types";

interface Props {
	form: FormInstance;
	fields: FieldDef[];
	/** The record being edited; none for a new one (the fields start empty or at defaults). */
	doc?: Record<string, unknown>;
}

export default function FormValues({ form, fields, doc }: Props) {
	useLayoutEffect(() => {
		form.resetFields();
		form.setFieldsValue(toFormValues(fields, doc));
	}, [form, fields, doc]);
	return null;
}
