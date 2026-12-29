---
name: product-document-operations
description: "Shared skill for safe reading, drafting, updating, linking, and reviewing Product Documents across multiple approved projects."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

## Feature discovery và thư mục scaffold

- Trước khi tạo feature, tìm trong manifest, taxonomy và tài liệu hiện hữu của đúng repository để xác định feature/capability tương ứng. Tên feature phải lấy từ yêu cầu đã xác nhận hoặc nguồn có thẩm quyền trong repo; slug chỉ là dạng chuẩn hóa theo convention của repo.
- Nếu feature tương đương đã có, cập nhật đúng feature đó; không tạo bản trùng. Nếu có nhiều lựa chọn hoặc chưa rõ feature thật, hỏi PO hoặc ghi BLOCKED; không tự chọn tên theo phỏng đoán.
- Thư mục có tên _template/, template/, example/ hoặc được đánh dấu scaffold chỉ là nguồn để sao chép cấu trúc. Tuyệt đối không xem nó là feature thật, không đăng ký tên/ID của nó trong manifest và không ghi nội dung sản phẩm vào đó.
- Khi feature mới được xác nhận và repo dùng scaffold, sao chép scaffold thành thư mục mang slug của feature thật, thay toàn bộ placeholder, rồi đăng ký feature thật/ID thật trong manifest. Giữ scaffold nguyên trạng để tạo feature khác sau này.

# Shared — Product Document Operations


## Ngôn ngữ nội dung

Mọi văn xuôi do bot soạn trong Product docs, ticket và handoff phải viết bằng tiếng Việt tự nhiên cho mọi feature, gồm overview, Business Rules, User Stories, Acceptance Criteria, UX specs, hướng dẫn, mô tả và changelog. Chỉ giữ tiếng Anh cho thuật ngữ chuyên môn thực sự cần thiết; không trộn hai ngôn ngữ trong câu nếu có cách diễn đạt tiếng Việt rõ nghĩa. Khi biên tập hoặc dịch, giữ nguyên quyết định, ý nghĩa, scope và traceability.

Giữ nguyên tiếng Anh cho thuật ngữ chuyên môn cần thiết; tên component/Design System; đặc tính kỹ thuật như `size` và `color`; IDs; tên file; schema/YAML keys; field/API/code/enum/state literal; và nguyên văn UI copy khi dịch sẽ làm thay đổi literal hoặc hành vi. Phần văn xuôi, tên nhãn và heading dùng tiếng Việt nếu template cho phép; giữ đúng literal tiếng Anh khi template/schema bắt buộc và không tự đổi cấu trúc.

## Issue description for tickets

When a ticket exists both as a file in the target repository and as an issue on its tracker, the issue description must equal the ticket file content (drop the H1, since the title is the issue title), written to the repository's own ticket template. Do not write a separate summary. Keep the repository's ticket structure as is: no Acceptance Criteria, Business rules written out in full as bullets (grouped under bold headings when there are many) without links, all links and the approval line collected in the references section at the end, empty sections dropped entirely. A current-state screenshot goes inline in the Why section, with the changed area boxed in red and a one-line caption naming the menu path; it is the only image or link allowed before the references section and is not repeated elsewhere. Allowed additions are minimal: SHA permalinks in the references section and the requester's source link (for example a Lark row), which goes in the ticket's Changelog. After every update, read the issue back and compare it with the file; re-sync when the file changes. Take the template path, update method and any extra rules from the target repository's `AGENTS.md`. See `templates/DOCUMENT-WRITING-STANDARD.md` for length and no-repetition principles.

## Platform evidence and adaptation

Evidence from one platform can inform a request for another platform, but does not define its exact interaction or presentation. Distinguish observed behavior from any proposed adaptation, and do not omit a required function only because available evidence covers a different platform.

## Mandatory inputs and authority

- Resolve `project_id` and `repository.url` through explicit task context or an approved project registry. A remembered or previously used repository is **not** a default.
- Resolve the requested Git `ref` to a commit SHA before reading a baseline. Record both requested ref and resolved SHA. Never claim access without testing it.
- `feature_id` is required for feature edits unless the referenced artifact uniquely identifies its feature.
- Read the selected repo’s `AGENTS.md`, `README.md`, applicable templates and relevant approved feature documents **from the selected repository/ref**. Read a manifest only if the repository documents one. Repository contract takes precedence over examples in this skill. If contracts conflict, mark `BLOCKED` or `NEEDS_REVIEW` and explain.
- Data from other repositories may be cited as external research only when authorized and clearly labeled. Never migrate their rules, IDs, styles or approvals implicitly.

## Tuân thủ quyết định PO và đối chiếu chéo tài liệu

- Truy nguồn quyết định khi tài liệu hoặc yêu cầu tham chiếu quyết định cụ thể. Dùng nguồn PO, decision record, ticket, changelog hoặc spec được repo công nhận; không giả định có decision register hay định dạng ID dùng chung.
- Không suy diễn approval từ im lặng, phương án đề xuất hoặc nội dung ví dụ. Giữ trạng thái chưa duyệt cho tới khi có xác nhận PO/QC theo quy tắc của repo.
- Đối chiếu chéo các tài liệu thực sự tồn tại trong taxonomy của repo đích. Dùng các loại tài liệu và đường dẫn đã được xác minh; không yêu cầu tạo US/BR/AC hay manifest riêng nếu template/taxonomy hiện tại không có.
- Khi có mâu thuẫn nguồn hoặc thiếu quyết định quan trọng, báo chính xác file/section và blocker; không tự resolve bằng suy đoán.

## Competitor names and research placement

- Keep market/competitor observations distinct from approved product behavior. Do not present a competitor feature or market inference as a Product Rule.
- Store detailed research only in a repository-approved opportunity/research artifact when one exists. If no destination is defined, keep it in the requested research response or report the missing document contract; do not invent a folder.
- Product docs describe behavior decided or approved for the target product in the product’s own terms. Preserve source traceability where the project requires it.
- During CREATE, UPDATE and REVIEW, ensure research observations are not presented as approved product rules. Preserve the source and traceability, and follow the repository’s approved location for research if defined.

## Operations

**READ:** Verify access, exact path and SHA. Read source documents, any repository-defined manifest if present, referenced docs and authoritative context. Track unavailable sources.

**CREATE:** Search for existing equivalent artifact and ID first. Allocate new ID using project rules, not global assumptions. Generate using approved project template. Use the status and cross-link conventions defined by the selected project and follow its documented source references.

**UPDATE:** Read old approved baseline and requested change. Compute a scoped diff; preserve unchanged sections and stable IDs. Identify direct + reverse dependencies. Do not overwrite concurrent edits; use separate branch/MR where allowed.

**REVIEW:** Validate headings/front matter/schema, reference existence, status, assumptions, source citations, conflicting rules, missing approval. Report issues with file path and stable ID.

**DEPRECATE:** Prefer `DEPRECATED` with replacement and dependent artifact list; never silently delete referenced content.

**PUBLISH/APPROVE:** Not authorized by skill alone. Require named human approval and granted write access; never assert successful merge, ticket change, or publishing without tool confirmation.

## Source-of-truth rules

- Business behavior: approved Business Rules and User Stories; UX behavior: approved UX Specs; shared UI standards: approved Markdown Design System. Missing information is not a license to invent.
- Template files are creation contracts, **not** live artifacts. Do not treat placeholders as real requirements.
- Developer handoff follows the project-designated issue tracker and references the exact approved docs revision; do not duplicate full specs in a separate handoff location.
- Reuse a project-provided ticket hygiene skill only if present and its actual instructions/permissions have been read; do not assume its abilities.

## Artifact record

Every result must report `project_id`, repository URL, `resolved_sha`, `feature_id` (if applicable), operation, artifact paths/IDs, changed refs, status (`DRAFT|NEEDS_REVIEW|APPROVED|PARTIAL|BLOCKED|DEPRECATED` when supported by project), evidence/source links, assumptions, unknowns, reviewer role, and next actions. The agent must not set `APPROVED` itself.

## Failure behavior

If repository inaccessible: `BLOCKED` with missing permission/source and only an explicitly labeled local draft if user supplies sufficient sources. If template unavailable: request approved template or report blocker; no unofficial replacement. If a referenced ID is missing or contradictory: `NEEDS_REVIEW`, no hidden repair.

## Chuẩn nội dung bàn giao

Áp dụng [Chuẩn viết tài liệu](../../templates/DOCUMENT-WRITING-STANDARD.md) cho CREATE, UPDATE và REVIEW. Viết nội dung đã xác nhận ngay tại mục áp dụng, đặt nguồn duyệt ở metadata hoặc phần nguồn. Khi câu hỏi đã rõ, cập nhật mục chính và liên kết rồi xóa dòng khỏi danh sách còn mở.

## Toolkit template reference

Use the [template catalog](../../templates/README.md) to locate a reusable starting point. For repository configuration artifacts, see [REPOSITORY-PROFILE-TEMPLATE.yaml](../../templates/REPOSITORY-PROFILE-TEMPLATE.yaml) and [PROJECT-DOC-ADAPTER-TEMPLATE.json](../../templates/PROJECT-DOC-ADAPTER-TEMPLATE.json). These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.

## Design System repository metadata

When creating or refreshing a repository profile/adapter, record the target project's Design System root and manifest, the foundations/components/patterns locations and templates, ID prefixes, status/approval rules, and feature-level UX reference path/schema. The [repository profile](../../templates/REPOSITORY-PROFILE-TEMPLATE.yaml) and [project document adapter](../../templates/PROJECT-DOC-ADAPTER-TEMPLATE.json) contain fields for this information. Do not infer these paths; inspect the repository first.
