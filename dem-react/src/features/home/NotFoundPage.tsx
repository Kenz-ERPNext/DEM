// Pages for a path that does not exist and for a user without access to DEM.

import { useLogout } from "@refinedev/core";
import { Button, Result } from "antd";
import { Link } from "react-router";

import { DASHBOARD } from "@/lib/redirect";

export default function NotFoundPage() {
	return (
		<Result
			status="404"
			title="Page not found"
			extra={
				<Link to={DASHBOARD}>
					<Button type="primary">Back to the dashboard</Button>
				</Link>
			}
		/>
	);
}

export function NoAccessPage() {
	const { mutate: logout } = useLogout();
	return (
		<Result
			status="403"
			title="No access"
			subTitle="Your account does not have access to DEM. Ask your administrator."
			extra={<Button onClick={() => logout()}>Log out</Button>}
		/>
	);
}
