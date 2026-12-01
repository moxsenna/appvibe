"""Main entry point for idempotent PT SuryaBeku Rekayasa Nusantara ERPNext v15 seeding."""

from __future__ import annotations

import frappe

from suryabeku_erp.seed.seed_company_accounts import seed_company_accounts
from suryabeku_erp.seed.seed_hr_org import seed_hr_org
from suryabeku_erp.seed.seed_items_bom import seed_items_bom
from suryabeku_erp.seed.seed_partners import seed_partners
from suryabeku_erp.seed.seed_transactions import seed_transactions


def run_all_seeds(force: bool = False) -> dict:
	"""Run all SuryaBeku master & transaction seeders in dependency order (100% idempotent).

	Invoked via:
		bench --site suryabeku.localhost execute suryabeku_erp.seed.run_seed.run_all_seeds
	"""
	force = bool(force)
	prev_ignore_permissions = getattr(frappe.flags, "ignore_permissions", False)
	frappe.flags.ignore_permissions = True

	try:
		# Ensure core setup (roles, custom fields, workflows, workspaces) exists if installed
		from suryabeku_erp.setup.install import after_migrate

		after_migrate()

		results = {
			"company_accounts": seed_company_accounts(force=force),
			"hr_org": seed_hr_org(force=force),
			"items_bom": seed_items_bom(force=force),
			"partners": seed_partners(force=force),
			"transactions": seed_transactions(force=force),
		}
		frappe.db.commit()
		return results
	finally:
		frappe.flags.ignore_permissions = prev_ignore_permissions
