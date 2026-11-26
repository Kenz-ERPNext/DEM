// A logged-in user on a login page goes where ?to= says, or to the dashboard.

import { Navigate, useLocation } from "react-router";

import { afterLoginPath } from "@/lib/redirect";

export default function GoAfterLogin() {
	return <Navigate to={afterLoginPath(useLocation().search)} replace />;
}
