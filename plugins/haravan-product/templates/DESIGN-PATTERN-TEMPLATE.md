---
id: "<DS-PATTERN-ID>"
artifact_type: "design_pattern"
status: "DRAFT"
title: "<Pattern name>"
owner_role: "PRODUCT_DESIGNER"
source_refs: []
related_ids: []
---
# <Tên pattern>

> Xem [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Thay nội dung mẫu và bỏ các dòng hướng dẫn trước khi bàn giao.

## Vấn đề và trường hợp sử dụng

Mô tả nhiệm vụ người dùng, điểm bắt đầu và khi nào nên áp dụng pattern. Cho một ví dụ phù hợp và một trường hợp cần cách khác.

## Thành phần cần dùng

Liệt kê component bắt buộc/tùy chọn, vai trò trong luồng và liên kết DS ID. Dẫn link chuẩn thay vì sao chép thuộc tính của component.

## Trình tự tương tác

1. <Ngữ cảnh và điểm vào>
2. <Hành động, phản hồi và điều kiện rẽ nhánh>
3. <Kết quả, trạng thái tiếp theo hoặc cách quay lại>

## Trạng thái, kiểm tra và khả năng tiếp cận

Nêu điều kiện chuyển trạng thái, hành vi khi lỗi/hủy/thử lại, thứ tự focus, bàn phím và thông báo hỗ trợ. Dẫn UX Spec áp dụng nếu có.

## Câu hỏi còn mở

| ID | Câu hỏi cần trả lời | Mục hoặc ID bị ảnh hưởng | Có chặn bước sau? | Nguồn hoặc người xác minh |
|---|---|---|---|---|
| `OQ-001` | <Một câu hỏi cụ thể> | <Mục, ID hoặc đường dẫn> | <Có/Không và lý do> | <Nguồn hoặc vai trò> |

Khi đã rõ, cập nhật mục chính và các tài liệu liên quan rồi xóa dòng đã giải quyết. Bỏ mục này khi hết câu hỏi, trừ khi repo yêu cầu giữ tiêu đề.

## Nguồn và trạng thái

Liên kết tài liệu gốc bằng ID và đường dẫn trực tiếp. Ghi bằng chứng xác nhận, phiên bản và trạng thái tại đây hoặc trong metadata theo quy định của repo.
