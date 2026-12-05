---
id: "<FEATURE-ID>"
feature_id: "<FEATURE-ID>"
artifact_type: "feature_overview"
status: "DRAFT"
title: "<Feature>"
owner_role: "PO"
source_refs: []
related_ids: []
---

# <Tên tính năng>

> Xem [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Thay nội dung mẫu bằng thông tin của dự án và bỏ các dòng hướng dẫn trước khi bàn giao.

## Mục tiêu và dấu hiệu thành công

Viết một đoạn ngắn về vấn đề, người gặp vấn đề và kết quả họ cần đạt. Mô tả dấu hiệu có thể quan sát để biết tính năng đạt mục tiêu. Chỉ ghi chỉ số cụ thể khi có nguồn xác nhận.

## Đối tượng và quyền

Liệt kê người hoặc hệ thống tham gia. Nêu vai trò nào thực hiện được hành động chính và dẫn đến quy tắc quyền chi tiết nếu cần.

## Phạm vi

- **Bao gồm** — <Kết quả, luồng hoặc nền tảng thuộc phạm vi>
- **Ngoài phạm vi** — <Hành vi dễ bị hiểu là thuộc phạm vi và phần giữ nguyên khi có liên quan>

## Luồng từ đầu đến cuối

1. <Điểm bắt đầu và điều kiện cần có>
2. <Các hành động và phản hồi chính theo thứ tự>
3. <Điểm kết thúc, trạng thái dữ liệu hoặc điều hướng tiếp theo>

Nêu nhánh chính ảnh hưởng tới kết quả. Dẫn sang User Story, Business Rules hoặc UX Spec để đọc chi tiết.

## Ràng buộc và điều kiện phụ thuộc

Ghi điều kiện thật sự cần có, bước bị ảnh hưởng và kết quả khi điều kiện chưa đạt. Dẫn nguồn cho ràng buộc đáng kể.

## Danh mục tài liệu của tính năng

| ID và liên kết | Nội dung người đọc tìm được | Phạm vi áp dụng |
|---|---|---|
| <US/BR/UX/DS đã có> | <Mục đích cụ thể của tài liệu> | <Luồng hoặc đối tượng áp dụng> |

## Câu hỏi còn mở

| ID | Câu hỏi cần trả lời | Mục hoặc ID bị ảnh hưởng | Có chặn bước sau? | Nguồn hoặc người xác minh |
|---|---|---|---|---|
| `OQ-001` | <Một câu hỏi cụ thể> | <Mục, ID hoặc đường dẫn> | <Có/Không và lý do> | <Nguồn hoặc vai trò> |

Khi đã rõ, cập nhật mục chính và các tài liệu liên quan rồi xóa dòng đã giải quyết. Bỏ mục này khi hết câu hỏi, trừ khi repo yêu cầu giữ tiêu đề.

## Nguồn và trạng thái

Liên kết tài liệu gốc bằng ID và đường dẫn trực tiếp. Ghi bằng chứng xác nhận, phiên bản và trạng thái tại đây hoặc trong metadata theo quy định của repo.
