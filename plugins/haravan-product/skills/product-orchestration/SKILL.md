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
4. Use the [workflow script](scripts/README.md) to start or resume a run. Look for an existing record in the accessible host and project storage locations before starting. Prefer persistent host storage for new runs, with repository storage as fallback. Return the run ID and selected storage reference on pause.
5. Use the script to validate, checkpoint stages in order, record the actual authorized PO decision, and clean up the selected run. Keep the same workflow, task ID, checkout and storage on resume.


## Execute continuously

For every applicable stage, perform the mapped role/skill, save only authorized artifacts, run the checks documented by the target project for the changed artifact types, record actual evidence and results, and proceed to the next stage. Skip irrelevant stages with a reason. If a check fails, fix within scope and rerun it. Do not ask the user whether to continue after each stage.

Use native subagents only if the current host supports them and the task benefits from delegation. Otherwise perform the role perspectives sequentially in the same agent. Never claim delegation that did not occur.

Pause only when essential project context, source access, permissions, scope decisions, or required human approval are missing, or a required check cannot be run safely. Record the exact question/blocker and next action, then report that the run can resume. When the authorized human responds, continue from the gate without repeating completed stages unless their inputs changed.

## State and cleanup

Follow [the workflow execution contract](../../references/workflow-execution-contract.md) and [script guide](scripts/README.md). If Node.js, Git, or a shell with checkout access is unavailable, report the missing capability. Any draft prepared in that session stays unvalidated by the workflow script.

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
