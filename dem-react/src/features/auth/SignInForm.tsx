// Step 1 of the login: email and password.

import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Alert, Button, Checkbox, Flex, Form, Input } from "antd";
import { useState } from "react";
import { Link } from "react-router";

import { submitLogin, type LoginResult } from "@/lib/loginApi";
import { FORGOT_PASSWORD } from "@/lib/redirect";

interface Props {
	onResult: (result: LoginResult, email: string) => void;
}

interface Values {
	email: string;
	password: string;
}

export default function SignInForm({ onResult }: Props) {
	const [error, setError] = useState<string>();
	const [loading, setLoading] = useState(false);

	const submit = async ({ email, password }: Values) => {
		setLoading(true);
		setError(undefined);
		const result = await submitLogin(email.trim(), password);
		setLoading(false);
		if (result.status === "error") setError(result.message);
		else onResult(result, email.trim());
	};

	return (
		<Form layout="vertical" onFinish={submit} requiredMark={false} size="large">
			<Form.Item
				name="email"
				label="Email or username"
				rules={[{ required: true, message: "Enter your email" }]}
			>
				<Input
					prefix={<MailOutlined />}
					placeholder="you@company.com"
					autoComplete="username"
					autoFocus
				/>
			</Form.Item>
			<Form.Item
				name="password"
				label="Password"
				rules={[{ required: true, message: "Enter your password" }]}
			>
				<Input.Password
					prefix={<LockOutlined />}
					placeholder="Enter your password"
					autoComplete="current-password"
				/>
			</Form.Item>
			<Flex justify="space-between" style={{ marginBottom: 16 }}>
				<Checkbox defaultChecked>Keep me signed in</Checkbox>
				<Link to={FORGOT_PASSWORD}>Forgot password?</Link>
			</Flex>
			{error && <Alert type="error" message={error} showIcon style={{ marginBottom: 16 }} />}
			<Button type="primary" htmlType="submit" block loading={loading}>
				Sign in
			</Button>
		</Form>
	);
}
