import { afterEach, describe, expect, it, vi } from "vitest";

import { submitLogin, submitOtp } from "./loginApi";

const reply = (status: number, body: object) =>
	vi
		.fn()
		.mockResolvedValue({ ok: status < 400, status, statusText: "", json: async () => body });

afterEach(() => vi.unstubAllGlobals());

describe("submitLogin", () => {
	it("is ok when Frappe logs in", async () => {
		const fetchMock = reply(200, { message: "Logged In" });
		vi.stubGlobal("fetch", fetchMock);
		expect(await submitLogin("a@b.co", "pw")).toEqual({ status: "ok" });
		expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ usr: "a@b.co", pwd: "pw" });
	});

	it("asks for the code when two-factor is on", async () => {
		vi.stubGlobal(
			"fetch",
			reply(200, { tmp_id: "t1", verification: { prompt: "Code sent" } }),
		);
		expect(await submitLogin("a@b.co", "pw")).toEqual({
			status: "otp",
			tmpId: "t1",
			prompt: "Code sent",
		});
	});

	it("returns the server's message when the login fails", async () => {
		vi.stubGlobal("fetch", reply(401, { message: "Invalid login credentials" }));
		expect(await submitLogin("a@b.co", "bad")).toEqual({
			status: "error",
			message: "Invalid login credentials",
		});
	});
});

describe("submitOtp", () => {
	it("sends the temporary id and the code, not the password", async () => {
		const fetchMock = reply(200, { message: "Logged In" });
		vi.stubGlobal("fetch", fetchMock);
		expect(await submitOtp("t1", "123456")).toEqual({ status: "ok" });
		expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
			tmp_id: "t1",
			otp: "123456",
		});
	});
});
