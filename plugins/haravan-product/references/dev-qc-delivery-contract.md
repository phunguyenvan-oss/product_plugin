# Quy ước giao việc Dev + QC

Áp dụng sau khi Developer Handoff đã `READY`: chia phạm vi bàn giao thành task con, Dev làm và QC nghiệm thu cuốn chiếu từng task trên dữ liệu mẫu, rồi gắn label `Passed` cho task con khi QC pass và báo PO các test case còn mơ hồ. Hướng dẫn, tracker, tên label và môi trường test của dự án đích luôn được ưu tiên.

## 1. Chia nhỏ task

- Mỗi task con là một lát cắt dọc nhỏ nhất mà QC nghiệm thu được độc lập: một luồng, một trạng thái hoặc một nhóm AC có kết quả quan sát được. Ticket không có AC thì dùng Business rule của ticket thay cho AC. Không chia theo lớp kỹ thuật nếu lớp đó không tự nghiệm thu được (ví dụ chỉ "tạo bảng DB").
- Task con nằm dưới issue bàn giao gốc (child task, sub-task hoặc task list theo tracker của dự án). Issue gốc giữ link Product Docs tại SHA đã duyệt; task con chỉ link lại issue gốc và các AC/BR/UX liên quan, không chép spec.
- Mỗi task con ghi: kết quả nghiệm thu, AC/BR/UX liên quan, lớp thực hiện (BE, FE hoặc cả hai), phụ thuộc, bộ dữ liệu mẫu dùng để test và đã `Passed` hay chưa. Dùng [mẫu task con](../templates/CHILD-TASK-TEMPLATE.md).
- Mỗi AC (hoặc Business rule của ticket khi không có AC) trong phạm vi thuộc ít nhất một task con. Mục chưa có task con thì ghi rõ lý do (ngoài phạm vi, bị chặn bởi câu hỏi mở).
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

## 4. Gắn label `Passed` khi QC pass

- Chỉ dùng một label: `Passed` (hoặc tên tương đương dự án đã quy định). Không dùng label cho các bước Dev đang làm, chờ QC hay QC fail.
- QC gắn `Passed` lên task con khi mọi test case của task đó và phần hồi quy liên quan đều Passed, với bằng chứng QC tự quan sát. Báo cáo của Dev không thay cho bằng chứng QC.
- Khi gắn `Passed`, comment tóm tắt lần chạy (Run ID, số TC Passed, môi trường, bộ dữ liệu mẫu) và đóng task con nếu quy trình dự án cho phép.
- Khi có TC Failed, không gắn label. Comment run report theo [mẫu](../templates/QC-RUN-REPORT-TEMPLATE.md) và gán lại cho Dev. Nếu hồi quy làm hỏng một task con đã `Passed`, gỡ `Passed` khỏi task đó và comment lý do.
- Issue gốc chỉ nghiệm thu xong khi mọi task con đã `Passed`; việc đóng issue gốc theo quyết định của PO hoặc quy trình dự án.
- Agent chỉ gắn hoặc gỡ label khi task yêu cầu và có quyền ghi vào tracker. Báo đúng thay đổi kèm link task; nếu không có quyền thì liệt kê task cần gắn `Passed` để người phụ trách cập nhật.

## 5. Báo PO các test case còn mơ hồ

- Trong lúc thiết kế và chạy test, QC ghi mỗi điểm spec thiếu, mâu thuẫn hoặc chưa đủ để xác định kết quả mong đợi thành một mục `AMB-xx`: TC ID, AC/BR/UX liên quan, điều chưa rõ, giả định đang dùng (nếu có) và mức ảnh hưởng.
- TC còn mơ hồ không được tính là Passed. Task con chứa TC đó chưa được gắn `Passed` cho đến khi PO làm rõ và QC chạy lại, trừ khi PO xác nhận tách TC đó ra khỏi phạm vi task.
- Khi kết thúc workflow, kể cả khi mọi task con khác đã `Passed`, gửi PO danh sách các `AMB-xx` còn mở kèm link task con, câu hỏi cụ thể cần PO trả lời và phần bị chặn. Ghi danh sách này vào issue gốc theo quy trình dự án.
- Sau khi PO trả lời, cập nhật tài liệu nguồn và test case, chạy lại các TC liên quan rồi mới gắn `Passed`. Workflow chỉ kết thúc ở trạng thái hoàn tất khi không còn `AMB-xx` mở; ngược lại báo `BLOCKED` chờ PO.

## Kiểm tra trước khi báo xong

- Mọi AC trong phạm vi thuộc một task con hoặc có lý do ghi rõ.
- Mỗi task con có kết quả nghiệm thu và dữ liệu mẫu; chỉ task con đã pass đủ mới có label `Passed`, kèm comment chứng minh.
- Mỗi TC Failed có lỗi tái hiện được.
- Mọi `AMB-xx` còn mở đã được gửi PO kèm câu hỏi cụ thể.
- Không có dữ liệu thật, secret hay thông tin cá nhân trong task, comment và evidence.
