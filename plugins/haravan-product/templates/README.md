# Bộ mẫu tài liệu Haravan Product

Áp dụng [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md) khi tạo hoặc cập nhật các tài liệu Product. Trước khi chọn mẫu, đọc hướng dẫn, taxonomy và template bắt buộc của repo đích. Giữ heading, schema, ID, trạng thái và đường dẫn mà repo yêu cầu.

## Chọn mẫu theo đầu ra

| Đầu ra | Mẫu |
|---|---|
| Mô tả issue của ticket Product | Ticket template của repo đích và [chuẩn viết mô tả issue](DOCUMENT-WRITING-STANDARD.md#mô-tả-issue-của-ticket) |
| Nghiên cứu cấp sản phẩm, module và tính năng | [Research Index](PRODUCT-RESEARCH-INDEX-TEMPLATE.md), [Module Research](MODULE-RESEARCH-TEMPLATE.md), [Feature Research](RESEARCH-TEMPLATE.md) |
| Dữ liệu chuyển tiếp từ nghiên cứu | [Research Handoff JSON](RESEARCH-HANDOFF-TEMPLATE.json), [Research Registry TSV](RESEARCH-REGISTRY-TEMPLATE.tsv) |
| Giả thuyết cơ hội | [Opportunity Brief](OPPORTUNITY-BRIEF-TEMPLATE.md) |
| Tổng quan tính năng | [Feature Overview](FEATURE-OVERVIEW-TEMPLATE.md) |
| Quy tắc, nhu cầu người dùng và nghiệm thu | [Business Rules](BUSINESS-RULES-TEMPLATE.md), [User Story và AC](USER-STORY-TEMPLATE.md) |
| Màn hình, luồng và trạng thái | [UX Spec](UX-SPEC-TEMPLATE.md) với mẫu bảng cho điều hướng, cấu tạo màn hình, tương tác, trạng thái, truy vết và mức sẵn sàng |
| Chuẩn thiết kế dùng chung | [Foundation](DESIGN-FOUNDATION-TEMPLATE.md), [Component](DESIGN-COMPONENT-TEMPLATE.md), [Pattern](DESIGN-PATTERN-TEMPLATE.md), [Manifest](DESIGN-SYSTEM-MANIFEST-TEMPLATE.yaml), [Tham chiếu DS](DESIGN-REFERENCES-TEMPLATE.yaml) |
| Bàn giao triển khai | [Developer Handoff](DEVELOPER-HANDOFF-TEMPLATE.md) |
| Giao việc Dev + QC cuốn chiếu | [Task con](CHILD-TASK-TEMPLATE.md), [QC Run Report](QC-RUN-REPORT-TEMPLATE.md), theo [Quy ước giao việc Dev + QC](../references/dev-qc-delivery-contract.md) |
| Cấu hình repo dự án | [Repository Profile](REPOSITORY-PROFILE-TEMPLATE.yaml), [Project Doc Adapter](PROJECT-DOC-ADAPTER-TEMPLATE.json) |
| Cấu hình agent và workflow | [Agent](AGENT-TEMPLATE.md), [Skill](SKILL-TEMPLATE.md), [Workflow](WORKFLOW-TEMPLATE.md), [Ghi chú run cũ](WORKFLOW-RUN-RECORD-TEMPLATE.md) |

## Trước khi bàn giao

- Thay nội dung mẫu bằng thông tin đã xác minh. Bỏ hướng dẫn điền, ví dụ và placeholder trong bản giao.
- Mỗi tài liệu ghi trực tiếp hành vi và kết quả thuộc phạm vi, dùng tiếng Việt và dẫn link đến nguồn chuẩn khi cần đọc chi tiết.
- Chỉ giữ câu hỏi chưa giải quyết. Khi đã xác minh, cập nhật mục chính và artifact liên quan, sau đó xóa câu hỏi khỏi danh sách đang mở.
- Workflow dùng [script điều phối](../skills/product-orchestration/scripts/README.md) để lưu trạng thái tạm. Run record không nằm trong bộ tài liệu sản phẩm.
