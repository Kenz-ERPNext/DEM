// /dem/login: the illustration on the left, the sign-in card on the right.

import { Col, Row } from "antd";

import { tokens } from "@/theme/tokens";

import LoginArt from "./LoginArt";
import LoginCard from "./LoginCard";

export default function LoginPage() {
	return (
		<div
			style={{
				minHeight: "100vh",
				display: "grid",
				alignItems: "center",
				padding: tokens.space.xl,
				background: tokens.color.bg,
			}}
		>
			<Row
				gutter={[tokens.space.xxl, tokens.space.xl]}
				align="middle"
				style={{ maxWidth: 1220, width: "100%", margin: "0 auto" }}
			>
				<Col xs={{ span: 24, order: 2 }} lg={{ span: 14, order: 1 }}>
					<LoginArt />
				</Col>
				<Col xs={{ span: 24, order: 1 }} lg={{ span: 10, order: 2 }}>
					<LoginCard />
				</Col>
			</Row>
		</div>
	);
}
