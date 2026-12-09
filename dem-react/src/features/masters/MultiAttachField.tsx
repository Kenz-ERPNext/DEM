// A table of files (a Frappe Table field whose rows have one Attach field, `file`): drop or
// pick several files at once, they upload together and are listed as cards, each with
// Preview, Open and Remove. Rows already saved keep their `name`, so the server updates them
// instead of adding them again.

import { DeleteOutlined, InboxOutlined } from "@ant-design/icons";
import { App, Button, Spin, Tooltip, Upload } from "antd";
import { useState } from "react";

import { uploadFile } from "@/lib/upload";
import { tokens } from "@/theme/tokens";

import FileCard from "./FileCard";
import FilePreview from "./FilePreview";

export interface FileRow {
	name?: string;
	file: string;
}

interface Props {
	value?: FileRow[] | null;
	onChange?: (value: FileRow[]) => void;
}

export default function MultiAttachField({ value, onChange }: Props) {
	const { message } = App.useApp();
	const [uploading, setUploading] = useState(0);
	const [previewing, setPreviewing] = useState<string | null>(null);
	const rows = value ?? [];

	const uploadAll = async (files: File[]) => {
		setUploading(files.length);
		const results = await Promise.allSettled(files.map(uploadFile));
		setUploading(0);
		const added = results.flatMap((r) =>
			r.status === "fulfilled" ? [{ file: r.value }] : [],
		);
		const failed = files.filter((_, i) => results[i].status === "rejected");
		if (added.length) {
			onChange?.([...rows, ...added]);
			message.success(
				added.length === 1 ? "1 file uploaded" : `${added.length} files uploaded`,
			);
		}
		if (failed.length)
			message.error(`Could not upload ${failed.map((f) => f.name).join(", ")}`);
	};

	// antd calls this once per file with the whole selection: upload them all on the first.
	const beforeUpload = (file: File, list: File[]) => {
		if (file === list[0]) void uploadAll(list);
		return false;
	};

	const remove = (index: number) => onChange?.(rows.filter((_, i) => i !== index));

	return (
		<Spin
			spinning={uploading > 0}
			tip={uploading > 1 ? `Uploading ${uploading} files...` : "Uploading..."}
		>
			<div style={{ display: "grid", gap: tokens.space.sm }}>
				{rows.map((row, i) => (
					<FileCard
						key={row.name ?? row.file}
						url={row.file}
						onPreview={setPreviewing}
						thumbSize={56}
						actions={
							<Tooltip title="Remove">
								<Button
									type="text"
									danger
									icon={<DeleteOutlined />}
									onClick={() => remove(i)}
									aria-label="Remove file"
								/>
							</Tooltip>
						}
					/>
				))}
				<Upload.Dragger showUploadList={false} beforeUpload={beforeUpload} multiple>
					<p style={{ fontSize: 30, color: tokens.color.primary, margin: 0 }}>
						<InboxOutlined />
					</p>
					<p style={{ fontWeight: 600, margin: "4px 0 2px" }}>
						{rows.length ? "Add more files" : "Click or drop files here to upload"}
					</p>
					<p style={{ color: tokens.color.textMuted, margin: 0 }}>
						Several at once: PDF, image, Word or Excel
					</p>
				</Upload.Dragger>
			</div>
			<FilePreview url={previewing} onClose={() => setPreviewing(null)} />
		</Spin>
	);
}
