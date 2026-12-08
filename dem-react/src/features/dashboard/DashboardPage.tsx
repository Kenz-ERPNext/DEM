// The dashboard: filters, the four numbers, status mix and by company, then the records
// that need attention beside the reminder job. Company and status filter everything.

import { useState } from "react";

import { STATUS_API, STATUS_LABEL } from "@/lib/status";
import type { StatusKey } from "@/theme/tokens";

import AttentionTable from "./AttentionTable";
import BreakdownCard from "./BreakdownCard";
import CompaniesDrawer from "./CompaniesDrawer";
import DashboardHeader from "./DashboardHeader";
import KpiCards from "./KpiCards";
import MonthChart from "./MonthChart";
import RenewModal from "./RenewModal";
import StatusDonut from "./StatusDonut";
import UpcomingDates from "./UpcomingDates";
import type { ExpiryRow } from "./types";
import { useDashboardActions, useExpiries, useExpiryCalendar, useSummary } from "./useDashboard";

/** "By company" shows this many; the rest are behind "View all". */
const COMPANY_LIMIT = 5;

export default function DashboardPage() {
	const [company, setCompany] = useState<string>();
	const [status, setStatus] = useState<StatusKey>();
	const [renewing, setRenewing] = useState<ExpiryRow | null>(null);
	const [allCompanies, setAllCompanies] = useState(false);

	// The four numbers stay for the company only, so another status can be picked from them;
	// everything else also follows the chosen status.
	const { summary: counts } = useSummary(company);
	const apiStatus = status && status !== "none" ? STATUS_API[status] : undefined;
	const { summary } = useSummary(company, apiStatus);
	const everything = useSummary().summary;
	const { rows, loading } = useExpiries(company, apiStatus);
	const months = useExpiryCalendar(company);
	const { renew } = useDashboardActions();

	const companyRows = (summary?.by_company ?? []).map((c) => ({ label: c.company, counts: c }));

	return (
		<>
			<DashboardHeader
				companies={(everything?.by_company ?? []).map((c) => c.company)}
				company={company}
				onCompany={setCompany}
			/>
			<KpiCards counts={counts?.totals} active={status} onSelect={setStatus} />

			<div className="dem-row top">
				<StatusDonut totals={summary?.totals} byKind={summary?.by_kind} />
				<MonthChart months={months} />
			</div>

			<div className="dem-row pair">
				<BreakdownCard
					badges
					limit={COMPANY_LIMIT}
					noun="companies"
					title="By company"
					rows={companyRows}
					onViewAll={() => setAllCompanies(true)}
					onPick={setCompany}
				/>
				<UpcomingDates months={months} />
			</div>

			<div className="dem-row main">
				<AttentionTable
					title={status ? STATUS_LABEL[status] : "Needs attention"}
					rows={rows}
					loading={loading}
					onRenew={setRenewing}
				/>
				<BreakdownCard
					title="By document type"
					rows={(summary?.by_document_type ?? []).map((d) => ({
						label: d.document_type,
						counts: d,
					}))}
				/>
			</div>

			<CompaniesDrawer
				open={allCompanies}
				rows={(everything?.by_company ?? []).map((c) => ({ label: c.company, counts: c }))}
				onClose={() => setAllCompanies(false)}
				onPick={setCompany}
			/>
			<RenewModal row={renewing} onClose={() => setRenewing(null)} onRenew={renew} />
		</>
	);
}
