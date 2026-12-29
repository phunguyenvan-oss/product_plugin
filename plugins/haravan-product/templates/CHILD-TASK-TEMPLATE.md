# <T1> — <Kết quả nghiệm thu ngắn gọn>

> Xem [Quy ước giao việc Dev + QC](../references/dev-qc-delivery-contract.md). Thay nội dung mẫu và bỏ các dòng hướng dẫn trước khi tạo task.

- **Issue bàn giao gốc** — <Link issue gốc; Product Docs tại SHA đã duyệt nằm ở issue gốc>
- **Thứ tự giao** — <T1, T2, …> · **Lớp thực hiện** — <BE / FE / BE + FE>
- **Phụ thuộc** — <Task con hoặc API cần xong trước, hoặc `Không`>
- **Passed** — <Có label `Passed` hay chưa>

## Kết quả nghiệm thu

| AC (hoặc Business rule nếu ticket không có AC), BR và UX liên quan | Kết quả QC quan sát được |
|---|---|
| <ID và link tới mục áp dụng> | <Hành vi, trạng thái hoặc dữ liệu đúng khi đạt> |

**Ngoài phạm vi task này** — <Phần thuộc task con khác, nếu cần làm rõ>

## Dữ liệu mẫu để test

- **Môi trường** — <local / dev / test và URL; không dùng Production>
- **Bộ dữ liệu mẫu** — <Tên bộ seed/fixture và cách nạp theo hướng dẫn dự án>
- **Tài khoản và vai trò** — <Tài khoản test theo vai trò, không ghi mật khẩu>
- **Dữ liệu cần chuẩn bị riêng** — <Bản ghi cho trường hợp biên, lỗi hoặc quyền>

## Bàn giao Dev → QC

- **Commit / build** — <SHA hoặc build>
- **Dev tự kiểm** — <Lệnh build/test/gate đã chạy và kết quả thật>

| AC hoặc Business rule | Cách xử lý | Kết quả tự kiểm |
|---|---|---|
| <AC ID hoặc Business rule> | <File hoặc endpoint chính> | <Đạt / Chưa đạt và lý do> |

## Kết quả QC

<Run ID, số TC Passed/Failed, link run report. Gắn label `Passed` khi pass hết và không còn TC mơ hồ.>

**Test case còn mơ hồ** — <`AMB-xx`: TC ID, điều chưa rõ, câu hỏi cho PO; bỏ dòng này khi không có>
