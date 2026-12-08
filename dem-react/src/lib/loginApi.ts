// The two steps of Frappe's login: email + password, then (when two-factor is on) the
// code that was sent. Both call /api/method/login.

import { FrappeError, request } from "./frappe";

export type LoginResult =
	| { status: "ok" }
	| { status: "otp"; tmpId: string; prompt: string }
	| { status: "error"; message: string };

export async function submitLogin(email: string, password: string): Promise<LoginResult> {
	return call({ usr: email, pwd: password }, "Wrong email or password");
}

export async function submitOtp(tmpId: string, otp: string): Promise<LoginResult> {
	return call({ tmp_id: tmpId, otp }, "That code is not right");
}

async function call(args: Record<string, string>, fallback: string): Promise<LoginResult> {
	try {
		const body = await request("login", args);
		const verification = body.verification as { prompt?: string } | undefined;
		if (verification) {
			return {
				status: "otp",
				tmpId: String(body.tmp_id ?? ""),
				prompt: verification.prompt ?? "",
			};
		}
		return { status: "ok" };
	} catch (error) {
		return {
			status: "error",
			message: error instanceof FrappeError ? error.message : fallback,
		};
	}
}
