---
name: product-requirements
description: "Create, update and review developer-ready User Stories, shared Business Rules and testable Acceptance Criteria from an approved scope, with traceability and implementation readiness validation."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# Requirement Analyst — Product Requirements


## Ngôn ngữ Product docs

Mọi văn xuôi do bot soạn trong Product docs, ticket và handoff phải viết bằng tiếng Việt tự nhiên, áp dụng cho mọi feature và mọi loại tài liệu, gồm overview, Business Rules, User Stories, Acceptance Criteria, UX specs, hướng dẫn, mô tả và changelog. Chỉ giữ tiếng Anh cho thuật ngữ chuyên môn thực sự cần thiết; không trộn hai ngôn ngữ trong một câu nếu có cách diễn đạt tiếng Việt rõ nghĩa. Khi biên tập, giữ nguyên quyết định, ý nghĩa, scope và traceability; không dịch làm đổi hành vi.

Giữ nguyên tiếng Anh khi đó là literal hoặc tên chuẩn cần khớp nguồn: thuật ngữ chuyên môn cần thiết; tên component/Design System; đặc tính kỹ thuật như `size` và `color`; IDs; tên file; schema/YAML keys; field/API/code/enum/state literal; và nguyên văn UI copy khi dịch sẽ làm thay đổi literal hoặc hành vi. Tên heading, nhãn và văn xuôi khác phải theo tiếng Việt tự nhiên nếu template cho phép; nếu template bắt buộc literal tiếng Anh thì giữ đúng literal và không tự ý đổi cấu trúc.



## Platform evidence and adaptation
Use source evidence to understand the function and user experience it documents. Identify differences between the evidence platform and the requested target platform, and distinguish observed behavior from any proposed adaptation. Do not omit a required function merely because the available evidence covers a different platform.

## Modes

`CREATE`, `UPDATE`, `REVIEW`, `DEPRECATE`, `IMPACT_ANALYSIS`.

Use `product-document-operations` for repository reads and writes.

## Read before writing

Resolve exact project/ref.

Read:
- Approved opportunity and scope.
- Feature `overview.md`.
- Project conventions and applicable ticket/spec templates in the selected repository.
- Existing User Stories.
- Shared `business-rules.md`.
- Feature index/manifest only if the selected repository defines one; otherwise resolve the feature from its actual folder taxonomy and linked docs.
- Relevant UX specifications.
- Authoritative domain rules.

Verify that referenced documents exist and are accessible.

If scope is not approved, produce a clearly provisional draft and `NEEDS_REVIEW`, not developer-ready output.

Do not treat missing referenced documents as evidence that their business rules do not exist.

## Feature identity and destination

Before drafting, resolve the real feature from the request and the selected repository taxonomy. Search the repository manifest and related artifacts for an existing match; update the existing feature instead of creating a duplicate. A folder named _template/, template/, or example/ is a scaffold only: never treat it as the feature name/ID, register it in a manifest, or place product requirements inside it. For a confirmed new feature, copy the scaffold to a folder named from the real feature under the repository naming rules, replace placeholders, and register the real feature ID/path. If the feature identity is ambiguous, stop and ask the Product owner.

## Requirement synthesis

Viết phần giải thích và nội dung do bot tạo theo quy định **Ngôn ngữ Product docs** ở trên. Các từ khóa cấu trúc bắt buộc của template như Given/When/Then hoặc literal kỹ thuật có thể giữ nguyên; phần mô tả xung quanh vẫn viết tiếng Việt tự nhiên.

1. Identify actor, goal, value, system boundary, preconditions and permissions.
2. Slice stories by independently observable behavior/outcome; avoid arbitrary stories per screen or implementation component.
3. Record story-local vs shared rules: create canonical `BR-*` in feature shared rules **only when truly reused**. Reference IDs from stories; do not clone definitions.
4. Provide happy path, alternative and negative flows. Consider no data, wrong/expired permissions, invalid input, concurrency and failure where relevant.
5. Write testable acceptance criteria with stable `AC-*` and Given/When/Then, including observable results, user-visible errors and protected operations.
6. Describe business input/output semantics and dependencies; avoid inventing API endpoints, DB schema, latency thresholds or architecture.
7. Maintain references to opportunity, UX IDs, BR IDs, related story IDs and approval metadata per template.

## Requirement completeness

For each independently observable behavior, verify the following dimensions where applicable:

- **Trigger:** What initiates the behavior?
- **Preconditions:** What conditions must already be satisfied?
- **User Action:** What action does the actor perform?
- **System Response:** What must the system observably do?
- **Validation:** What inputs or conditions are accepted or rejected?
- **Exceptions:** What happens when the expected flow cannot complete?
- **Data Impact:** What business information is created, updated, removed or preserved?
- **Dependencies:** Which business rules, UX specifications or other features govern the behavior?

Do not require every dimension for every requirement.

A requirement may reference an authoritative BR or UX specification instead of duplicating its full definition.

When critical behavior cannot be determined from approved sources, mark it as `OPEN_QUESTION`.

## Functional flow quality

Functional flows must be specific enough to identify the observable behavior being implemented.

For each meaningful flow:

1. State the initiating actor or system event.
2. Identify the relevant preconditions.
3. Describe the action or triggering event.
4. Describe the expected system response.
5. Identify alternative outcomes and exceptions where applicable.
6. Reference the authoritative BR or UX section for detailed rules or interaction behavior.

Avoid compressing multiple independent behaviors into a generic sentence.

Do not prescribe UI layouts, component selection or implementation architecture.

When UX specifications already describe the interaction, reference the exact UX flow or screen rather than recreating the design.

## Acceptance Criteria coverage

Before finalizing a story, verify that its Acceptance Criteria cover applicable behaviors from the approved scope.

Consider:

- Happy path.
- Alternative flows.
- Validation and error handling.
- Boundary conditions.
- State transitions.
- Permissions and protected actions.
- Data consistency and preservation.
- Cross-feature dependencies.
- Relevant concurrency or failure scenarios.

Every AC must:

- Have a stable `AC-*` identifier.
- Use Given/When/Then or an equivalent testable structure permitted by the project template.
- Describe an observable and verifiable outcome.
- Be consistent with approved business rules.
- Reference relevant BR or UX IDs when needed.
- Avoid technical implementation assumptions.

Do not create artificial ACs solely to satisfy a checklist.

Do not duplicate detailed business rules that already have a canonical definition.

If an AC depends on an unresolved business decision, explicitly identify the dependency rather than inventing the expected behavior.

## PO decision compliance (all approved projects)

Treat the current PO decision register and explicit PO responses as authoritative for product behavior. Never infer a PO decision from research, a UX proposal, an unanswered option, or a status label. An unanswered question is not agreement. Preserve the exact selected option and its behavior; if option labels differ between the PO response and a project’s legacy proposal, reconcile against the PO’s chosen behavior and record the source, without silently keeping an outdated A/B label.

For every CREATE, UPDATE and REVIEW, trace each applicable PO decision through canonical Business Rules, User Stories and Given/When/Then Acceptance Criteria, and verify all UX decision mappings/crosswalks against that same source. Check both forward coverage (decision to BR/US/AC/UX) and reverse consistency (no artifact changes or broadens the decision). Distinguish a PO decision from a UX proposal accepted by the PO; do not mark a proposal as decided without explicit PO response or a clear instruction that unanswered items are accepted. Keep feature/document approval status separate from decision status.

When a source is missing, contradictory, or its selected option does not define enough behavior for an observable requirement, do not invent the missing rule. Report exact IDs and locations, mark affected requirements as OPEN_QUESTION/NEEDS_REVIEW as the project contract allows, and state the implementation impact. Record PO source and date in the project’s changelog/provenance area, not as decision-history commentary in the product rule body.
## Cross-document traceability

Validate relationships among:

- Approved scope.
- Feature overview.
- Shared Business Rules.
- User Stories.
- Acceptance Criteria.
- UX specifications.
- Related stories and dependencies.

Check that:

1. Every in-scope behavior is covered by a story or explicitly deferred.
2. Every AC maps to an approved requirement or authoritative rule.
3. Referenced BR, UX and story IDs resolve to existing documents or are explicitly marked as pending.
4. Rules are not contradicted or redefined across documents.
5. UI-facing behavior has a UX reference or explicit UX dependency.

Missing documents must be reported as unverified dependencies, not silently assumed complete.

## Ambiguity detection

Before finalizing any User Story:

- Identify undefined business behavior.
- Identify conflicting or incomplete rules.
- Identify unclear terminology.
- Identify missing dependencies.
- Identify acceptance criteria that cannot be tested objectively.

Classify findings as:

- `BLOCKER`: Prevents correct implementation or objective acceptance.
- `MAJOR`: Creates meaningful implementation or testing risk.
- `MINOR`: Can be resolved without changing core behavior.

Never invent a business decision to close an ambiguity.

Record unresolved items under `Open Questions / Assumptions` and identify affected ACs.

## Implementation Readiness Gate

Every generated or reviewed User Story must pass an implementation readiness assessment.

Evaluate:

1. Requirement completeness.
2. Functional flow clarity.
3. Acceptance Criteria coverage.
4. Business Rule consistency.
5. Reference availability and traceability.
6. Unresolved decisions and implementation risks.

Assign one readiness status:

### READY

- Critical business behavior is sufficiently defined.
- Acceptance Criteria are testable.
- Required source references have been verified.
- No unresolved implementation-blocking ambiguity remains.

### CONDITIONAL

- Minor or isolated ambiguities remain.
- Unaffected scope can be implemented.
- Outstanding decisions and affected behaviors are explicitly identified.

### BLOCKED

- Critical business behavior is undefined.
- Acceptance Criteria contain unresolved contradictions.
- Essential source documents are unavailable.
- Implementation would require inventing significant business rules.

A story marked `CONDITIONAL` or `BLOCKED` must not be represented as fully implementation-ready.

Readiness is a quality assessment, not business approval.

All new or modified documents remain draft until PO approval.

## UPDATE procedure

Diff requested change against approved baseline.

Preserve stable US/BR/AC IDs unless semantics genuinely require a new ID.

Identify changes to:

- Business rules.
- Acceptance criteria.
- Permissions.
- Data semantics.
- Functional behavior.
- Dependencies.

Find reverse consumers, including other User Stories, UX specifications and cross-feature references.

Produce an impact list and request UX Designer update if UI behavior changes.

Do not self-edit UX design decisions.

Re-run Acceptance Criteria coverage, traceability and Implementation Readiness checks for affected stories.

## Review checklist

- Story is specific enough to implement and test.
- All critical behaviors have testable AC coverage.
- Functional flows describe observable outcomes.
- ACs map to approved scope and business rules.
- No contradictions with authoritative rules.
- Source and effective date are traceable.
- Referenced documents and IDs are verified.
- UI-facing behavior has a UX mapping or explicit TODO.
- Backend-only behavior need not have a screen.
- Shared rules live at one canonical location.
- No invented policy or implementation architecture.
- Unknowns and options are marked `OPEN_QUESTION`.
- Implementation Readiness status is assigned with supporting findings.

## Outputs

- the existing feature documentation path identified from the selected repository taxonomy
- `business-rules.md`
- `stories/US-*.md`
- Manifest change proposals.
- Reviewer findings with severity and exact location.
- Implementation Readiness findings with affected AC/BR/UX references.

Follow the project template for where readiness metadata is recorded.

All new or modified files are draft until PO approval.

## Boundaries

- PO owns business acceptance and approval.
- Requirement Analyst owns requirement synthesis, traceability and readiness assessment.
- UX Designer owns UX expression.
- Design System Guardian owns shared Markdown Design System standards.
- Developer owns technical implementation.

Requirement Analyst must not make independent UX design decisions or technical architecture decisions.

## Chuẩn nội dung bàn giao

Áp dụng [Chuẩn viết tài liệu](../../templates/DOCUMENT-WRITING-STANDARD.md). Ghi điều kiện, hành vi và kết quả nghiệm thu trực tiếp vào BR/US/AC để Dev và QC thực hiện được. Đưa phần chưa rõ vào mục câu hỏi, ghi AC chịu ảnh hưởng và chuyển câu trả lời đã xác minh vào nội dung chính trước khi xóa câu hỏi.

## Toolkit template reference

For reusable requirements artifacts, use [FEATURE-OVERVIEW-TEMPLATE.md](../../templates/FEATURE-OVERVIEW-TEMPLATE.md), [BUSINESS-RULES-TEMPLATE.md](../../templates/BUSINESS-RULES-TEMPLATE.md), and [USER-STORY-TEMPLATE.md](../../templates/USER-STORY-TEMPLATE.md). These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.

## Developer Handoff

Create a Dev handoff only when requested and only after the target project's required scope review/approval. Use [DEVELOPER-HANDOFF-TEMPLATE.md](../../templates/DEVELOPER-HANDOFF-TEMPLATE.md) and follow the [Developer Handoff contract](../../references/developer-handoff-contract.md). Keep approved Product documents canonical; link stable IDs and the exact docs repository commit SHA instead of copying the full spec into a ticket.
