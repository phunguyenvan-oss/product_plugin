---
name: product-orchestration
description: Coordinate and execute product work across relevant skills, workflow stages, checks, and human decision points. Use for multi-step requests, cross-document changes, or work requiring sequencing and review.
---

# Product Orchestration

Codex or Claude is the workflow engine for the current task. Execute the selected workflow using the tools available in the host; do not merely explain the workflow or stop after drafting. The target project instructions define the project, repository, source of truth, roles, artifact locations, checks, and approval requirements. Do not import project-specific values from this plugin.

## Start or resume

1. Identify the requested outcome and choose the closest workflow under `../../workflows/`. Use a single skill directly for a small task.
2. Read the target project's agent instructions, README, manifest/adapter when present, applicable templates, and relevant approved sources.
3. Resolve repository, branch/ref and full commit SHA, project/feature/issue identity, requested outputs, destination, and review owner. Never invent missing values.
4. First check the host's documented persistent temporary workspace for a matching unfinished run. Use it only when the host can find and write the record and it survives into later sessions for the same user/workspace.
5. If that storage is unavailable, not discoverable after a new session, or the run needs to resume from a different host, use `.product-workflow/runs/<unique-run-id>.md` at the target repository root.
6. Look for a matching unfinished run in the selected location. Resume it. If multiple records plausibly match, ask which to resume. Otherwise create a unique run record from `../../templates/WORKFLOW-RUN-RECORD-TEMPLATE.md`.
7. Record the chosen storage type and location. Persist initial state before the first stage and update the record after every stage before proceeding.

## Execute continuously

For every applicable stage, perform the mapped role/skill, save only authorized artifacts, run the checks documented by the target project for the changed artifact types, record actual evidence and results, and proceed to the next stage. Skip irrelevant stages with a reason. If a check fails, fix within scope and rerun it. Do not ask the user whether to continue after each stage.

Use native subagents only if the current host supports them and the task benefits from delegation. Otherwise perform the role perspectives sequentially in the same agent. Never claim delegation that did not occur.

Pause only when essential project context, source access, permissions, scope decisions, or required human approval are missing, or a required check cannot be run safely. Record the exact question/blocker and next action, then report that the run can resume. When the authorized human responds, continue from the gate without repeating completed stages unless their inputs changed.

## State and cleanup

Follow [the host-driven workflow execution contract](../../references/workflow-execution-contract.md). Prefer documented persistent host temporary storage; use the project-local path only as fallback. Never stage or commit a project-local run record. Keep it while in progress, blocked, or awaiting PO input. On successful completion, report outputs and actual check results, preserve any separately requested permanent report in its approved location, then delete only this run record from its selected location. On explicit cancellation, delete only that record and do not revert product artifacts unless requested.

The run is host-driven while the Codex/Claude session is active; it is not a background job. The repository must be available with required host tools and permissions. A plugin skill does not grant access.

## Guardrails

- Keep research, recommendations, drafts, reviews, and human decisions distinct.
- Do not invent product identity, business rules, ownership, destinations, workflow states, or approval records.
- Do not claim review, approval, handoff, publication, merge, or completed checks without evidence.
- Ask before expanding scope or modifying artifacts not requested and not required by project instructions.
- Human owners retain decisions assigned to them by the target project.

## Toolkit template reference

When asked to define a new reusable workflow, use [WORKFLOW-TEMPLATE.md](../../templates/WORKFLOW-TEMPLATE.md). Existing workflow execution and approval rules still come from the task and target project. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md).

When coordinating a Dev handoff, follow the [Developer Handoff contract](../../references/developer-handoff-contract.md) and use [DEVELOPER-HANDOFF-TEMPLATE.md](../../templates/DEVELOPER-HANDOFF-TEMPLATE.md) when a handoff artifact is requested.
