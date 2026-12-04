# Host-driven workflow execution contract

Codex or Claude is the workflow engine for the current task. The host agent reads the chosen workflow, uses the tools already available in that host, records progress, runs checks, and continues through applicable stages. No separate MCP workflow service is required.

This is an interactive, host-driven run. It is not a background service: the target repository must be available in the host, and required tools and permissions must already be configured. Never claim a stage or action ran unless there is evidence.

## Start and resume

1. Identify the requested outcome and select the closest workflow. Use a single skill directly for a small, single-artifact request.
2. Read the target repository's agent instructions, README, applicable manifest/adapter, templates, and relevant approved sources before writing.
3. Confirm project/repository, issue or task identity, current ref and resolved commit SHA, feature identity, requested outputs, destination, and review owner from the request and target repository. Do not copy project-specific values from this plugin.
4. Check the host's documented persistent temporary workspace for a matching unfinished run. Use it only if the current host can find and write the record and it will remain available to later sessions under the same user/workspace.
5. If persistent host storage is unavailable, not discoverable across sessions, or the user needs to resume from a different host, store the run in `.product-workflow/runs/<unique-run-id>.md` at the target project root. Do not assume an operating-system temp folder is persistent.
6. Check the selected location for a matching unfinished run. Resume it when its issue/task and repository match. If multiple records could match, ask which one to resume. If none exists, create a unique run record from [the run-record template](../templates/WORKFLOW-RUN-RECORD-TEMPLATE.md).
7. Persist the initial run state before performing the first stage. After every stage, persist its status, evidence, output paths, checks, and next action before starting another stage.

## Execute the loop

For each applicable stage:

1. Confirm required inputs and read their current revisions.
2. Perform the work using the mapped skill and role. Use native subagents only when the host supports them; otherwise apply the roles sequentially in the same agent.
3. Save or update only authorized artifacts in the target repository. Follow its branch, taxonomy, source-of-truth, and approval rules.
4. Run the checks documented by the target repository for the changed artifact types. Also check the workflow's own completion criteria and relevant links/IDs. Never invent a command or claim a check passed without its output.
5. Record what ran and the observed result. If a check fails, fix issues within scope and rerun the relevant check. If it cannot be resolved safely, mark the run `BLOCKED` and explain the blocker.
6. Continue automatically to the next applicable stage. Record skipped stages with a reason.

Do not stop after drafting merely to ask whether to continue. Stop only when essential context/access is missing, a product decision is unresolved, the target process requires human approval, a permission prompt is required, or a check cannot be completed. State the exact decision/action needed and leave the run resumable.

## Human decision gates

The agent can prepare recommendations and drafts but cannot approve product behavior or design for a human. When approval is required, mark the run `WAITING_FOR_PO` or the target project's equivalent, record the exact question and affected artifacts, and return the decision request. When the authorized person responds, resume from that gate; do not replay completed stages unless their inputs changed.

Merging, publishing, changing tracker status, or external communication requires explicit task authorization and the target project's process. Workflow selection alone does not grant that authority.

## Run-record location and lifecycle

- Prefer the host's documented persistent, writable temporary workspace when it survives and is discoverable by later sessions under the same user/workspace.
- If that facility is unavailable or a run must be resumed from a different host, use `.product-workflow/runs/<unique-run-id>.md` at the target repository root. Record which location was selected.
- Store only run state and evidence references, not secrets or unnecessary copies of private source content.
- Do not stage or commit a project-local temporary run record. It is working state, not a deliverable.
- Preserve the record while a run is `IN_PROGRESS`, `WAITING_FOR_PO`, or `BLOCKED`, so a later session with access to the same storage can resume it.
- On successful completion, first return the final summary and preserve any requested validation report in the project's approved location; then delete only this run's temporary record from its selected location.
- When the user cancels a run, delete only that run's temporary record and leave product artifacts untouched unless the user asks to revert them.
- Never bulk-delete run records. For stale records, report the run ID and ask the owner whether to resume or discard it.

A run record is not an audit archive. If the target project requires a permanent execution or approval record, write that separate artifact only to its approved location and retain the evidence it requires.

## Completion

Before reporting completion:

- Reconcile requested outputs with actual files changed.
- Report checks run and their actual results, evidence/source revisions, skipped steps and reasons, unresolved questions, and review status.
- Confirm the temporary run record has been removed only after successful completion or cancellation.
- Never describe the workflow as completed if a required stage, check, decision, or approval is outstanding.
