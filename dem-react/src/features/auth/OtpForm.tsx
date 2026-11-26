// Step 2 of the login, only when two-factor is on: the 6-digit code that was sent.

import { ArrowLeftOutlined, MailOutlined } from "@ant-design/icons";
import { Alert, Button, Flex, Input, Typography } from "antd";
import { useState } from "react";

import { submitOtp, type LoginResult } from "@/lib/loginApi";
import { tokens } from "@/theme/tokens";

interface Props {
	tmpId: string;
	email: string;
	prompt: string;
	onBack: () => void;
	onDone: (result: LoginResult) => void;
}

export default function OtpForm({ tmpId, email, prompt, onBack, onDone }: Props) {
	const [code, setCode] = useState("");
	const [error, setError] = useState<string>();
	const [loading, setLoading] = useState(false);

	const verify = async () => {
		setLoading(true);
		setError(undefined);
		const result = await submitOtp(tmpId, code);
		setLoading(false);
		if (result.status === "error") setError(result.message);
		else onDone(result);
	};

	return (
		<Flex vertical gap={tokens.space.lg} align="center" style={{ textAlign: "center" }}>
			<Button
				type="text"
				icon={<ArrowLeftOutlined />}
				onClick={onBack}
				style={{ alignSelf: "flex-start" }}
			>
				Back
			</Button>
			<Flex
				align="center"
				justify="center"
				style={{
					width: 72,
					height: 72,
					borderRadius: "50%",
					background: tokens.color.accentBg,
					color: tokens.color.accent,
					fontSize: 30,
				}}
			>
				<MailOutlined />
			</Flex>
			<Typography.Title level={3} style={{ margin: 0, fontFamily: tokens.font.display }}>
				Verify your code
			</Typography.Title>
			<Typography.Text type="secondary">
				{prompt || `We sent a 6-digit code to ${email}`}
			</Typography.Text>
			<Input.OTP length={6} size="large" value={code} onChange={setCode} />
			{error && <Alert type="error" message={error} showIcon style={{ width: "100%" }} />}
			<Button
				type="primary"
				size="large"
				block
				loading={loading}
				disabled={code.length < 6}
				onClick={verify}
			>
				Verify code
			</Button>
		</Flex>
	);
}
