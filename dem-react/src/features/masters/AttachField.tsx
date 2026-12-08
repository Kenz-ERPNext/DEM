// An Attach field: drop or pick a file to upload, then see what was attached (a picture for
// images, an icon card for PDFs and documents) with Preview, Open, Replace and Remove.

import { DeleteOutlined, InboxOutlined, SwapOutlined } from "@ant-design/icons";
import { App, Button, Spin, Tooltip, Upload } from "antd";
import { useState } from "react";

import { uploadFile } from "@/lib/upload";
import { tokens } from "@/theme/tokens";

import FilePreview from "./FilePreview";
import FileCard from "./FileCard";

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
				<FileCard
					url={value}
					onPreview={setPreviewing}
					actions={
						<>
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
						</>
					}
				/>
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
