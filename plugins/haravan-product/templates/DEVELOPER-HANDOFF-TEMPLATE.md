# Bàn giao triển khai — <Tên ticket hoặc thay đổi>

> Xem [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Thay nội dung mẫu và bỏ các dòng hướng dẫn trước khi bàn giao.

> Trạng thái: `DRAFT`

## Yêu cầu triển khai

- **Dự án và repo code** — <Tên và link repo>
- **Kết quả bàn giao** — <Một kết quả Dev/QC có thể demo hoặc nghiệm thu>
- **Phạm vi** — <Hành vi hoặc phần thay đổi thuộc ticket>
- **Ngoài phạm vi** — <Phần không thuộc ticket, nếu cần làm rõ>

Khi ticket có nhiều luồng hoặc chỉ bàn giao một phần feature, ghi rõ phạm vi theo từng luồng. Mỗi dòng mô tả phần được triển khai trong ticket và kết quả Dev hoặc QC có thể nghiệm thu.

| Luồng trong phạm vi | Kết quả nghiệm thu | AC (hoặc Business rule nếu ticket không có AC), BR và UX liên quan | Link tới contract hoặc triển khai hiện có | Tình trạng phụ thuộc |
|---|---|---|---|---|
| <Tên luồng và phần bàn giao> | <Kết quả quan sát được và điều kiện đạt> | <ID và link tới mục áp dụng> | <Link đã xác minh, hoặc ghi rõ chưa có> | <Có thể triển khai độc lập, phụ thuộc đã đáp ứng hoặc còn chờ> |

Khi có phụ thuộc, nêu rõ phụ thuộc vào luồng, tài liệu hoặc phần triển khai nào. Nếu có blocker, chỉ rõ luồng bị chặn, lý do và điều kiện để tiếp tục.

## Task con và thứ tự giao

Chia phạm vi thành task con nhỏ nhất mà QC nghiệm thu được độc lập và giao cuốn chiếu theo thứ tự, theo [Quy ước giao việc Dev + QC](../references/dev-qc-delivery-contract.md). Mỗi task con tạo theo [mẫu task con](CHILD-TASK-TEMPLATE.md). Bỏ mục này khi ticket chỉ có một kết quả nghiệm thu.

| Thứ tự | Task con | Lớp | AC hoặc Business rule liên quan | Phụ thuộc | Dữ liệu mẫu để test | Passed |
|---|---|---|---|---|---|---|
| `T1` | <Kết quả nghiệm thu và link task> | <BE / FE / BE + FE> | <AC ID hoặc Business rule> | <Task hoặc API cần xong trước, hoặc `Không`> | <Bộ seed, tài khoản theo vai trò> | <Có / Chưa> |

QC gắn label `Passed` lên task con khi pass. Issue gốc chỉ nghiệm thu xong khi mọi task con đã `Passed` và không còn test case mơ hồ chờ PO.

## Phiên bản Product Docs

- **Repo Product Docs** — <Link repo>
- **Commit đã duyệt** — <SHA đầy đủ, hoặc `NOT APPROVED` nếu bản nháp>

## Tài liệu Dev cần đọc

Mỗi tài liệu đặt một dòng. Ghi mục liên quan và link trực tiếp tại SHA đã duyệt. Chỉ giữ hàng áp dụng; nếu tài liệu nguồn đổi, xác minh lại SHA, link và phần cần review.

| Loại / ID | Mục cần đọc và mục đích | Link trực tiếp |
|---|---|---|
| <Feature Manifest hoặc ID của US, BR, AC, UX, DS> | <Mục áp dụng cho ticket này> | [<ID hoặc tên>](<permalink tại SHA đã duyệt>) |

**Tham chiếu hình ảnh** — <Ảnh hoặc prototype hỗ trợ; ghi màn hình/trạng thái và link phiên bản nếu có>.

## Câu hỏi còn mở

| ID | Câu hỏi cần trả lời | Mục hoặc ID bị ảnh hưởng | Có chặn bước sau? | Nguồn hoặc người xác minh |
|---|---|---|---|---|
| `OQ-001` | <Một câu hỏi cụ thể> | <Mục, ID hoặc đường dẫn> | <Có/Không và lý do> | <Nguồn hoặc vai trò> |

Khi đã rõ, cập nhật mục chính và các tài liệu liên quan rồi xóa dòng đã giải quyết. Bỏ mục này khi hết câu hỏi, trừ khi repo yêu cầu giữ tiêu đề.

## Trạng thái review

- **Xác nhận Product** — <Link hoặc mã xác nhận, hoặc `PENDING`>
- **Xác nhận UX / Design** — <Link hoặc mã xác nhận, `N/A` hoặc `PENDING`>
- **Trạng thái bàn giao** — <`DRAFT` / `NEEDS_REVIEW` / `READY` / `BLOCKED`>
- **Người chuẩn bị và ngày** — <Tên, vai trò và ngày>

Chỉ đánh dấu `READY` khi đủ xác nhận và các câu hỏi chặn phạm vi đã được xử lý trong tài liệu nguồn.
