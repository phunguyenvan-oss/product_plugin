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
# Quy tắc nghiệp vụ — <Tên tính năng>

> Xem [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Thay nội dung mẫu và bỏ các dòng hướng dẫn trước khi bàn giao.

## BR-<FEATURE>-001 — <Tên quy tắc>

### Phạm vi áp dụng

Ghi đối tượng, vai trò, trạng thái hoặc nền tảng chịu tác động. Nêu trường hợp loại trừ và thứ tự ưu tiên nếu có quy tắc chồng lấn.

### Điều kiện và hành vi

- **Điều kiện trước** — <Trạng thái, quyền và dữ liệu phải có>
- **Sự kiện** — <Hành động người dùng hoặc sự kiện hệ thống>
- **Nếu** — <Điều kiện có thể xác định được>
- **Hệ thống thực hiện** — <Hành vi và kết quả quan sát được>
- **Tác động dữ liệu** — <Đối tượng được tạo, sửa, xóa hoặc giữ nguyên và mốc áp dụng>

Tách quy tắc khi có điều kiện hoặc kết quả độc lập. Ghi giá trị, đơn vị, giới hạn và mốc thời gian cụ thể nếu đã xác minh.

### Ngoại lệ và ví dụ

| Tình huống | Điều kiện và hành động | Kết quả quan sát được | Tác động dữ liệu |
|---|---|---|---|
| Hợp lệ | <Đầu vào và sự kiện> | <Kết quả> | <Dữ liệu sau thao tác> |
| Bị chặn | <Quyền, trạng thái hoặc dữ liệu không hợp lệ> | <Phản hồi và cách tiếp tục nếu có> | <Dữ liệu thay đổi hay giữ nguyên> |

Bổ sung ưu tiên, xung đột, hoàn tác hoặc lưu trữ khi liên quan. Gắn link tới US, AC và UX bị tác động.

## Đối chiếu nguồn nghiên cứu

Nếu cần truy vết, liên kết `BRC-*`, `DET-*`, `EV-*` hoặc bài Help trực tiếp tới từng BR. Dữ kiện nghiên cứu chưa đủ để xác định hành vi thì giữ dưới dạng câu hỏi và ghi phạm vi bị ảnh hưởng.

## Câu hỏi còn mở

| ID | Câu hỏi cần trả lời | Mục hoặc ID bị ảnh hưởng | Có chặn bước sau? | Nguồn hoặc người xác minh |
|---|---|---|---|---|
| `OQ-001` | <Một câu hỏi cụ thể> | <Mục, ID hoặc đường dẫn> | <Có/Không và lý do> | <Nguồn hoặc vai trò> |

Khi đã rõ, cập nhật mục chính và các tài liệu liên quan rồi xóa dòng đã giải quyết. Bỏ mục này khi hết câu hỏi, trừ khi repo yêu cầu giữ tiêu đề.

## Nguồn và trạng thái

Liên kết tài liệu gốc bằng ID và đường dẫn trực tiếp. Ghi bằng chứng xác nhận, phiên bản và trạng thái tại đây hoặc trong metadata theo quy định của repo.
