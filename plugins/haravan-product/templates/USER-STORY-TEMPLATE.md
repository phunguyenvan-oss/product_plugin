---
id: "US-<feature>-001"
feature_id: "<FEATURE-ID>"
artifact_type: "user_story"
status: "DRAFT"
title: "<Story>"
owner_role: "PO"
source_refs: []
related_ids: []
---

# US-<feature>-001 — <Kết quả người dùng cần đạt>

> Xem [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Thay nội dung mẫu bằng thông tin của dự án và bỏ các dòng hướng dẫn trước khi bàn giao.

## Nhu cầu người dùng

Là <vai trò>, tôi muốn <thực hiện việc gì> để <đạt kết quả hoặc giải quyết vấn đề gì>. Bổ sung bối cảnh bằng một đoạn ngắn khi cần.

## Phạm vi câu chuyện

- **Bao gồm** — <Hành vi được bàn giao>
- **Ngoài phạm vi** — <Hành vi liên quan được xử lý ở story khác hoặc nằm ngoài thay đổi>

## Điều kiện và quyền

Ghi trạng thái bắt đầu, dữ liệu phải có và quyền của từng vai trò. Dẫn link `BR-*` nếu quy tắc dùng chung đã có nguồn chuẩn.

## Luồng chức năng

1. <Người dùng thực hiện hành động hoặc hệ thống nhận sự kiện>
2. <Hệ thống kiểm tra và phản hồi>
3. <Kết quả quan sát được, trạng thái cuối hoặc bước tiếp theo>

Ghi nhánh thay thế hoặc lỗi theo bước phát sinh. Dẫn tài liệu UX cho tương tác chi tiết và tài liệu BR cho quy tắc dùng chung.

## Tiêu chí nghiệm thu

### AC-<feature>-001 — <Một kết quả có thể kiểm chứng>

- **Cho trước** — <Vai trò, trạng thái và dữ liệu đầu vào>
- **Khi** — <Một hành động hoặc sự kiện>
- **Thì** — <Kết quả nhìn thấy, quyền được thực thi hoặc dữ liệu thay đổi/giữ nguyên>
- **Liên kết** — <BR hoặc UX liên quan, tới đúng mục>

Tách tiêu chí cho các nhánh khác nhau. Bao phủ luồng chính, lỗi, ngoại lệ và phân quyền nếu áp dụng. Nếu dự án lưu AC riêng, dẫn link tới AC thay cho việc chép lại.

## Ngoại lệ, dữ liệu và phụ thuộc

Nêu kết quả của các trường hợp biên có thật, như dữ liệu trống, trạng thái không hợp lệ hoặc thao tác thất bại. Ghi rõ điều gì thay đổi, điều gì giữ nguyên và cách người dùng tiếp tục nếu có.

## Tham chiếu UX

Liệt kê ID và link flow hoặc màn hình có liên quan. Mô tả ngắn mỗi link giúp Dev hoặc QC tìm phần nào.

## Câu hỏi còn mở

| ID | Câu hỏi cần trả lời | Mục hoặc ID bị ảnh hưởng | Có chặn bước sau? | Nguồn hoặc người xác minh |
|---|---|---|---|---|
| `OQ-001` | <Một câu hỏi cụ thể> | <Mục, ID hoặc đường dẫn> | <Có/Không và lý do> | <Nguồn hoặc vai trò> |

Khi đã rõ, cập nhật mục chính và các tài liệu liên quan rồi xóa dòng đã giải quyết. Bỏ mục này khi hết câu hỏi, trừ khi repo yêu cầu giữ tiêu đề.

## Nguồn và trạng thái

Liên kết tài liệu gốc bằng ID và đường dẫn trực tiếp. Ghi bằng chứng xác nhận, phiên bản và trạng thái tại đây hoặc trong metadata theo quy định của repo.
