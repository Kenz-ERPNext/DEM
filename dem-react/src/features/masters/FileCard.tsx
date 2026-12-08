// One attached file as a card: its picture (click to preview), name and kind, then Preview,
// Open in a new tab and any extra buttons the caller adds (Replace, Remove...).

import { EyeOutlined, LinkOutlined } from "@ant-design/icons";
import { Button, Tooltip } from "antd";
import type { ReactNode } from "react";

import { fileExt, fileKind, fileName, KIND_LABEL } from "@/lib/files";
import { tokens } from "@/theme/tokens";

import FileThumb from "./FileThumb";

interface Props {
	url: string;
	onPreview: (url: string) => void;
	/** Buttons after Preview and Open. */
	actions?: ReactNode;
	thumbSize?: number;
}

export default function FileCard({ url, onPreview, actions, thumbSize }: Props) {
	return (
		<div
			className="dem-file-card"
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
				onClick={() => onPreview(url)}
				aria-label="Preview file"
				style={{ border: 0, padding: 0, background: "none", cursor: "pointer" }}
			>
				<FileThumb url={url} size={thumbSize} />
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
					{fileName(url)}
				</div>
				<div style={{ color: tokens.color.textMuted, fontSize: tokens.font.size.sm }}>
					{KIND_LABEL[fileKind(url)]}
					{fileExt(url) && ` · ${fileExt(url).toUpperCase()}`}
				</div>
			</div>
			<div style={{ display: "flex", gap: 4 }}>
				<Tooltip title="Preview">
					<Button
						type="text"
						icon={<EyeOutlined />}
						onClick={() => onPreview(url)}
						aria-label="Preview"
					/>
				</Tooltip>
				<Tooltip title="Open in new tab">
					<Button
						type="text"
						icon={<LinkOutlined />}
						href={url}
						target="_blank"
						rel="noreferrer"
						aria-label="Open in new tab"
					/>
				</Tooltip>
				{actions}
			</div>
		</div>
	);
}
