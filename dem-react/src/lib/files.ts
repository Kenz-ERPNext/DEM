// What kind of file an attachment is, from its url, so it can be previewed (images and PDFs
// in the page) or shown as an icon card (everything else).

export type FileKind = "image" | "pdf" | "word" | "excel" | "other";

const IMAGES = ["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "avif"];
const WORD = ["doc", "docx", "odt", "rtf"];
const EXCEL = ["xls", "xlsx", "ods", "csv"];

const withoutQuery = (url: string): string => url.split("?")[0].split("#")[0];

export function fileExt(url: string): string {
	const clean = withoutQuery(url);
	const dot = clean.lastIndexOf(".");
	return dot > clean.lastIndexOf("/") ? clean.slice(dot + 1).toLowerCase() : "";
}

export function fileName(url: string): string {
	const last = withoutQuery(url).split("/").pop() ?? url;
	try {
		return decodeURIComponent(last);
	} catch {
		return last;
	}
}

export function fileKind(url: string): FileKind {
	const ext = fileExt(url);
	if (IMAGES.includes(ext)) return "image";
	if (ext === "pdf") return "pdf";
	if (WORD.includes(ext)) return "word";
	if (EXCEL.includes(ext)) return "excel";
	return "other";
}

export const KIND_LABEL: Record<FileKind, string> = {
	image: "Image",
	pdf: "PDF document",
	word: "Word document",
	excel: "Spreadsheet",
	other: "File",
};
