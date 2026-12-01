import frappe

CUSTOM_ROLES = [
	"Director SBRN",
	"Field IoT Engineer SBRN",
	"QA Inspector SBRN",
]

WORKFLOW_STATES = [
	{"workflow_state_name": "Draft", "style": ""},
	{"workflow_state_name": "Pending Director Approval", "style": "Warning"},
	{"workflow_state_name": "Approved", "style": "Success"},
	{"workflow_state_name": "Rejected", "style": "Danger"},
	{"workflow_state_name": "In Production", "style": "Primary"},
	{"workflow_state_name": "Pending QC Inspection", "style": "Warning"},
	{"workflow_state_name": "QC Released", "style": "Success"},
	{"workflow_state_name": "Submitted for Sign-off", "style": "Warning"},
	{"workflow_state_name": "Accepted", "style": "Success"},
	{"workflow_state_name": "Revision Needed", "style": "Danger"},
]

WORKFLOW_ACTIONS = [
	"Approve",
	"Request Director Approval",
	"Reject",
	"Release to Shop Floor",
	"Submit for QC",
	"Pass QC",
	"Submit for Sign-off",
	"Accept Handover",
	"Request Revision",
	"Resubmit",
]


def ensure_roles():
	"""Idempotently create custom SBRN roles."""
	if not frappe.db.table_exists("Role"):
		return

	for role_name in CUSTOM_ROLES:
		if not frappe.db.exists("Role", role_name):
			doc = frappe.get_doc(
				{
					"doctype": "Role",
					"role_name": role_name,
					"desk_access": 1,
				}
			)
			doc.insert(ignore_permissions=True)


def _ensure_workflow_states_and_actions():
	"""Idempotently create Workflow State and Workflow Action Master records."""
	for state_def in WORKFLOW_STATES:
		name = state_def["workflow_state_name"]
		if not frappe.db.exists("Workflow State", name):
			doc = frappe.get_doc(
				{
					"doctype": "Workflow State",
					"workflow_state_name": name,
					"style": state_def.get("style", ""),
				}
			)
			doc.insert(ignore_permissions=True)

	for action_name in WORKFLOW_ACTIONS:
		if not frappe.db.exists("Workflow Action Master", action_name):
			doc = frappe.get_doc(
				{
					"doctype": "Workflow Action Master",
					"workflow_action_name": action_name,
				}
			)
			doc.insert(ignore_permissions=True)


def _get_workflow_definitions():
	"""Return the 3 official SuryaBeku ERP workflow definitions."""
	return [
		{
			"workflow_name": "PO Approval SuryaBeku",
			"document_type": "Purchase Order",
			"is_active": 1,
			"override_status": 0,
			"send_email_alert": 0,
			"workflow_state_field": "workflow_state",
			"states": [
				{
					"state": "Draft",
					"doc_status": "0",
					"allow_edit": "Purchase User",
				},
				{
					"state": "Draft",
					"doc_status": "0",
					"allow_edit": "Purchase Manager",
				},
				{
					"state": "Pending Director Approval",
					"doc_status": "0",
					"allow_edit": "Director SBRN",
				},
				{
					"state": "Approved",
					"doc_status": "1",
					"allow_edit": "Director SBRN",
				},
				{
					"state": "Rejected",
					"doc_status": "0",
					"allow_edit": "Purchase Manager",
				},
			],
			"transitions": [
				{
					"state": "Draft",
					"action": "Approve",
					"next_state": "Approved",
					"allowed": "Purchase Manager",
					"allow_self_approval": 1,
					"condition": "doc.base_grand_total < 25000000",
				},
				{
					"state": "Draft",
					"action": "Request Director Approval",
					"next_state": "Pending Director Approval",
					"allowed": "Purchase User",
					"allow_self_approval": 1,
					"condition": "doc.base_grand_total >= 25000000",
				},
				{
					"state": "Draft",
					"action": "Request Director Approval",
					"next_state": "Pending Director Approval",
					"allowed": "Purchase Manager",
					"allow_self_approval": 1,
					"condition": "doc.base_grand_total >= 25000000",
				},
				{
					"state": "Pending Director Approval",
					"action": "Approve",
					"next_state": "Approved",
					"allowed": "Director SBRN",
					"allow_self_approval": 1,
				},
				{
					"state": "Pending Director Approval",
					"action": "Reject",
					"next_state": "Rejected",
					"allowed": "Director SBRN",
					"allow_self_approval": 1,
				},
			],
		},
		{
			"workflow_name": "Work Order QC Gate",
			"document_type": "Work Order",
			"is_active": 1,
			"override_status": 0,
			"send_email_alert": 0,
			"workflow_state_field": "workflow_state",
			"states": [
				{
					"state": "Draft",
					"doc_status": "0",
					"allow_edit": "Manufacturing Manager",
				},
				{
					"state": "Draft",
					"doc_status": "0",
					"allow_edit": "Manufacturing User",
				},
				{
					"state": "In Production",
					"doc_status": "1",
					"allow_edit": "Manufacturing User",
				},
				{
					"state": "Pending QC Inspection",
					"doc_status": "1",
					"allow_edit": "Quality Manager",
				},
				{
					"state": "Pending QC Inspection",
					"doc_status": "1",
					"allow_edit": "QA Inspector SBRN",
				},
				{
					"state": "QC Released",
					"doc_status": "1",
					"allow_edit": "Quality Manager",
				},
			],
			"transitions": [
				{
					"state": "Draft",
					"action": "Release to Shop Floor",
					"next_state": "In Production",
					"allowed": "Manufacturing Manager",
					"allow_self_approval": 1,
				},
				{
					"state": "In Production",
					"action": "Submit for QC",
					"next_state": "Pending QC Inspection",
					"allowed": "Manufacturing User",
					"allow_self_approval": 1,
				},
				{
					"state": "In Production",
					"action": "Submit for QC",
					"next_state": "Pending QC Inspection",
					"allowed": "Manufacturing Manager",
					"allow_self_approval": 1,
				},
				{
					"state": "Pending QC Inspection",
					"action": "Pass QC",
					"next_state": "QC Released",
					"allowed": "Quality Manager",
					"allow_self_approval": 1,
					"condition": "doc.custom_qc_gate_status == 'QC Passed'",
				},
				{
					"state": "Pending QC Inspection",
					"action": "Pass QC",
					"next_state": "QC Released",
					"allowed": "QA Inspector SBRN",
					"allow_self_approval": 1,
					"condition": "doc.custom_qc_gate_status == 'QC Passed'",
				},
			],
		},
		{
			"workflow_name": "Field Commissioning Sign-off",
			"document_type": "Field Commissioning Checklist",
			"is_active": 1,
			"override_status": 0,
			"send_email_alert": 0,
			"workflow_state_field": "sign_off_status",
			"states": [
				{
					"state": "Draft",
					"doc_status": "0",
					"allow_edit": "Field IoT Engineer SBRN",
				},
				{
					"state": "Draft",
					"doc_status": "0",
					"allow_edit": "Projects User",
				},
				{
					"state": "Submitted for Sign-off",
					"doc_status": "0",
					"allow_edit": "Projects User",
				},
				{
					"state": "Submitted for Sign-off",
					"doc_status": "0",
					"allow_edit": "Sales Manager",
				},
				{
					"state": "Accepted",
					"doc_status": "1",
					"allow_edit": "Projects User",
				},
				{
					"state": "Revision Needed",
					"doc_status": "0",
					"allow_edit": "Field IoT Engineer SBRN",
				},
			],
			"transitions": [
				{
					"state": "Draft",
					"action": "Submit for Sign-off",
					"next_state": "Submitted for Sign-off",
					"allowed": "Field IoT Engineer SBRN",
					"allow_self_approval": 1,
				},
				{
					"state": "Draft",
					"action": "Submit for Sign-off",
					"next_state": "Submitted for Sign-off",
					"allowed": "Projects User",
					"allow_self_approval": 1,
				},
				{
					"state": "Submitted for Sign-off",
					"action": "Accept Handover",
					"next_state": "Accepted",
					"allowed": "Projects User",
					"allow_self_approval": 1,
					"condition": "doc.iot_online_verified == 1",
				},
				{
					"state": "Submitted for Sign-off",
					"action": "Accept Handover",
					"next_state": "Accepted",
					"allowed": "Sales Manager",
					"allow_self_approval": 1,
					"condition": "doc.iot_online_verified == 1",
				},
				{
					"state": "Submitted for Sign-off",
					"action": "Accept Handover",
					"next_state": "Accepted",
					"allowed": "System Manager",
					"allow_self_approval": 1,
					"condition": "doc.iot_online_verified == 1",
				},
				{
					"state": "Submitted for Sign-off",
					"action": "Request Revision",
					"next_state": "Revision Needed",
					"allowed": "Projects User",
					"allow_self_approval": 1,
				},
				{
					"state": "Submitted for Sign-off",
					"action": "Request Revision",
					"next_state": "Revision Needed",
					"allowed": "Sales Manager",
					"allow_self_approval": 1,
				},
				{
					"state": "Revision Needed",
					"action": "Resubmit",
					"next_state": "Submitted for Sign-off",
					"allowed": "Field IoT Engineer SBRN",
					"allow_self_approval": 1,
				},
			],
		},
	]


def setup_workflows():
	"""Idempotently create custom roles, workflow states/actions, and the 3 SBRN workflows."""
	ensure_roles()
	_ensure_workflow_states_and_actions()

	for wf_def in _get_workflow_definitions():
		if not frappe.db.exists("DocType", wf_def["document_type"]):
			continue

		wf_name = wf_def["workflow_name"]
		if frappe.db.exists("Workflow", wf_name):
			doc = frappe.get_doc("Workflow", wf_name)
			doc.document_type = wf_def["document_type"]
			doc.is_active = wf_def["is_active"]
			doc.override_status = wf_def["override_status"]
			doc.send_email_alert = wf_def["send_email_alert"]
			doc.workflow_state_field = wf_def["workflow_state_field"]
			doc.set("states", wf_def["states"])
			doc.set("transitions", wf_def["transitions"])
			doc.save(ignore_permissions=True)
		else:
			doc = frappe.get_doc({"doctype": "Workflow", **wf_def})
			doc.insert(ignore_permissions=True)
