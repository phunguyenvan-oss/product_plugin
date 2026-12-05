---
id: "UX-<stable-id>"
feature_id: "<feature-id>"
artifact_type: "ux_spec"
status: "DRAFT"
readiness: "PARTIAL"
title: "<Screen or flow>"
owner_role: "PRODUCT_DESIGNER"
source_refs: []
related_ids: []
---

# UX-<stable-id> — <Tên màn hình hoặc luồng>

> Xem [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Thay nội dung mẫu bằng thông tin của dự án và bỏ các dòng hướng dẫn trước khi bàn giao.

## Mục tiêu và ngữ cảnh sử dụng

Mô tả ai dùng luồng, để làm gì và kết quả cần đạt. Liên kết story và tiêu chí nghiệm thu chi phối hành vi.

## Vào, ra và điều hướng

Ghi màn hình/điểm vào, điều kiện để vào, đường quay lại, cách hủy và đích sau khi hoàn tất. Nêu dữ liệu người dùng đã nhập được giữ hay mất nếu điều đó ảnh hưởng luồng.

## Màn hình và thành phần

| Màn hình hoặc vùng | Thành phần và thứ tự | Nội dung hiển thị | Điều kiện hiển thị | DS ID và link |
|---|---|---|---|---|
| <Tên hoặc ID> | <Thành phần và vị trí> | <Nhãn hoặc nguồn dữ liệu> | <Khi nào hiển thị/ẩn> | <Component/pattern xác minh> |

Ghi bố cục, ngữ cảnh cho từng nền tảng và khác biệt theo kích thước màn hình khi có.

## Luồng tương tác

1. <Màn hình hoặc trạng thái bắt đầu>
2. <Người dùng thực hiện thao tác> → <Hệ thống phản hồi và đổi trạng thái>
3. <Điểm kết thúc hoặc bước tiếp theo>

Tách nhánh hủy, quay lại, lỗi hoặc thử lại khi có. Đặt điều kiện ở ngay bước nơi luồng rẽ nhánh.

## Trạng thái và chuyển trạng thái

| Trạng thái đầu | Sự kiện hoặc điều kiện | Phản hồi UI và hành động khả dụng | Trạng thái tiếp theo |
|---|---|---|---|
| <Rỗng, đang tải, có kết quả, không có kết quả, lỗi hoặc hạn chế quyền> | <Sự kiện> | <UI hiển thị và người dùng làm gì tiếp> | <Trạng thái sau đó> |

Chỉ giữ trạng thái thuộc phạm vi. Ghi điều kiện bật/tắt, chống gửi lặp hoặc hành vi khi mất kết nối nếu áp dụng.

## Kiểm tra dữ liệu và nội dung giao diện

| Trường hoặc hành động | Điều kiện hợp lệ | Khi nào kiểm tra | Nội dung UI hoặc khóa bản dịch | Cách sửa hoặc phục hồi |
|---|---|---|---|---|
| <Tên> | <Điều kiện hoặc BR link> | <Thời điểm> | <Copy đã xác minh> | <Hành động> |

Giữ nguyên nhãn giao diện hoặc khóa bản dịch đã có. Dẫn nguồn BR thay vì định nghĩa lại quy tắc.

## Khả năng tiếp cận

Ghi thứ tự focus, phím hỗ trợ, cách thông báo lỗi, nhãn hỗ trợ và hành vi responsive khi liên quan. Dẫn chuẩn DS cho các yêu cầu dùng chung.

## Liên kết với yêu cầu, Design System và minh họa

Dẫn tới các mục US/BR/AC và DS ID đang áp dụng. Nếu có ảnh hoặc prototype, ghi màn hình, trạng thái, nền tảng và phiên bản tham chiếu.

## Câu hỏi còn mở

| ID | Câu hỏi cần trả lời | Mục hoặc ID bị ảnh hưởng | Có chặn bước sau? | Nguồn hoặc người xác minh |
|---|---|---|---|---|
| `OQ-001` | <Một câu hỏi cụ thể> | <Mục, ID hoặc đường dẫn> | <Có/Không và lý do> | <Nguồn hoặc vai trò> |

Khi đã rõ, cập nhật mục chính và các tài liệu liên quan rồi xóa dòng đã giải quyết. Bỏ mục này khi hết câu hỏi, trừ khi repo yêu cầu giữ tiêu đề.

## Nguồn và trạng thái

Liên kết tài liệu gốc bằng ID và đường dẫn trực tiếp. Ghi bằng chứng xác nhận, phiên bản và trạng thái tại đây hoặc trong metadata theo quy định của repo.
