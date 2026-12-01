import frappe

from suryabeku_erp.setup.custom_fields import setup_custom_fields
from suryabeku_erp.setup.workflows import ensure_roles, setup_workflows
from suryabeku_erp.setup.workspaces import setup_workspaces


def before_install():
	"""Ensure custom SBRN roles exist before DocType JSONs with Role permissions sync."""
	ensure_roles()


def after_install():
	"""Run idempotent schema setup after suryabeku_erp installation."""
	_run_setup()


def after_migrate():
	"""Re-apply idempotent custom fields, workflows, and workspaces after bench migrate."""
	_run_setup()


def _run_setup():
	ensure_roles()
	setup_custom_fields()
	setup_workflows()
	setup_workspaces()
	frappe.clear_cache()
