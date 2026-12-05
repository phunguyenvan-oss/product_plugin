---
id: "WF-<id>"
artifact_type: "workflow"
status: "DRAFT"
owner_role: "PRODUCT_OPERATIONS"
scope: "UNIVERSAL"
---

# <Workflow>

## Goal
<Outcome and trigger>

## Roles
<Roles and mapped skills; note whether delegation is optional by host>

## Inputs
<Required source, repository/ref, issue/feature identity, destination and review owner>

## Stages
### <stage-id>
- Role / skill:
- Inputs:
- Outputs:
- Evidence to record:
- Checks to run:
- Stop condition:
- Human approval gate:
- Write scope:

## Decisions
<Human-owned decisions and resume behavior>

## State and recovery
- Run-record location: host's documented persistent temporary workspace when cross-session persistence is available; otherwise `.product-workflow/runs/<unique-run-id>.md` in the target repo
- Persist state: before first stage and after every stage.
- Resume: continue from the last completed stage; do not repeat unchanged completed work.
- Failure: record error/evidence; fix in scope or mark BLOCKED.
- Completion/cancellation: delete only the temporary run record; preserve requested product artifacts and any project-required permanent record.

## Completion criteria
<Required outputs, checks and reporting status>

## Execution constraints
- Executed by the Codex or Claude host agent while its session is active; not a background service.
- Follow the target project's instructions, permissions, repository conventions and approval process.
- Do not claim actions or checks without evidence.
