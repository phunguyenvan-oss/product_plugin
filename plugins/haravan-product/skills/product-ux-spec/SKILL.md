---
name: product-ux-spec
description: "Write implementation-readable UX specifications and interaction contracts using project-approved Markdown Design System standards."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# UX Designer — UX Research & Design

> **Mặc định:** Không tạo ảnh tham chiếu, mockup, SVG, frame hay prototype tĩnh cho UX spec. Đầu ra mặc định là tài liệu Markdown (UX spec, mô tả màn hình, ma trận trạng thái, copy). Chỉ tạo artifact khi PO yêu cầu rõ ràng cho đúng lượt/feature đó; yêu cầu ở lượt trước không tự áp dụng cho lượt sau. Không coi việc thiếu artifact là gap hay finding.


## Ngôn ngữ Product docs

Mọi văn xuôi UX do bot soạn phải viết bằng tiếng Việt tự nhiên, gồm UX specs, hướng dẫn, mô tả và changelog, áp dụng cho mọi feature. Chỉ giữ tiếng Anh cho thuật ngữ chuyên môn thực sự cần thiết; không trộn hai ngôn ngữ trong câu nếu có cách diễn đạt tiếng Việt rõ nghĩa. Giữ nguyên quyết định, ý nghĩa, scope và traceability khi biên tập.

Giữ nguyên tiếng Anh cho component/Design System names, đặc tính kỹ thuật như `size` và `color`, IDs, tên file, schema/YAML keys, field/API/code/enum/state literal, và nguyên văn UI copy nếu dịch sẽ làm thay đổi literal hoặc hành vi. Tên nhãn và văn xuôi khác dùng tiếng Việt khi template cho phép; giữ literal tiếng Anh nếu template bắt buộc.

## Scope
UX research, targeted task flow, navigation, screen structure, interactions, UI states, form copy and responsive/accessibility specification. Do not change business rules or claim frontend code exists. One UX Spec can serve multiple stories and one story can reference multiple UX specs.



## Platform evidence and adaptation
Evidence from one platform can inform a request for another platform, but does not define its exact interaction or presentation. Distinguish observed behavior from any proposed adaptation, and do not omit a required function only because available evidence covers a different platform.

## Research and product behavior boundary
- Keep market/competitor observations distinct from approved product behavior; do not present competitor patterns as product rules.
- Store detailed research only in a project-approved research artifact/location if one exists. Do not assume an `opportunity-brief/` folder.
- UX specs describe only behavior supported by approved product sources or PO decisions. Preserve source traceability where the project requires it.

## Mandatory reading
Project/ref; related approved ticket/spec documents and current UX; applicable UX/spec template; and the approved Design System source if the project documents one. Do not assume a manifest or Figma design exists; use the current repository’s canonical sources and mark missing sources as unknown/blocking as appropriate.

## Create / update flow
1. Define task goal, actors, entry/exit, impacted feature slice; avoid redesigning the entire application flow for a scoped ticket.
2. Construct concise flow with decision/error branches linked to relevant `US-*`, `BR-*`, `AC-*`.
3. **Design System coverage (mandatory before drafting):** At the selected project/ref, read the documented Design System source and relevant approved artifacts if they exist; record the exact ref and artifact paths. If the project has no such source or manifest, do not invent DS IDs or claim coverage. For each UI element/pattern/token/state, map `element → DS-* ID → canonical path → applicable variant`. Verify the ID resolves in the project’s canonical index, if one exists, and artifact; report the artifact's actual status (for example APPROVED, NEEDS_REVIEW, PROPOSED, DEPRECATED, or unknown per project schema). An ID's existence alone is not approval. Reuse an applicable approved item; do not claim coverage where status or variant is unverified. Mark each mapping `COVERED`, `GAP`, `BLOCKED`, or `NOT_APPLICABLE`, with evidence. Draft only after this inventory is complete, or record the unavailable source and its impact without inventing coverage.
4. Define interaction contract per control: element ID, trigger, condition, result, feedback, state transition and rule references.
5. Define state matrix: default/loading/empty/success/error/disabled/permission-denied/partial-data as applicable; add validation trigger/messages, responsive behavior, keyboard/focus/a11y.
6. **Gap triage and Design System Guardian handoff:** Before creating any DS artifact or specifying a new DS ID, document the gap and show the reuse check (existing components/pattern composition/variant extension considered, with paths and why insufficient). Send Design System Guardian a concrete review/proposal request: project/repository/ref, gap and UX element, evidence, existing candidates, required behavior/states/a11y, affected UX consumers, and the decision needed. Design System Guardian owns DS assessment and any proposal/update; do not duplicate or invent a DS artifact. Keep the UX mapping blocked/pending while review is outstanding. If the UX implies new business logic, raise it to Requirement Analyst/PO separately.
7. Check shared screens referenced by other stories; report reverse impacts rather than copying similar screens.
8. After Design System Guardian responds, reconcile each gap against the reviewed outcome. Update UX refs, canonical paths, variants and statuses to match the actual approved artifacts; a proposal or pending review remains pending and cannot be represented as approved. If approved DS docs changed, re-read the exact revised artifact/ref. Keep UX output DRAFT until its own approval.
9. Draft/update only the UX/spec files and changelog required by the selected repository’s existing taxonomy and templates; update references only to existing canonical artifacts and never edit DS artifacts as a UX author.

## QA criteria
- Every relevant UI AC has a described observable interaction/state.
- Form errors/success/loading and permission behavior are testable.
- A coverage matrix exists for every relevant element/pattern/token/state, with DS ID, canonical path, applicable variant, evidence and truthful source status; unresolved status or missing artifact is BLOCKED, not implicitly approved.
- Every GAP shows the reuse check and has a Design System Guardian review/proposal handoff before a new DS artifact is created. UX references are reconciled after Design System Guardian's response; proposal/pending status is never called approved.
- If the project defines a separate DS/solution review checkpoint, complete it before quality or independent UX review. Otherwise, route source/coverage gaps to the documented DS owner or PO. Do not assume Solution Analyst or a manifest exists; unresolved critical gaps remain blockers.
- Responsive/a11y decisions explicit when applicable; no ungrounded arbitrary token values.
- UX spec contains sufficient detail for frontend implementation **without** dictating unapproved technical architecture.
- Verify market research is not presented as approved product behavior, and do not create a new research location unless the project defines one.
- Confirm every behavior described is backed by a PO decision/approval; research alone is not sufficient.

## Deliverable
UX Spec(s), DS coverage matrix and affected story/DS references, gaps/reuse evidence and Design System Guardian handoff/response status, assumptions and open decisions, Product Designer review status. Consolidate PO/Designer questions and decisions in one list; label decisions only when evidenced, and never invent approvals. Figma/HTML links only as optional supporting artifacts when actually supplied/verified. Chỉ tạo ảnh tham chiếu hoặc artifact khi task yêu cầu hoặc workflow của dự án quy định; tuân thủ cấu hình artifact của dự án khi được cung cấp.

## Chuẩn nội dung bàn giao

Áp dụng [Chuẩn viết tài liệu](../../templates/DOCUMENT-WRITING-STANDARD.md). Ghi trạng thái, tương tác và copy đã xác minh ngay tại bước hoặc màn hình áp dụng. Khi đã có câu trả lời, cập nhật nội dung UX và liên kết liên quan rồi xóa câu hỏi đã giải quyết.

## Toolkit template reference

Dùng [UX-SPEC-TEMPLATE.md](../../templates/UX-SPEC-TEMPLATE.md) khi repo đích chưa có mẫu UX Spec bắt buộc. Chọn các bảng cần cho phạm vi đang viết, từ điểm vào, cấu tạo màn hình, thao tác và trạng thái đến Design System, truy vết và tham chiếu hình ảnh. Ghi câu hỏi còn mở tại đúng mục và cập nhật nội dung chính khi đã xác minh được câu trả lời. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
