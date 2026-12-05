---
id: "<DS-COMPONENT-ID>"
artifact_type: "design_component"
status: "DRAFT"
title: "<Component name>"
owner_role: "PRODUCT_DESIGNER"
source_refs: []
related_ids: []
---
# <Tên component>

> Xem [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Thay nội dung mẫu và bỏ các dòng hướng dẫn trước khi bàn giao.

## Mục đích và phạm vi sử dụng

Mô tả nhiệm vụ của component, ngữ cảnh phù hợp và trường hợp chọn component khác. Viết một ví dụ phù hợp và một ví dụ dễ dùng sai.

## Cấu tạo, biến thể và kích thước

| Phần hoặc biến thể | Bắt buộc? | Khi dùng | Quy tắc nội dung hoặc bố cục |
|---|---|---|---|
| <Tên phần, biến thể hoặc size> | <Có/Không> | <Ngữ cảnh> | <Hành vi khi nội dung dài, trống hoặc thiếu phần tùy chọn> |

## Trạng thái và tương tác

| Trạng thái | Điều kiện kích hoạt | Hiển thị và tương tác | Trạng thái tiếp theo |
|---|---|---|---|
| <Tên> | <Sự kiện/điều kiện> | <Hiển thị, focus, bàn phím, chuột hoặc chạm> | <Tên> |

## Khả năng tiếp cận

Ghi nhãn, thứ tự focus, thông báo lỗi và yêu cầu tương phản. Dẫn tới foundation nếu đã mô tả ở đó.

## Token, pattern và ánh xạ triển khai

Liên kết DS ID, token ngữ nghĩa, pattern liên quan và implementation đã xác minh. Ghi phiên bản hoặc phạm vi của khác biệt nếu có.

## Câu hỏi còn mở

| ID | Câu hỏi cần trả lời | Mục hoặc ID bị ảnh hưởng | Có chặn bước sau? | Nguồn hoặc người xác minh |
|---|---|---|---|---|
| `OQ-001` | <Một câu hỏi cụ thể> | <Mục, ID hoặc đường dẫn> | <Có/Không và lý do> | <Nguồn hoặc vai trò> |

Khi đã rõ, cập nhật mục chính và các tài liệu liên quan rồi xóa dòng đã giải quyết. Bỏ mục này khi hết câu hỏi, trừ khi repo yêu cầu giữ tiêu đề.

## Nguồn và trạng thái

Liên kết tài liệu gốc bằng ID và đường dẫn trực tiếp. Ghi bằng chứng xác nhận, phiên bản và trạng thái tại đây hoặc trong metadata theo quy định của repo.
