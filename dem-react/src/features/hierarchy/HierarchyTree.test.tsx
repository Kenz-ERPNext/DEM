import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import HierarchyTree from "./HierarchyTree";
import type { Hierarchy, TreeCompany } from "./useHierarchy";

const company = (name: string): TreeCompany => ({ name, country: "Saudi Arabia", entities: [] });
const TREE: Hierarchy = {
	clients: [
		{ name: "Client 1", companies: [company("Oasis Trading")] },
		{ name: "Client 2", companies: [company("Al Noor")] },
	],
	direct_companies: [company("Kenz Tech")],
};

const head = (title: string) => screen.getByText(title).closest("button")!;
const isOpen = (title: string) => head(title).getAttribute("aria-expanded") === "true";

afterEach(cleanup);

describe("HierarchyTree", () => {
	it("as an accordion starts closed and opens one client at a time", () => {
		render(<HierarchyTree tree={TREE} accordion />, { wrapper: MemoryRouter });
		expect([isOpen("Client 1"), isOpen("Client 2"), isOpen("Direct companies")]).toEqual([
			false,
			false,
			false,
		]);

		fireEvent.click(head("Client 1"));
		expect(isOpen("Client 1")).toBe(true);

		fireEvent.click(head("Client 2"));
		expect([isOpen("Client 1"), isOpen("Client 2")]).toEqual([false, true]);

		fireEvent.click(head("Direct companies"));
		expect([isOpen("Client 2"), isOpen("Direct companies")]).toEqual([false, true]);

		fireEvent.click(head("Direct companies"));
		expect(isOpen("Direct companies")).toBe(false);
	});

	it("opens a client's companies one click at a time", () => {
		render(<HierarchyTree tree={TREE} accordion />, { wrapper: MemoryRouter });
		fireEvent.click(head("Client 1"));
		expect(isOpen("Oasis Trading")).toBe(false);
		fireEvent.click(head("Oasis Trading"));
		expect(isOpen("Oasis Trading")).toBe(true);
	});

	it("without accordion opens everything", () => {
		render(<HierarchyTree tree={TREE} />, { wrapper: MemoryRouter });
		expect([isOpen("Client 1"), isOpen("Client 2"), isOpen("Direct companies")]).toEqual([
			true,
			true,
			true,
		]);
		expect(isOpen("Oasis Trading")).toBe(true);
	});
});
