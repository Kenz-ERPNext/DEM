// The add / edit drawer of a DocType page: header, the form in titled cards, and a footer
// with Delete (managers, when editing), Cancel and Save.

import { DeleteOutlined, SaveOutlined } from "@ant-design/icons";
import { useDelete, useInvalidate } from "@refinedev/core";
import { App, Button, Drawer, Form, Popconfirm } from "antd";
import { useState } from "react";

import { canManage } from "@/lib/roles";

import DrawerTitle from "./DrawerTitle";
import RecordForm from "./RecordForm";
import type { MasterDef } from "./types";

interface Props {
	def: MasterDef;
	/** Open when set: a name to edit, or an empty string for a new record. */
	record: string | null;
	onClose: () => void;
}

export default function MasterFormDrawer({ def, record, onClose }: Props) {
	const { message } = App.useApp();
	const [form] = Form.useForm();
	const [saving, setSaving] = useState(false);
	const invalidate = useInvalidate();
	const { mutateAsync: remove } = useDelete();
	const editing = !!record;

	const destroy = async () => {
		try {
			await remove({ resource: def.doctype, id: record!, successNotification: false });
			await invalidate({ resource: def.doctype, invalidates: ["list", "many"] });
			message.success(`${def.single} deleted`);
			onClose();
		} catch (error) {
			message.error(error instanceof Error ? error.message : "Could not delete");
		}
	};

	return (
		<Drawer
			className="dem-drawer"
			open={record !== null}
			onClose={onClose}
			width="min(100vw, 640px)"
			destroyOnHidden
			title={<DrawerTitle def={def} record={record ?? ""} />}
			footer={
				<div className="dem-drawer-footer">
					{editing && canManage() ? (
						<Popconfirm
							title={`Delete this ${def.single.toLowerCase()}?`}
							okText="Delete"
							okButtonProps={{ danger: true }}
							onConfirm={destroy}
						>
							<Button danger type="text" icon={<DeleteOutlined />}>
								Delete
							</Button>
						</Popconfirm>
					) : (
						<span />
					)}
					<div style={{ display: "flex", gap: 8 }}>
						<Button size="large" onClick={onClose}>
							Cancel
						</Button>
						<Button
							size="large"
							type="primary"
							icon={<SaveOutlined />}
							loading={saving}
							onClick={() => form.submit()}
						>
							Save {def.single.toLowerCase()}
						</Button>
					</div>
				</div>
			}
		>
			{record !== null && (
				<RecordForm
					def={def}
					name={record || undefined}
					form={form}
					onSaved={onClose}
					onSaving={setSaving}
				/>
			)}
		</Drawer>
	);
}
