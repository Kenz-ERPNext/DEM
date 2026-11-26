// The big preview of an attachment in a dialog: the image, the PDF in a viewer, or (for other
// kinds) a note and the buttons to open or download it.

import { DownloadOutlined, LinkOutlined } from "@ant-design/icons";
import { Button, Modal, Space } from "antd";

import { fileKind, fileName } from "@/lib/files";
import { tokens } from "@/theme/tokens";

import FileThumb from "./FileThumb";

interface Props {
	url: string | null;
	onClose: () => void;
}

const VIEW_HEIGHT = "72vh";

export default function FilePreview({ url, onClose }: Props) {
	const kind = url ? fileKind(url) : "other";
	return (
		<Modal
			open={!!url}
			onCancel={onClose}
			title={url ? fileName(url) : ""}
			width="min(94vw, 960px)"
			destroyOnHidden
			centered
			footer={
				url && (
					<Space>
						<Button
							icon={<LinkOutlined />}
							href={url}
							target="_blank"
							rel="noreferrer"
						>
							Open in new tab
						</Button>
						<Button
							type="primary"
							icon={<DownloadOutlined />}
							href={url}
							download={fileName(url)}
						>
							Download
						</Button>
					</Space>
				)
			}
		>
			{url && kind === "image" && (
				<img
					src={url}
					alt={fileName(url)}
					style={{
						display: "block",
						margin: "0 auto",
						maxWidth: "100%",
						maxHeight: VIEW_HEIGHT,
						objectFit: "contain",
					}}
				/>
			)}
			{url && kind === "pdf" && (
				<iframe
					title={fileName(url)}
					src={url}
					style={{
						width: "100%",
						height: VIEW_HEIGHT,
						border: 0,
						borderRadius: tokens.radius.md,
					}}
				/>
			)}
			{url && kind !== "image" && kind !== "pdf" && (
				<div
					style={{
						display: "grid",
						placeItems: "center",
						gap: tokens.space.lg,
						padding: `${tokens.space.xxl}px 0`,
						color: tokens.color.textMuted,
					}}
				>
					<FileThumb url={url} size={96} />
					<span>This kind of file cannot be previewed here. Open or download it.</span>
				</div>
			)}
		</Modal>
	);
}
