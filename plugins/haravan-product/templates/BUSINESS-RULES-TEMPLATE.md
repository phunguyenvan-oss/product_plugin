---
id: "BR-<FEATURE>-001"
feature_id: "<FEATURE-ID>"
artifact_type: "business_rules"
status: "DRAFT"
title: "Business Rules — <Feature>"
owner_role: "PO"
source_refs: []
related_ids: []
---
# Business Rules — <Feature>

> This is a creation template, not an approved product artifact.
> Replace every placeholder and validate the target project's current schema before writing.

## BR-<FEATURE>-001 — <Rule name>

### Applicability

State the capability, actor, locations/roles, scope boundary and any conditions under which this rule does not apply.

### Condition / Action

Write one independently testable behavioral contract:

- **Preconditions:** <state required before the trigger>
- **Trigger:** <user action or system event>
- **When:** <specific condition or branch>
- **Then:** <observable system behavior>
- **Validate:** <accepted/rejected values and visible feedback>
- **Data effect:** <create/update/delete/retain/snapshot>

Use stable literals for enum values, statuses, UI copy or field names only when they are authoritative.

### Examples / Nonexamples

| Type | Given | When | Expected |
|---|---|---|---|
| Example | <valid state> | <trigger> | <observable result> |
| Nonexample | <invalid or blocked state> | <trigger> | <visible rejection and unchanged data> |

### Exceptions

Record precedence, empty/error states, permissions, concurrency/conflict behavior, rollback, destructive-action handling, recovery and retention. Use `OPEN_QUESTION` when the target project has not decided.

### Affected Stories

- `US-<FEATURE>-001`

### Source / Decision Owner / Status

- Research and evidence: `BRC-*`, `DET-*`, `EV-*`.
- PO decision: `<decision ID or NONE>`.
- Decision owner: `<PO|PRODUCT_DESIGNER|ENGINEERING>`.
- Status: `DRAFT`.

## Research-to-rule mapping

| Research candidate (`BRC-*`) | Project rule | Disposition | Remaining decision |
|---|---|---|---|
| `BRC-<CAPABILITY>-001` | `BR-<FEATURE>-001` | `BR_DRAFT_READY` | `<none or decision ID>` |

Only map a candidate when its condition, behavior, validation, data effect, exceptions and evidence are sufficient. `NEEDS_DECISION` and `BLOCKED` candidates remain visible but cannot be presented as complete rules. Follow the task-supplied research and requirements guidance for any additional derivation criteria.

## Rule quality gate

- One rule expresses one independently testable behavior.
- Examples and nonexamples agree with the condition/action.
- Failure and blocked paths describe observable outcomes.
- Data impact and retention are explicit.
- Dependencies and affected stories resolve.
- Source evidence and decision owner are traceable.
- No competitor-only behavior or unsupported inference is marked `APPROVED`.
