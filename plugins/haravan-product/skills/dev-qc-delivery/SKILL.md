---
name: dev-qc-delivery
description: "Split a READY developer handoff into small child tasks, deliver them to Dev and QC in rolling order, test on sample data, label child tasks Passed when QC passes, and report ambiguous test cases to the PO."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, label set, sample data, environments, templates and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# Dev + QC delivery

## Trigger
Use after a Developer Handoff is `READY` and work is assigned to Dev and QC, or when asked to split a handoff into tasks, plan rolling delivery, prepare sample test data, label child tasks Passed after QC, or report ambiguous test cases. Modes: `BREAKDOWN`, `NEXT_TASK`, `QC_RESULT`, `PO_REPORT`, `STATUS`.

## Procedure
1. Resolve the parent issue, pinned Product Docs revision and scope with `developer-ticket-context`. Stop if the handoff is not `READY`.
2. `BREAKDOWN` — split the scope into the smallest vertical slices QC can accept independently, following the [Dev + QC delivery contract](../../references/dev-qc-delivery-contract.md). Map every in-scope AC (or, when the ticket has no AC, every ticket Business rule) to a child task, order tasks by dependency, and write each with the [child task template](../../templates/CHILD-TASK-TEMPLATE.md). Create child issues only when the task requests it and the tracker is writable.
3. `NEXT_TASK` — pick the next child task in order. Confirm its dependencies are met, its sample data is ready, and Dev has handed off with a commit/build and self-check results. Rework from a failed task comes before a new task.
4. Sample data — use the project's seed scripts, fixtures and per-role test accounts on local or test environments only. Record the dataset and any extra edge/error/permission records in the child task. Never use production or real customer data.
5. `QC_RESULT` — read the QC run report. Apply the single `Passed` label only when every test case for the task and its related regression passed with QC's own evidence and none is ambiguous, then comment the run summary. On failure add no label, post the run report and assign back to Dev. Remove `Passed` from a task that a later regression breaks.
6. `PO_REPORT` — at the end of the workflow, collect every open `AMB-xx` test case and send the PO the child task link, what is unclear, a specific question and the blocked scope. Report `BLOCKED` until the PO answers; then update the source and test cases and rerun before applying `Passed`.
7. `STATUS` — report each child task with its link and whether it is `Passed`, the remaining order, open `AMB-xx` items, and whether every child task has passed so the parent can go to PO acceptance.

## Output
Ordered child-task list with AC coverage, sample data per task, `Passed` labels applied (with links) or requested for the owner, the PO report of open ambiguous test cases, and blockers.

## Done criteria
Every in-scope AC belongs to a child task or has a recorded reason; every `Passed` label matches observed QC evidence; every open ambiguous test case has been reported to the PO; no real data, secrets or personal data appear in tasks, comments or evidence.

## Toolkit template reference

Use [CHILD-TASK-TEMPLATE.md](../../templates/CHILD-TASK-TEMPLATE.md) for child tasks and [QC-RUN-REPORT-TEMPLATE.md](../../templates/QC-RUN-REPORT-TEMPLATE.md) for QC results. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
