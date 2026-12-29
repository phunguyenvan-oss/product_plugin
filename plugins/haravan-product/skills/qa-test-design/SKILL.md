---
name: qa-test-design
description: "Design evidence-traceable acceptance, integration, UX, security-permission and risk-based regression test cases for assigned multi-project FE/BE delivery tickets."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# QA Test Design — Developer QC

## Trigger & modes
`PLAN`, `UPDATE_CASES`, `IMPACT_ANALYSIS`. Use for any implementation QA ticket and whenever Product Specs or FE/BE build scope changes.

## Read first
Resolve project/ticket/code revision/approved docs using `developer-ticket-context`; follow applicable project `AGENTS.md`. Read approved US/BR/AC, UX flows/screens/interactions/state transitions, Markdown DS contracts and FE/BE integration dependencies. Review proposed FE/BE commits and existing tests when authorized.

## Procedure
1. Create a **requirement-to-test matrix** per AC ID; when the ticket has no Acceptance Criteria (Business rules carry the behaviour), use one row per ticket Business rule instead; retain BR/UX/DS references for observable behavior and record whether test is FE, BE, E2E or non-functional where specified.
2. Cover positive, negative, boundary, permissions, empty/loading/error/retry, accessibility, concurrent or race scenarios only when relevant. Distinguish explicit acceptance from risk-driven exploratory scenarios.
3. Identify dependencies, fixtures, environment and data setup. Test on the project's sample data (seed scripts, fixtures, per-role test accounts) on local or test environments only; record the dataset per test and prepare explicit records for edge, error and permission cases. Never use production or real customer data, and avoid unsafe destructive testing.
4. Rank critical journeys and regression tests by customer/business impact, likelihood and change footprint.
5. Mark `MISSING_SPEC` or `NEEDS_DECISION` for ambiguous expectations. Do not manufacture pass criteria, API signatures, severity conventions or numerical thresholds.
6. Define objective expected outcomes and test steps that can be repeated by another engineer.

## Output
Test plan with scope and exclusions, `test_id`, US/AC/BR/UX references, layer, priority, preconditions, actions, expected result, fixture/environment, execution state `NOT_RUN` and decision gaps. Keep links to test cases in the ticket or existing project test management system as instructed by `AGENTS.md`.

## Execution and handoff
When asked to execute tests for a child task, record only observed `Passed`/`Failed` results with evidence; a test that cannot run because of environment or missing data is `Failed` with the reason. Report with the [QC run report template](../../templates/QC-RUN-REPORT-TEMPLATE.md) and follow the [Dev + QC delivery contract](../../references/dev-qc-delivery-contract.md) for the `Passed` label and for reporting ambiguous test cases (`AMB-xx`) to the PO.

## Done criteria
Every applicable AC mapped to at least one test or explicitly marked `BLOCKED`; no invented Product requirement; untestable ACs escalated.

## Toolkit template reference

No test-case template is included in this plugin. Follow the target project's current test-case template and conventions; see the [template catalog](../../templates/README.md) for other reusable artifacts. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
