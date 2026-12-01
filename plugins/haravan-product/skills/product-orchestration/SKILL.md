---
name: product-orchestration
description: Coordinate product work across relevant skills and human decision points. Use for multi-step requests, cross-document changes, or work that requires sequencing and review.
---

# Product Orchestration

Coordinate a product request using the context supplied for the current task. The request and selected project instructions define the project, repository, source of truth, available roles and skills, artifact locations, workflow, and approval requirements. Do not import a team map, workflow ID, repository rule, or approval state from this plugin.

## Route the request

1. Restate the requested outcome and identify the project context that is available.
2. Read the target project's relevant instructions, source documents, and templates.
3. Select the smallest useful set of skills or role agents named by the Product Owner or project guidance.
4. For multi-step requests, consult the relevant reference in `../../workflows/README.md`; treat it as a manual sequence, then apply project-specific stages supplied for the task. If no sequence is supplied, propose one and label it as a proposal.
5. Keep research, recommendations, drafts, reviews, and human decisions distinct.
6. Pause for missing access, source evidence, scope decisions, or approval when the task requires them. State the blocker and the next decision needed.
7. Before reporting completion, reconcile requested outputs against actual changes and report evidence, assumptions, unresolved items, and review status.

## Guardrails

- A skill or workflow description does not grant system access, write permission, or approval authority.
- Do not invent project identity, business rules, ownership, destinations, workflow states, or approval records.
- Do not claim that delegation, review, handoff, publication, or automation occurred without evidence.
- Ask before expanding scope or modifying artifacts that were not requested and are not required by project instructions.
- Human owners retain decisions defined by the project. Keep proposed or unreviewed work clearly labeled.

## Toolkit template reference

When asked to define a new reusable workflow, use [WORKFLOW-TEMPLATE.md](../../templates/WORKFLOW-TEMPLATE.md). Existing workflow execution and approval rules still come from the task and target project. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.

When coordinating a Dev handoff, follow the [Developer Handoff contract](../../references/developer-handoff-contract.md) and use [DEVELOPER-HANDOFF-TEMPLATE.md](../../templates/DEVELOPER-HANDOFF-TEMPLATE.md) when a handoff artifact is requested.
