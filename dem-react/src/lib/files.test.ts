import { describe, expect, it } from "vitest";

import { fileExt, fileKind, fileName } from "./files";

describe("fileKind", () => {
	it("tells images, PDFs and office files apart", () => {
		expect(fileKind("/private/files/scan.PNG")).toBe("image");
		expect(fileKind("/files/photo.jpeg")).toBe("image");
		expect(fileKind("/private/files/licence.pdf")).toBe("pdf");
		expect(fileKind("/private/files/contract.docx")).toBe("word");
		expect(fileKind("/private/files/sheet.xlsx")).toBe("excel");
	});
	it("treats anything else, or no extension, as other", () => {
		expect(fileKind("/private/files/archive.zip")).toBe("other");
		expect(fileKind("/private/files/README")).toBe("other");
	});
	it("ignores a query string", () => {
		expect(fileKind("/private/files/a.pdf?fid=1")).toBe("pdf");
	});
});

describe("fileName and fileExt", () => {
	it("read the last part of the url", () => {
		expect(fileName("/private/files/My%20Licence.pdf")).toBe("My Licence.pdf");
		expect(fileExt("/private/files/a.b.PDF")).toBe("pdf");
		expect(fileExt("/private/files/noext")).toBe("");
	});
});
