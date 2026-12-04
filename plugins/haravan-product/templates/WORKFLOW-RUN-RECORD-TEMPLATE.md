# Workflow run record

> Temporary working state only. Keep this file under `.product-workflow/runs/`; do not stage or commit it. Delete this record after successful completion or when the user cancels the run.

## Run identity

- Run ID: <unique-run-id>
- Workflow: <workflow-name>
- Status: IN_PROGRESS | WAITING_FOR_PO | BLOCKED
- Project / repository: <project-and-repository>
- Issue / task: <issue-id-or-task-reference>
- Feature: <confirmed-feature-id-or-NONE>
- Started: <ISO-8601 timestamp>
- Last updated: <ISO-8601 timestamp>
- Requested outcome: <short description>

## Pinned context

| Source | Requested ref | Resolved SHA / version | Purpose |
|---|---|---|---|
| <path or URL> | <branch/tag/version> | <full SHA or version> | <why it is needed> |

- Target repository instructions read: <paths and revision>
- Project adapter / manifest: <path and revision, or NONE>
- Applicable templates: <paths and revisions>
- Authorized destination and write scope: <confirmed destination and scope>
- Review owner and required approval: <owner/process>

## Stage state

| # | Stage | Status | Evidence / output paths | Checks and observed results | Next action |
|---|---|---|---|---|---|
| 1 | <stage-id> | PENDING | <links/paths> | <command/check and actual result> | <next action> |

Allowed stage statuses: PENDING, IN_PROGRESS, COMPLETED, SKIPPED, WAITING_FOR_PO, BLOCKED.

## Decisions and blockers

- Decision needed: <exact question, owner, affected artifact, or NONE>
- Blocker: <missing access/source/permission and next action, or NONE>
- Assumptions: <explicit assumptions, or NONE>

## Change inventory

| Path | Action | Summary | Review status |
|---|---|---|---|
| <repository-relative path> | CREATED | <summary> | Pending review |

## Resume instructions

<Write the exact next stage and what must be re-read before continuing. Never rely on chat history alone.>

## Completion cleanup

- Final response delivered: <timestamp or PENDING>
- Permanent report saved at approved path: <path or NONE>
- Temporary record deleted: <timestamp or PENDING>
