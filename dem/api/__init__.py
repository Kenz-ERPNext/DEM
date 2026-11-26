"""DEM API. Every function is called as dem.api.<name> (also from the React frontend)."""

from dem.api.access import (
	allow_user,
	client_users,
	grant_client_access,
	has_app_permission,
	revoke_client_access,
)
from dem.api.boot import get_boot
from dem.api.calendar import get_expiry_calendar
from dem.api.dashboard import get_company_detail, get_dashboard_summary
from dem.api.expiries import get_upcoming_expiries, renew
from dem.api.hierarchy import get_hierarchy
from dem.api.jobs import get_reminder_status, run_reminders_now
from dem.api.search import document_type_query, search

__all__ = [
	"allow_user",
	"client_users",
	"document_type_query",
	"get_boot",
	"get_company_detail",
	"get_dashboard_summary",
	"get_expiry_calendar",
	"get_hierarchy",
	"get_reminder_status",
	"get_upcoming_expiries",
	"grant_client_access",
	"has_app_permission",
	"renew",
	"revoke_client_access",
	"run_reminders_now",
	"search",
]
