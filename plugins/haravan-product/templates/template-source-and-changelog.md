# Template source and changelog

This package provides a maintained, adaptable set of product document templates. Any source collection or project-specific variant must be identified by the Product Owner for the task. The package does not claim that templates are unchanged copies of an external source.

## Adaptation principles

- Follow the task-supplied repository taxonomy, terminology, evidence, review, and handoff requirements.
- Keep examples generic and replace placeholders only with verified project information.
- Preserve source links and explain meaningful adaptations when a task requests comparison with a supplied source.

## Changelog

| Date | Area | Summary | Context |
|---|---|---|---|
| 2026-11-28 | Research templates | Added traceable Help references, product-evidence comparison, user-flow mapping, business-rule candidates, and downstream handoff fields. | Product Owner requirements for reusable research outputs. |
| 2026-12-02 | Developer Handoff | Consolidated the handoff around delivery outcome, scope, a pinned Product Docs revision, one direct-link table, supporting visual reference, and review status; removed duplicate context sections. | Product Owner feedback on the docs-based handoff flow. |
| 2026-12-04 | Workflow execution | Added host-driven workflow orchestration, resumable per-run state, repository checks, human decision gates, and cleanup of completed or cancelled temporary run records. | Product Owner selected Codex/Claude as the workflow engine without a separate MCP service. |
| 2026-12-05 | Chuẩn viết Product Docs | Bổ sung hướng dẫn theo từng mục, chuẩn tiếng Việt và vòng đời câu hỏi còn mở cho Research, Product Docs, Design System và Developer Handoff. | Áp dụng chung cho người đọc và các bước tiếp theo. |
| 2026-12-05 | UX Spec | Mở rộng thành 12 mục, có bảng điều hướng, cấu tạo, responsive, ánh xạ Design System, trạng thái, nội dung giao diện, khả năng tiếp cận và truy vết. | Mẫu dùng chung cho nhiều repo, với vị trí và quy trình review lấy từ dự án đích. |
| 2026-12-05 | Business Rules, User Story, Developer Handoff, Chuẩn viết | Thêm hướng dẫn quy tắc tính toán có ví dụ số và bảng vai trò × trạng thái; đánh số mục User Story, thêm mục BR liên quan và tách ngoại lệ với dữ liệu phụ thuộc; thêm bảng phạm vi theo luồng cho handoff; bổ sung cách xử lý mâu thuẫn US/BR/UX và vai trò xác nhận. | Đồng bộ phần dùng chung từ bản điều chỉnh mẫu của một dự án. |
| 2026-12-05 | Giao việc Dev + QC | Thêm quy ước, skill, agent và workflow `dev-qc-delivery`: chia task con nghiệm thu độc lập, giao cuốn chiếu, test trên dữ liệu mẫu, gắn label `Passed` cho task con khi QC pass và báo PO các test case còn mơ hồ khi kết thúc; thêm mẫu task con và QC Run Report, thêm bảng task con vào Developer Handoff. | Lấy từ cách giao việc Dev + QC của một dự án. |
| 2026-12-28 | Mô tả issue, Chuẩn viết | Thêm quy tắc mô tả issue của ticket bằng đúng nội dung file ticket và mục Viết gọn, không lặp vào chuẩn viết; thêm quy tắc vào skill product-document-operations. | Product Owner yêu cầu quy chuẩn chung cho mọi nơi ghi ticket. |
| 2026-12-28 | Chuẩn viết, ticket | Ticket: Business rules viết gạch đầu dòng theo nhóm, dòng duyệt nằm ở mục Tham chiếu, ảnh hiện trạng chèn ở mục Why có khung đỏ; QC và Dev map theo Business rules khi ticket không có AC. | Product Owner làm lại mẫu ticket theo hai ticket mẫu. |
| 2026-12-31 | Mô tả issue, Chuẩn viết | Cập nhật cách soạn trực tiếp trên tracker khi issue là nơi lưu ticket; dùng template của repo đích và kiểm tra lại nội dung sau khi lưu. | Đồng bộ quy trình ticket Product hiện hành. |
