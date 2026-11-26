// All routes. Paths are full site paths: the server shows this app at /dem/... .

import { Authenticated } from "@refinedev/core";
import { CatchAllNavigate } from "@refinedev/react-router";
import { Spin } from "antd";
import { lazy, Suspense } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";

import ForgotPasswordPage from "@/features/auth/ForgotPasswordPage";
import GoAfterLogin from "@/features/auth/GoAfterLogin";
import LoginPage from "@/features/auth/LoginPage";
import NotFoundPage, { NoAccessPage } from "@/features/home/NotFoundPage";
import AppLayout from "@/layout/AppLayout";
import { MASTERS } from "@/features/masters/masters";
import { DASHBOARD, FORGOT_PASSWORD, HOME, LOGIN } from "@/lib/redirect";
import { hasDemAccess } from "@/lib/roles";

const DashboardPage = lazy(() => import("@/features/dashboard/DashboardPage"));
const AlertsPage = lazy(() => import("@/features/alerts/AlertsPage"));
const HierarchyPage = lazy(() => import("@/features/hierarchy/HierarchyPage"));
const MasterListPage = lazy(() => import("@/features/masters/MasterListPage"));

function RequireDem() {
	return hasDemAccess() ? <AppLayout /> : <NoAccessPage />;
}

export default function AppRoutes() {
	return (
		<Suspense fallback={<Spin fullscreen />}>
			<Routes>
				{/* Login pages: a logged-in user is sent on. */}
				<Route
					element={
						<Authenticated key="public" fallback={<Outlet />}>
							<GoAfterLogin />
						</Authenticated>
					}
				>
					<Route path={LOGIN} element={<LoginPage />} />
					<Route path={FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
				</Route>

				{/* The app: logged in only, otherwise login, remembering the page. */}
				<Route
					path={HOME}
					element={
						<Authenticated key="app" fallback={<CatchAllNavigate to={LOGIN} />}>
							<RequireDem />
						</Authenticated>
					}
				>
					<Route index element={<Navigate to={DASHBOARD} replace />} />
					<Route path="dashboard" element={<DashboardPage />} />
					<Route path="alerts" element={<AlertsPage />} />
					<Route path="hierarchy" element={<HierarchyPage />} />
					{MASTERS.map((def) => (
						<Route
							key={def.key}
							path={def.key}
							element={<MasterListPage def={def} />}
						/>
					))}
					<Route path="*" element={<NotFoundPage />} />
				</Route>
				<Route path="*" element={<Navigate to={DASHBOARD} replace />} />
			</Routes>
		</Suspense>
	);
}
