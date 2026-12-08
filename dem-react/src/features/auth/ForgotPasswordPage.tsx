// /dem/forgot-password: asks for the email and sends Frappe's reset link.

import { useForgotPassword } from "@refinedev/core";
import { Alert, Button, Card, Form, Input, Typography } from "antd";
import { useState } from "react";
import { Link } from "react-router";

import { RESET_SENT } from "@/providers/authProvider";
import { LOGIN } from "@/lib/redirect";
import { LOGO } from "@/lib/brand";
import { tokens } from "@/theme/tokens";

export default function ForgotPasswordPage() {
	const { mutateAsync, isPending } = useForgotPassword<{ email: string }>();
	const [sent, setSent] = useState(false);

	return (
		<div
			style={{
				minHeight: "100vh",
				display: "grid",
				placeItems: "center",
				background: tokens.color.bg,
				padding: tokens.space.xl,
			}}
		>
			<Card style={{ width: 400, maxWidth: "100%", borderRadius: tokens.radius.xl }}>
				<img
					src={LOGO}
					alt="Kenz DEM"
					height={48}
					style={{ marginBottom: tokens.space.xl }}
				/>
				<Typography.Title level={3} style={{ marginTop: 0 }}>
					Reset your password
				</Typography.Title>
				{sent ? (
					<Alert type="success" message={RESET_SENT} showIcon />
				) : (
					<Form
						layout="vertical"
						size="large"
						onFinish={async (v) => setSent((await mutateAsync(v)).success)}
					>
						<Form.Item
							name="email"
							label="Email"
							rules={[
								{ required: true, type: "email", message: "Enter a valid email" },
							]}
						>
							<Input autoFocus />
						</Form.Item>
						<Button type="primary" htmlType="submit" block loading={isPending}>
							Send reset link
						</Button>
					</Form>
				)}
				<Link to={LOGIN} style={{ display: "block", marginTop: tokens.space.lg }}>
					Back to sign in
				</Link>
			</Card>
		</div>
	);
}
