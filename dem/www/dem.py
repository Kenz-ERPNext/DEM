# Copyright (c) 2026, Kenz and contributors
# The DEM frontend page: /dem and every /dem/... route (see website_route_rules in hooks.py).
# Guests get it too, so the React login page (/dem/login) can load.

import os

import frappe
from frappe.sessions import get_csrf_token

from dem.api.boot import get_boot

no_cache = 1
BUILD_FILE = ("public", "app", "dem.js")


def get_context(context):
	"""Give the page the CSRF token, the boot data and the build version."""
	context.no_cache = 1
	context.csrf_token = get_csrf_token()
	# a GET request is rolled back: commit so the new CSRF token is kept
	frappe.db.commit()
	context.boot = get_boot()
	context.build_version = _build_version()


def _build_version():
	"""Changes on every frontend build, so browsers load the new files. None when the
	frontend is not built yet (the page then says so)."""
	path = frappe.get_app_path("dem", *BUILD_FILE)
	return int(os.path.getmtime(path)) if os.path.exists(path) else None
