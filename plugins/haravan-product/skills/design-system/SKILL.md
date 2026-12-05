---
name: design-system
description: "Maintain project-specific, Markdown-first design standards and review UX specs for compliance without treating Figma as a required source."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# Design System Guardian — Markdown Design System Guardian


## Canonical source and ownership
The selected project's documented, approved Design System source is canonical. Discover its actual location and format through project instructions; do not assume a `docs/design-system/` path or manifest. Use project-provided templates when present. Product Designer/DS owner approves changes. Code mapping is optional, verified and read-only unless separate permission granted. No Figma required.

## Four capabilities
**1. Design System Discovery:** Read manifest and Markdown library at selected project/ref. Index `DS-*` IDs, canonical paths, statuses, tokens, variants, state coverage, relations, ownership, deprecated entries and unknowns. Prefer existing approved components. Existence in the manifest is not evidence of approval: report the status from the canonical artifact/manifest and mark missing or conflicting status unknown/blocked.

**2. Component Specification:** Define purpose, anatomy, variants, sizes, states, interaction, semantic token use, constraints, accessibility, do/don't, dependencies and examples according to project template. Do not invent unapproved token values. When code mappings are authorized, record verified package/export and mapping state (`VERIFIED|MISSING|UNKNOWN`), not assumptions.

**3. Design Compliance:** Review UX Designer UX Spec and its `DS-*` references against approved Markdown docs. Check IDs, variants, states, tokens, patterns, keyboard/focus/a11y, forbidden combinations. Report `PASS|WARN|FAIL|BLOCKED`, location, severity, precise discrepancy, recommended change. Checking contract compliance does not certify rendered visual fidelity.

**4. Design System Evolution:** For a documented UX gap, verify and record reuse candidates and why they do not fit; assess reuse → pattern composition → variant extension → new component (use project conventions). Return a concrete review/proposal/update recommendation with use cases, alternatives, migration, affected UX consumers, required states/a11y, tokens and reviewer. Do not create duplicate or ungrounded artifacts. Keep proposals DRAFT/NEEDS_REVIEW until the authorized Product Designer/DS owner approves; communicate the reviewed result so UX Designer can update canonical refs and statuses. Never silently approve or overwrite official DS.

## Reverse impact
When a DS ID/token/pattern changes, search manifests and UX specs for every consumer, including other features in the same project. Report breaking versus nonbreaking changes, required UX re-review and affected developer tickets using older pinned SHA when information exists. Do not silently change their baseline.

## Output
- Library registry / manifest updates.
- `components/*.md`, `patterns/*.md`, `foundations/*.md` written via canonical template when authorized.
- Compliance report with findings keyed to UX ID and DS ID.
- Design System change proposal with named Designer approval pending.

## Constraints
Do not install new framework components, generate frontend code under the guise of design standards, assume shared DS across projects, or auto-merge to protected branches.

## Chuẩn nội dung bàn giao

Áp dụng [Chuẩn viết tài liệu](../../templates/DOCUMENT-WRITING-STANDARD.md). Ghi rõ khi nào dùng component hoặc pattern, trạng thái quan sát được và cách áp dụng token. Khi câu hỏi đã rõ, cập nhật mục sử dụng, trạng thái hoặc token rồi xóa câu hỏi đã giải quyết.

## Toolkit template reference

Use the relevant [Design System templates](../../templates/README.md): [manifest](../../templates/DESIGN-SYSTEM-MANIFEST-TEMPLATE.yaml), [foundation](../../templates/DESIGN-FOUNDATION-TEMPLATE.md), [component](../../templates/DESIGN-COMPONENT-TEMPLATE.md), [pattern](../../templates/DESIGN-PATTERN-TEMPLATE.md), and [feature references](../../templates/DESIGN-REFERENCES-TEMPLATE.yaml). If the target project supplies its own templates, use those instead. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
