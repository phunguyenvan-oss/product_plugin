---
name: developer-ticket-context
description: "Resolve a multi-project developer ticket into a pinned, approved Product Specs context and identify relevant project instructions without copying project-specific rules into skills."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# Developer Ticket Context — shared FE/BE skill

## Trigger
Use at the start of each developer task and again when a ticket or Product Doc revision changes. Modes: `RESOLVE`, `REFRESH`, `IMPACT_CHECK`.

## Input
`project_id`, repository locator, issue/ticket reference in the project-designated tracker, role, target ref; approved Product Docs revision from the ticket or authoritative handoff. Resolve omitted details from authorized project records; never guess another project's context.

## Procedure
1. Confirm actual repo, branch, worktree and permitted access. Scope all operations to that project.
2. Read root `AGENTS.md` plus applicable nested `AGENTS.md` for touched code paths; these are the project's engineering instructions. Do not paraphrase their rules into this skill.
3. Read the ticket in the designated tracker; locate Story ID(s), approved document revision and exact implementation scope.
4. At the **pinned docs revision**, read the actual approved ticket/spec files and linked requirements, UX and design references applicable to the assigned role. Read a manifest only if the selected repository documents one.
5. Check file existence, ID links, status/approval and cross-references. Collect dependencies and both direct and reverse links where change impact is relevant.
6. Confirm Product Spec baseline and code baseline are distinct when docs/code live in separate repos. Never silently switch to the latest docs revision.
7. Produce a short context digest with sources, paths, refs, covered AC IDs (or ticket Business rules when the ticket has no AC), unknowns and blockers. Send only relevant files to FE/BE skills.

## Conflict handling
- Ticket mismatch or unapproved docs: mark `BLOCKED`/`NEEDS_CLARIFICATION` rather than coding definitive behavior.
- Business rule vs UX conflict: report exact IDs/locations to PO/Designer; no invented compromise.
- Missing project `AGENTS.md`: check project-approved fallback instructions; if none, ask responsible owner rather than assuming a standard stack.
- Changes to approved docs during execution: run `IMPACT_CHECK`, report impact and request confirmation before rebasing behavior.

## Output
A context manifest (in response or workflow record, not necessarily a new repo file): project, ticket, repo, code ref, docs ref, linked US/BR/AC/UX/DS (Business rules of the ticket stand in for AC when there is none), dependencies, applicable `AGENTS.md` paths, status and clarification items.

## Safety
No writes to Product Specs, no automatic approval, no credential disclosure. Read only files authorized for the assigned project.

## Toolkit template reference

When a reusable repository profile or document adapter is explicitly needed, start from [REPOSITORY-PROFILE-TEMPLATE.yaml](../../templates/REPOSITORY-PROFILE-TEMPLATE.yaml) or [PROJECT-DOC-ADAPTER-TEMPLATE.json](../../templates/PROJECT-DOC-ADAPTER-TEMPLATE.json). These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.

## Developer Handoff

When resolving a developer ticket, apply the [Developer Handoff contract](../../references/developer-handoff-contract.md). Confirm the ticket points to approved Product Docs at an exact repository revision; do not treat the ticket body as a replacement for those canonical documents. If the handoff is missing a pinned revision or has unresolved implementation-blocking decisions, report the gap before providing definitive implementation context.
