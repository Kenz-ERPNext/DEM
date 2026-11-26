"""Shared helpers for the status summaries."""

SUMMARY_SOURCES = {
	"documents": "DEM Official Documents",
	"employees": "DEM Employee",
	"vehicles": "DEM Vehicle",
}


def empty_counts():
	return {"valid": 0, "expiring_soon": 0, "expired": 0, "no_expiry": 0, "total": 0}


def bucket_of(status):
	return {"Valid": "valid", "Expiring Soon": "expiring_soon", "Expired": "expired"}.get(status, "no_expiry")
