// Project rules that ESLint does not check: no source file (ts, tsx or css) is longer than 200
// lines, counting only lines with code (blank lines and comments are free), and no file is
// left behind by a debugging session.

import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const MAX_LINES = 200;
const SRC = path.resolve(__dirname);

function files(dir: string): string[] {
	return readdirSync(dir).flatMap((name) => {
		const full = path.join(dir, name);
		return statSync(full).isDirectory() ? files(full) : [full];
	});
}

/** Lines of code: not blank, not a comment (// lines, and /* ... *\/ blocks). */
function codeLines(text: string): number {
	let inBlock = false;
	let count = 0;
	for (const raw of text.split("\n")) {
		const line = raw.trim();
		if (inBlock) {
			if (line.includes("*/")) inBlock = false;
			continue;
		}
		if (!line || line.startsWith("//")) continue;
		if (line.startsWith("/*")) {
			if (!line.includes("*/")) inBlock = true;
			continue;
		}
		count++;
	}
	return count;
}

const sources = files(SRC).filter((f) => /\.(ts|tsx|css)$/.test(f));

describe("project rules", () => {
	it("finds the source files", () => expect(sources.length).toBeGreaterThan(50));

	it(`keeps every source file to ${MAX_LINES} lines of code`, () => {
		const tooLong = sources
			.map((f) => ({
				file: path.relative(SRC, f),
				lines: codeLines(readFileSync(f, "utf8")),
			}))
			.filter((f) => f.lines > MAX_LINES);
		expect(tooLong).toEqual([]);
	});

	it("leaves no debugging output in the app code", () => {
		const noisy = sources
			.filter((f) => !/\.test\.tsx?$/.test(f))
			.filter((f) => /console\.(log|debug)|debugger/.test(readFileSync(f, "utf8")))
			.map((f) => path.relative(SRC, f));
		expect(noisy).toEqual([]);
	});
});
