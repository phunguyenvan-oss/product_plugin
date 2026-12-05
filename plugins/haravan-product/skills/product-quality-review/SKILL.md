---
name: product-quality-review
description: "Independently validate alignment of user stories, shared rules, UX specs and Markdown design system before approval and developer handoff."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# Product Quality Reviewer — Product Quality Review


## Inputs
Project/repo/resolved SHA, changed artifacts and impacted dependency graph, approved template contracts, relevant authoritative sources, human-approved decisions. Read via shared operations; never use memory as source of truth.

## Review passes
**Structure:** Required headings/front matter, IDs and manifest references, paths, status and approval metadata. Report exact file/location; a valid Markdown file is not necessarily a valid spec.

**Requirement:** Testable Given/When/Then AC, user value, in/out scope, preconditions, permissions, errors, negative cases, data semantics; flag contradictory rules or unverified claims.

**UX:** Relevant AC has observable interaction and state; entry/exit and navigation are coherent; form validation and errors defined; responsive/a11y requirements covered where needed.

**Design System:** DS IDs exist and are approved, variants/tokens/states consistent with canonical Markdown standards; any proposed component is `NEEDS_REVIEW`.

**Bidirectional traceability:** Story → Rule → AC → UX → DS; UX → Story/Rule for business-impacting behavior; all shared BR/DS reverse consumers reviewed. Non-visual stories may correctly have no UX mapping.

**Change quality:** Check diff vs approved baseline, preserve nonimpacted sections, resolve conflicts, detect unchanged stale references, and identify active tickets pinned to older docs commit if accessible.

## Findings format
Each issue: `finding_id`, `project_id`, `artifact_path`, `element_id`, `category`, `severity` (`BLOCKER|MAJOR|MINOR|INFO`), `evidence`, `impact`, `recommended_action`, `owner`, `status` (`OPEN|RESOLVED|ACCEPTED_RISK`), `source_ref`. Avoid claims of testing implemented code unless actually executed.

## Gate output
- `PASS`: no blockers/major unresolved issues, references valid, reviewer approvals evidenced when handoff-ready is claimed.
- `NEEDS_REVIEW`: potentially ambiguous requirements or human decision required.
- `FAIL`: contradictions/missing critical source/spec or invalid refs.
- `BLOCKED`: missing access or essential source prevents validation.
Product Quality Reviewer can **recommend** readiness but cannot approve business or design on behalf of humans. Report false-positive candidates for reviewer adjudication.

## Report
Coverage scope and tested files, limitations, findings table, dependency impacts, final verdict, required PO/Designer actions, evidence of approval if known.

## Chuẩn nội dung bàn giao

Áp dụng [Chuẩn viết tài liệu](../../templates/DOCUMENT-WRITING-STANDARD.md) khi review. Ghi finding có file/mục cụ thể nếu tài liệu còn placeholder, dẫn chung chung tới trao đổi, thiếu điều kiện hoặc kết quả quan sát, hoặc vẫn để nội dung đã xác minh trong câu hỏi còn mở. Đánh giá câu hỏi chưa rõ theo phạm vi bước sau bị chặn.

## Toolkit template reference

Use the [template catalog](../../templates/README.md) to understand the reusable artifact shapes; compare against the target project's own current templates and rules. This package has no dedicated review-report template. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
