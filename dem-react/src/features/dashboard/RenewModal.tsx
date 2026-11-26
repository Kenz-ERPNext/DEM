// Renew one record: pick the new expiry date. The server keeps the old date in the
// record's history and closes the open reminders.

import { App, DatePicker, Form, Input, Modal, Typography } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { useState } from "react";

import { DATE_FORMAT, formatDate } from "@/lib/format";

import type { ExpiryRow } from "./types";

interface Props {
	row: ExpiryRow | null;
	onClose: () => void;
	onRenew: (row: ExpiryRow, newExpiry: string, documentNumber?: string) => Promise<unknown>;
}

interface Values {
	newExpiry: Dayjs;
	documentNumber?: string;
}

export default function RenewModal({ row, onClose, onRenew }: Props) {
	const { message } = App.useApp();
	const [saving, setSaving] = useState(false);
	const [form] = Form.useForm<Values>();

	const submit = async ({ newExpiry, documentNumber }: Values) => {
		if (!row) return;
		setSaving(true);
		try {
			await onRenew(row, newExpiry.format("YYYY-MM-DD"), documentNumber || undefined);
			message.success(`${row.label} renewed`);
			onClose();
		} catch (error) {
			message.error(error instanceof Error ? error.message : "Could not renew");
		} finally {
			setSaving(false);
		}
	};

	return (
		<Modal
			open={!!row}
			title={`Renew ${row?.label ?? ""}`}
			okText="Renew"
			confirmLoading={saving}
			onCancel={onClose}
			onOk={() => form.submit()}
			afterClose={() => form.resetFields()}
			destroyOnHidden
		>
			<Typography.Paragraph type="secondary">
				{row?.dem_entity} · current expiry {formatDate(row?.expiry_date)}
			</Typography.Paragraph>
			<Form form={form} layout="vertical" onFinish={submit} requiredMark={false}>
				<Form.Item
					name="newExpiry"
					label="New expiry date"
					rules={[{ required: true, message: "Pick the new expiry date" }]}
				>
					<DatePicker
						format={DATE_FORMAT}
						style={{ width: "100%" }}
						disabledDate={(day) =>
							!!row && day.isBefore(dayjs(row.expiry_date).add(1, "day"))
						}
					/>
				</Form.Item>
				{row?.kind === "Document" && (
					<Form.Item name="documentNumber" label="New document number (optional)">
						<Input />
					</Form.Item>
				)}
			</Form>
		</Modal>
	);
}
