// The login card: logo, then the sign-in form or, when two-factor is on, the code form.

import { Card, Typography } from "antd";
import { useState } from "react";

import { LOGO } from "@/lib/brand";
import type { LoginResult } from "@/lib/loginApi";
import { afterLoginPath } from "@/lib/redirect";
import { tokens } from "@/theme/tokens";

import OtpForm from "./OtpForm";
import SignInForm from "./SignInForm";

interface Otp {
	tmpId: string;
	email: string;
	prompt: string;
}

export default function LoginCard() {
	const [otp, setOtp] = useState<Otp>();

	// A fresh page load gives the server's new session, boot data and CSRF token.
	const finish = () => window.location.assign(afterLoginPath(window.location.search));
	const handle = (result: LoginResult, email = "") => {
		if (result.status === "otp") setOtp({ tmpId: result.tmpId, email, prompt: result.prompt });
		else if (result.status === "ok") finish();
	};

	return (
		<Card style={{ boxShadow: tokens.motion.shadow, borderRadius: tokens.radius.xl }}>
			<img src={LOGO} alt="Kenz DEM" height={54} style={{ marginBottom: tokens.space.xl }} />
			{otp ? (
				<OtpForm {...otp} onBack={() => setOtp(undefined)} onDone={handle} />
			) : (
				<>
					<Typography.Title
						level={2}
						style={{ marginTop: 0, fontFamily: tokens.font.display }}
					>
						Sign in
					</Typography.Title>
					<Typography.Paragraph type="secondary">
						Use your DEM account to see what expires next and renew it before it
						lapses.
					</Typography.Paragraph>
					<SignInForm onResult={handle} />
				</>
			)}
		</Card>
	);
}
