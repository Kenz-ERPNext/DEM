// The small picture of an attachment: the image itself, or an icon in the colour of its kind
// (red PDF, blue Word, green Excel).

import {
	FileExcelOutlined,
	FileOutlined,
	FilePdfOutlined,
	FileWordOutlined,
} from "@ant-design/icons";
import type { ReactNode } from "react";

import { fileExt, fileKind, type FileKind } from "@/lib/files";
import { tokens } from "@/theme/tokens";

const ICON: Record<FileKind, ReactNode> = {
	image: null,
	pdf: <FilePdfOutlined />,
	word: <FileWordOutlined />,
	excel: <FileExcelOutlined />,
	other: <FileOutlined />,
};
const COLOR: Record<FileKind, { fg: string; bg: string }> = {
	image: tokens.status.none,
	pdf: tokens.status.expired,
	word: { fg: tokens.color.info, bg: "#E8F0FE" },
	excel: tokens.status.valid,
	other: { fg: tokens.color.primary, bg: tokens.color.primaryBg },
};

export default function FileThumb({ url, size = 72 }: { url: string; size?: number }) {
	const kind = fileKind(url);
	const box = {
		width: size,
		height: size,
		borderRadius: tokens.radius.lg,
		flex: "none",
	} as const;
	if (kind === "image") {
		return (
			<img
				src={url}
				alt=""
				style={{ ...box, objectFit: "cover", border: `1px solid ${tokens.color.border}` }}
			/>
		);
	}
	return (
		<span
			style={{
				...box,
				display: "grid",
				placeContent: "center",
				textAlign: "center",
				background: COLOR[kind].bg,
				color: COLOR[kind].fg,
			}}
		>
			<span style={{ fontSize: size / 2.4, lineHeight: 1 }}>{ICON[kind]}</span>
			<span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.5, marginTop: 4 }}>
				{fileExt(url).toUpperCase().slice(0, 4)}
			</span>
		</span>
	);
}
