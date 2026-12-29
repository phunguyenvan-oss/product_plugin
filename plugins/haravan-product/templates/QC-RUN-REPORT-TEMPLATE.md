# Run Report — <Dự án> / <Task con> — RUN-<yyyymmdd-hhmm>

> Xem [Quy ước giao việc Dev + QC](../references/dev-qc-delivery-contract.md). Soạn sau mỗi lần chạy và gửi thẳng trong comment task con hoặc tin nhắn handoff. Không lưu run report thành file trong repo và không ghi kết quả chạy vào bộ test case.

## 1. Kết quả

| Tổng TC đã chạy | Passed | Failed |
|:-:|:-:|:-:|
| <Z> | <X> | <Y> |

- **Kết luận** — <`PASSED ALL` / `FAILED`>
- **Label** — <Đã gắn `Passed` / Chưa gắn vì còn TC Failed hoặc mơ hồ> trên <link task con>
- **Handoff cho** — <Dev: sửa các TC Failed ở mục 3 / PO hoặc QC lead: xác nhận nghiệm thu>

## 2. Thông tin lần chạy

| Trường | Giá trị |
|---|---|
| Run ID | RUN-<yyyymmdd-hhmm> |
| Task con và issue gốc | <Link> |
| Bộ test case | <Đường dẫn và phiên bản> |
| Phạm vi chạy | <TC của task con / Retest TC fail của RUN-… / Hồi quy task …> |
| Môi trường và build | <local / dev / test, URL, commit hoặc build> |
| Bộ dữ liệu mẫu và tài khoản | <Tên bộ seed, vai trò; không ghi mật khẩu> |
| Trình duyệt / Thiết bị / Viewport | <Ví dụ Chrome, 375×812> |
| Thời gian | <hh:mm dd/mm/yyyy → hh:mm> |
| Lần chạy trước | <RUN-… / Không có> |

## 3. Danh sách TC Failed

Chỉ có hai kết quả: Passed hoặc Failed. TC không chạy được vì môi trường, thiếu dữ liệu mẫu hoặc bị lỗi khác chặn thì tính là Failed với loại `Không chạy được`. Ghi "Không có" khi pass hết và bỏ mục 4.

| # | TC ID | Tên test | Loại | Mức độ | Tóm tắt lỗi |
|---|---|---|---|---|---|
| 1 | <TC ID> | <Tên> | <`Sai kết quả` / `Không chạy được`> | <`Critical` / `Major` / `Minor` / `Trivial`> | <Bước sai và kết quả thực tế> |

## 4. Chi tiết từng TC Failed

### 4.1. <TC ID> — <Tên test>

- **AC liên quan** — <AC ID; ticket không có AC thì ghi Business rule>
- **Tài khoản / Vai trò** — <Vai trò test>
- **Tần suất** — <Luôn luôn / x/y lần>
- **Điều kiện trước** — <Dữ liệu mẫu và trạng thái cần có>
- **Các bước tái hiện** — <1. … 2. …>
- **Kết quả mong đợi** — <Theo test case, ghi số bước>
- **Kết quả thực tế** — <Đúng những gì quan sát được>
- **Evidence** — <Ảnh, console error, request lỗi (method, URL, status, response rút gọn)>

## 5. Test case còn mơ hồ cần PO làm rõ

TC mơ hồ không tính là Passed. Ghi "Không có" khi mọi kết quả mong đợi đã rõ.

| ID | TC ID | AC, BR hoặc UX liên quan | Điều chưa rõ | Câu hỏi cho PO | Phần bị chặn |
|---|---|---|---|---|---|
| `AMB-01` | <TC ID> | <ID và link> | <Spec thiếu hoặc mâu thuẫn ở đâu> | <Một câu hỏi cụ thể> | <TC hoặc task con chưa thể Passed> |

## 6. Ghi chú

<Lỗi ngoài bộ TC cần bổ sung test case, hoặc TC lỗi thời cần cập nhật. Bỏ mục này khi không có.>
