# Workflow run notes

> Optional human-readable notes. The workflow script manages the actual run state as JSON. Use this template to read or reconcile older Markdown records. Prefer the host's documented persistent temporary workspace when it survives across sessions. If that is unavailable or cross-host resume is required, use `.product-workflow/runs/<unique-run-id>.md` in the target project. Do not stage or commit a project-local record. Retain or remove these notes according to the target project's process.

## Run identity

- Run ID: <unique-run-id>
- Workflow: <workflow-name>
- Status: IN_PROGRESS | WAITING_FOR_PO | BLOCKED
- State storage: HOST_PERSISTENT_TEMPORARY_WORKSPACE | PROJECT_REPO_FALLBACK
- State location: <resolved path or storage reference>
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
- Temporary record deleted from selected location: <timestamp or PENDING>
