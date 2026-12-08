// An Attach field: drop or pick a file to upload, then see what was attached (a picture for
// images, an icon card for PDFs and documents) with Preview, Open, Replace and Remove.

import {
	DeleteOutlined,
	EyeOutlined,
	InboxOutlined,
	LinkOutlined,
	SwapOutlined,
} from "@ant-design/icons";
import { App, Button, Spin, Tooltip, Upload } from "antd";
import { useState } from "react";

import { fileExt, fileKind, fileName, KIND_LABEL } from "@/lib/files";
import { uploadFile } from "@/lib/upload";
import { tokens } from "@/theme/tokens";

import FilePreview from "./FilePreview";
import FileThumb from "./FileThumb";

interface Props {
	value?: string | null;
	onChange?: (value: string | null) => void;
}

export default function AttachField({ value, onChange }: Props) {
	const { message } = App.useApp();
	const [uploading, setUploading] = useState(false);
	const [previewing, setPreviewing] = useState<string | null>(null);

	const upload = async (file: File) => {
		setUploading(true);
		try {
			const url = await uploadFile(file);
			onChange?.(url);
			message.success(`${file.name} uploaded`);
		} catch (error) {
			message.error(error instanceof Error ? error.message : "Upload failed");
		} finally {
			setUploading(false);
		}
		return false; // we upload ourselves
	};

	return (
		<Spin spinning={uploading} tip="Uploading...">
			{value ? (
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: tokens.space.lg,
						padding: tokens.space.md,
						borderRadius: tokens.radius.lg,
						border: `1px solid ${tokens.color.border}`,
						background: tokens.color.surface,
					}}
				>
					<button
						type="button"
						onClick={() => setPreviewing(value)}
						aria-label="Preview file"
						style={{ border: 0, padding: 0, background: "none", cursor: "pointer" }}
					>
						<FileThumb url={value} />
					</button>
					<div style={{ flex: 1, minWidth: 0 }}>
						<div
							style={{
								fontWeight: 600,
								overflow: "hidden",
								textOverflow: "ellipsis",
								whiteSpace: "nowrap",
							}}
						>
							{fileName(value)}
						</div>
						<div
							style={{
								color: tokens.color.textMuted,
								fontSize: tokens.font.size.sm,
							}}
						>
							{KIND_LABEL[fileKind(value)]}
							{fileExt(value) && ` · ${fileExt(value).toUpperCase()}`}
						</div>
					</div>
					<div style={{ display: "flex", gap: 4 }}>
						<Tooltip title="Preview">
							<Button
								type="text"
								icon={<EyeOutlined />}
								onClick={() => setPreviewing(value)}
								aria-label="Preview"
							/>
						</Tooltip>
						<Tooltip title="Open in new tab">
							<Button
								type="text"
								icon={<LinkOutlined />}
								href={value}
								target="_blank"
								rel="noreferrer"
								aria-label="Open in new tab"
							/>
						</Tooltip>
						<Upload showUploadList={false} beforeUpload={upload}>
							<Tooltip title="Replace file">
								<Button
									type="text"
									icon={<SwapOutlined />}
									aria-label="Replace file"
								/>
							</Tooltip>
						</Upload>
						<Tooltip title="Remove">
							<Button
								type="text"
								danger
								icon={<DeleteOutlined />}
								onClick={() => onChange?.(null)}
								aria-label="Remove file"
							/>
						</Tooltip>
					</div>
				</div>
			) : (
				<Upload.Dragger showUploadList={false} beforeUpload={upload} multiple={false}>
					<p style={{ fontSize: 34, color: tokens.color.primary, margin: 0 }}>
						<InboxOutlined />
					</p>
					<p style={{ fontWeight: 600, margin: "4px 0 2px" }}>
						Click or drop a file here to upload
					</p>
					<p style={{ color: tokens.color.textMuted, margin: 0 }}>
						PDF, image, Word or Excel
					</p>
				</Upload.Dragger>
			)}
			<FilePreview url={previewing} onClose={() => setPreviewing(null)} />
		</Spin>
	);
}
