# Chuẩn viết tài liệu Product

Tài liệu phải đủ rõ để người đọc tiếp nhận công việc từ file và các liên kết đi kèm. Viết thành phiên bản có thể bàn giao theo trạng thái thực tế của dự án. Bản đang review có thể hoàn chỉnh về cách đọc và vẫn mang trạng thái `DRAFT`.

## Viết để người đọc thực hiện được

- Mở đầu bằng đối tượng, tình huống, mục tiêu và phạm vi. Mỗi đoạn có một ý. Dùng danh sách số cho trình tự, danh sách gạch đầu dòng cho điều kiện riêng và bảng cho các trường hợp cần đối chiếu.
- Viết tiếng Việt tự nhiên. Giữ nguyên ID, tên file, tên trường/API, giá trị kỹ thuật, tên component và nội dung UI đã xác minh. Giữ tiêu đề bắt buộc theo schema của repo nếu có.
- Dùng chủ thể và động từ cụ thể. Khi mô tả hành vi, ghi điều kiện, thao tác, phản hồi, trạng thái hoặc tác động dữ liệu. Khi mô tả luồng, cho biết điểm vào, nhánh và điểm kết thúc.
- Ghi trực tiếp nội dung đã xác nhận ở mục phù hợp. Các câu như “theo quyết định của PO”, “PO chốt như trao đổi” hay “tham khảo chat” không đủ để Dev hoặc QC thực hiện. Giữ nguồn, link xác nhận hoặc lịch sử trong metadata, mục nguồn hoặc changelog nếu cần truy vết.
- Sau khi điền mẫu, xóa placeholder, hàng ví dụ và hướng dẫn điền. Bỏ mục tùy chọn không áp dụng nếu cấu trúc repo cho phép. Giữ trạng thái và nguồn đúng sự thật.

## Viết gọn, không lặp

- Mỗi nội dung chỉ nằm ở một nơi; nơi khác dẫn mã hoặc link. Không lặp cùng một ý ở User Story, Business Rule và AC (ticket không có AC).
- Given–When–Then không bắt buộc; dùng dạng ngắn nhất mà người nghiệm thu vẫn kiểm tra được.
- Không mô tả lại giao diện đã rõ trên Figma; chỉ ghi điều Figma chưa nói rõ.
- Chỉ viết hành vi thay đổi hoặc cần lưu ý, không chép lại toàn bộ hành vi hiện có.
- Mục không có nội dung thì bỏ hẳn nếu cấu trúc repo cho phép.

## Mô tả issue của ticket

- Khi ticket được lưu thành file trong repo và cũng có issue trên tracker, mô tả issue phải là đúng nội dung file ticket theo mẫu ticket của repo đích (bỏ dòng tiêu đề H1 vì đã có ở title issue), không viết bản tóm tắt riêng.
- Cấu trúc ticket theo mẫu của repo đích: không có Acceptance Criteria; Business rules viết thẳng các rule quan trọng thành gạch đầu dòng, gom theo nhóm in đậm khi nhiều rule, không kèm link; mọi link và dòng duyệt gom vào mục Tham chiếu ở cuối ticket; mục không có nội dung thì bỏ hẳn cả tiêu đề.
- Ảnh chụp màn hình hiện trạng chèn ngay ở mục Why: khoanh khung đỏ vùng thay đổi, một câu dẫn ghi đường dẫn menu, alt text nói khung đỏ là gì; đã có ảnh thì không tả lại bằng lời và không nhắc lại ảnh ở mục khác.
- Chỉ bổ sung tối thiểu: permalink theo SHA đã commit cho mục tham chiếu, link nguồn yêu cầu nếu có.
- Sau khi cập nhật mô tả, đọc lại issue và đối chiếu với file ticket; khi file đổi thì đồng bộ lại.
- Quy tắc cụ thể (đường dẫn mẫu, cách cập nhật) lấy từ `AGENTS.md` của repo đích.

## Đặt nội dung vào đúng tài liệu

| Tài liệu | Người đọc cần tìm thấy |
|---|---|
| Research | Bằng chứng trải nghiệm thực tế, link Help đã đối chiếu, luồng UX, quy tắc quan sát được, điểm mâu thuẫn và phạm vi chưa xác minh. |
| Tổng quan tính năng | Mục tiêu, vai trò, phạm vi và luồng tổng thể, kèm link đến chi tiết. |
| Business Rules | Điều kiện, phản hồi, ngoại lệ và tác động dữ liệu; đây là nơi định nghĩa quy tắc dùng chung. |
| User Story và AC | Giá trị người dùng, luồng thuộc phạm vi và kết quả có thể nghiệm thu. Dẫn sang BR hoặc UX để lấy chi tiết nguồn. |
| UX Spec và Design System | Tương tác, màn hình, trạng thái và copy ở UX Spec; quy tắc tái sử dụng ở Design System. |
| Developer Handoff | Kết quả Dev cần bàn giao, phạm vi và link trực tiếp tới đúng phần tài liệu tại SHA đã duyệt. |

## Câu hỏi còn mở

1. Ghi câu hỏi chưa có câu trả lời tại một mục trong tài liệu chịu tác động trực tiếp. Nêu câu hỏi cụ thể, mục hoặc ID chịu ảnh hưởng, nguồn cần xác minh và việc câu hỏi có chặn bước sau hay không. Tài liệu khác dẫn link đến mục này khi cần. Nếu US, BR và UX mô tả mâu thuẫn, ghi từng ID và link tới mục liên quan, hành vi khác nhau trong cùng tình huống, phạm vi ảnh hưởng và luồng bị chặn nếu có.
2. Chuyển câu hỏi cho người phụ trách phần bị ảnh hưởng. PO xác nhận quy tắc nghiệp vụ hoặc phạm vi nghiệm thu. Designer xác nhận hành vi giao diện. Khi có nguồn xác nhận, chuyển nội dung đã rõ thành câu văn đầy đủ ở đúng mục luồng, rule, AC hoặc trạng thái của tài liệu nguồn, rồi đối chiếu và cập nhật US, BR, UX, AC và handoff liên quan. Ghi nguồn xác nhận và cập nhật link handoff tới revision đã duyệt theo quy ước của repo.
3. Xóa dòng đã giải quyết khỏi mục câu hỏi và khỏi danh sách blocker tương ứng. Khi không còn câu hỏi thì bỏ mục này, hoặc ghi “Không có” nếu template dự án bắt buộc giữ. Nếu vẫn còn câu hỏi chặn một phần phạm vi, giữ trạng thái review phù hợp cho phần đó.

## Ví dụ minh họa

Câu hỏi “Nhân viên có thể lưu hồ sơ khi thiếu số điện thoại không?” ban đầu có thể chặn BR và AC liên quan. Sau khi yêu cầu bắt buộc có số điện thoại được xác nhận, cập nhật từng tài liệu theo vai trò của nó:

- **BR** — Khi nhân viên lưu hồ sơ với trường số điện thoại trống, hệ thống từ chối lưu và giữ nguyên hồ sơ hiện tại.
- **AC** — Cho trước hồ sơ đang được chỉnh sửa với số điện thoại trống. Khi chọn **Lưu**, thì hồ sơ không thay đổi và lỗi xuất hiện tại trường số điện thoại.
- **UX** — Khi lưu thất bại, đánh dấu trường số điện thoại, hiển thị lỗi tại trường theo nội dung giao diện đã xác minh và giữ các giá trị người dùng vừa nhập nếu hành vi đó đã được xác nhận.
- **Câu hỏi còn mở** — Xóa câu hỏi trên sau khi các mục liên quan đã được cập nhật. Giữ nguồn xác nhận trong metadata hoặc lịch sử nếu dự án yêu cầu.

Ví dụ dùng để minh họa cách viết. Dữ liệu, hành vi và UI copy của dự án phải lấy từ nguồn đã xác minh.
