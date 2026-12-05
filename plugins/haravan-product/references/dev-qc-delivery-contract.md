# Quy ước giao việc Dev + QC

Áp dụng sau khi Developer Handoff đã `READY`: chia phạm vi bàn giao thành task con, Dev làm và QC nghiệm thu cuốn chiếu từng task trên dữ liệu mẫu, rồi cập nhật label task con theo kết quả QC. Hướng dẫn, tracker, tên label và môi trường test của dự án đích luôn được ưu tiên.

## 1. Chia nhỏ task

- Mỗi task con là một lát cắt dọc nhỏ nhất mà QC nghiệm thu được độc lập: một luồng, một trạng thái hoặc một nhóm AC có kết quả quan sát được. Không chia theo lớp kỹ thuật nếu lớp đó không tự nghiệm thu được (ví dụ chỉ "tạo bảng DB").
- Task con nằm dưới issue bàn giao gốc (child task, sub-task hoặc task list theo tracker của dự án). Issue gốc giữ link Product Docs tại SHA đã duyệt; task con chỉ link lại issue gốc và các AC/BR/UX liên quan, không chép spec.
- Mỗi task con ghi: kết quả nghiệm thu, AC/BR/UX liên quan, lớp thực hiện (BE, FE hoặc cả hai), phụ thuộc, bộ dữ liệu mẫu dùng để test và label hiện tại. Dùng [mẫu task con](../templates/CHILD-TASK-TEMPLATE.md).
- Mỗi AC trong phạm vi thuộc ít nhất một task con. AC chưa có task con thì ghi rõ lý do (ngoài phạm vi, bị chặn bởi câu hỏi mở).
- Kích thước gợi ý: Dev làm xong và QC test xong trong khoảng một đến hai ngày. Task lớn hơn thì chia tiếp.
- Đánh số thứ tự giao (`T1`, `T2`, …) theo phụ thuộc: API và dữ liệu nền trước, luồng chính trước luồng phụ, trạng thái lỗi và quyền sau luồng chính khi không phụ thuộc ngược.

## 2. Làm cuốn chiếu

- Dev làm lần lượt theo thứ tự giao. Xong task nào, Dev tự kiểm (build, test, gate của repo) rồi bàn giao ngay cho QC task đó, không đợi xong cả feature.
- Trong lúc QC test `T(n)`, Dev làm tiếp `T(n+1)`. Lỗi QC trả về của task đã bàn giao được ưu tiên trước task mới.
- Mỗi lần bàn giao cho QC ghi: task con, commit hoặc build, môi trường, bộ dữ liệu mẫu và bảng AC → kết quả tự kiểm của Dev.
- QC test task con theo AC của nó, kèm hồi quy những task con đã `Passed` mà thay đổi mới có thể ảnh hưởng.
- Nếu phát hiện spec thiếu hoặc mâu thuẫn, dừng phần bị ảnh hưởng, ghi câu hỏi vào issue gốc và hỏi PO. Các task con không bị ảnh hưởng vẫn chạy tiếp.

## 3. Dùng dữ liệu mẫu để test

- Dev tự kiểm và QC test trên dữ liệu mẫu giả lập của môi trường dev/test. Không dùng dữ liệu thật của khách hàng hoặc cửa hàng, không test trên Production, không gửi email, SMS hay thông báo thật khi chưa được phép.
- Dùng bộ dữ liệu mẫu và cách seed mà dự án đã ghi trong hướng dẫn (script seed, fixture, tài khoản test theo vai trò). Ghi tên bộ dữ liệu, tài khoản/vai trò và trạng thái dữ liệu cần có vào task con.
- Nếu tài khoản test chưa có dữ liệu mẫu, seed thêm theo cách dự án cho phép (ví dụ sao chép bộ mẫu chuẩn sang tài khoản test với Id mới). Chỉ thêm dữ liệu trên môi trường local/test, không sửa code để có dữ liệu.
- Dữ liệu cho trường hợp biên, lỗi và quyền phải được chuẩn bị rõ trong test case, không dựa vào dữ liệu ngẫu nhiên đang có.
- Thiếu dữ liệu làm một test case không chạy được thì tính là `Failed` với loại `Không chạy được` và nêu lý do.

## 4. Cập nhật label khi QC xong

Dùng bộ label của dự án. Nếu dự án chưa quy định, dùng bộ label mặc định sau (scoped label: mỗi nhóm chỉ giữ một giá trị):

| Label | Khi nào gắn | Ai gắn |
|---|---|---|
| `Dev::Doing` | Dev bắt đầu làm task con | Dev |
| `Dev::Done` | Dev tự kiểm đạt và bàn giao cho QC | Dev |
| `QC::Testing` | QC bắt đầu test task con | QC |
| `QC::Failed` | Có test case Failed; kèm run report trong comment | QC |
| `QC::Passed` | Mọi test case của task con và hồi quy liên quan đều Passed | QC |

- Chỉ gắn `QC::Passed` khi QC đã tự quan sát kết quả đúng và có bằng chứng. Báo cáo của Dev không thay cho bằng chứng QC.
- Khi gắn `QC::Passed`, bỏ `QC::Testing`/`QC::Failed`, comment tóm tắt run (Run ID, số TC Passed, môi trường, bộ dữ liệu mẫu) và đóng task con nếu quy trình dự án cho phép.
- Khi `QC::Failed`, comment run report theo [mẫu](../templates/QC-RUN-REPORT-TEMPLATE.md) và gán lại cho Dev. Sau khi Dev sửa, task con quay lại `Dev::Done` rồi `QC::Testing`.
- Chỉ cập nhật label của các task con có trong lần chạy. Issue gốc chỉ chuyển sang trạng thái nghiệm thu xong khi mọi task con đã `QC::Passed`; việc đóng issue gốc theo quyết định của PO hoặc quy trình dự án.
- Agent chỉ đổi label khi task yêu cầu và có quyền ghi vào tracker. Báo đúng label đã đổi kèm link task; nếu không có quyền thì liệt kê label cần đổi để người phụ trách cập nhật.

## Kiểm tra trước khi báo xong

- Mọi AC trong phạm vi thuộc một task con hoặc có lý do ghi rõ.
- Mỗi task con có kết quả nghiệm thu, dữ liệu mẫu và label đúng với trạng thái thực tế.
- Mỗi `QC::Passed` có run report hoặc comment chứng minh; mỗi `QC::Failed` có lỗi tái hiện được.
- Không có dữ liệu thật, secret hay thông tin cá nhân trong task, comment và evidence.
