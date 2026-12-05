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

> Áp dụng [chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Thay ví dụ và placeholder bằng ngữ cảnh đã xác minh rồi bỏ phần hướng dẫn khi bàn giao. Khi cần review nội dung chưa xác nhận, ghi rõ đó là đề xuất, mẫu minh họa, tham khảo hoặc câu hỏi còn mở. Dùng các nhãn theo quy ước của dự án.

## 1. Mục tiêu và ngữ cảnh sử dụng

Viết một đoạn ngắn để người đọc biết ai dùng luồng, việc họ thực hiện và kết quả cần đạt. Ghi ranh giới của màn hình hoặc luồng.

| Nội dung | Đặc tả |
|---|---|
| Mục tiêu | <Kết quả người dùng nhận thấy> |
| Người dùng và quyền | <Vai trò thực hiện và điều kiện quyền, kèm BR nếu có> |
| Story và tiêu chí nghiệm thu | <ID và link tới US/AC liên quan> |
| Phạm vi | <Màn hình hoặc thao tác được bàn giao> |
| Ngoài phạm vi | <Phần xử lý ở luồng khác hoặc trong lần thay đổi khác> |
| Nền tảng và thiết bị | <Phạm vi đã xác nhận, gồm khác biệt quan trọng> |

### 1.1. Nguồn xác nhận phạm vi và hành vi

Viết hành vi đã xác nhận ngay tại mục điều hướng, thao tác, trạng thái hoặc kiểm tra dữ liệu. Mục này lưu nguồn để truy vết.

| ID tham chiếu | Mục sử dụng | Nguồn và phiên bản | Trạng thái bằng chứng |
|---|---|---|---|
| `DEC-001` | <Mục đã cập nhật và phần phạm vi liên quan> | <Link và commit hoặc thời điểm xác nhận> | `[APPROVED]`, `[PROPOSED]`, `[FIXTURE]` hoặc `[BENCHMARK]` |

## 2. Điểm vào, điểm ra và điều hướng

| Màn hình hoặc thành phần bắt đầu | Thao tác | Điều kiện | Đích và trạng thái | Khi quay lại hoặc hủy | BR/AC |
|---|---|---|---|---|---|
| <Màn hình và vị trí tương tác> | <Sự kiện cụ thể> | <Quyền hoặc trạng thái cần có> | <Màn hình, tab hoặc lớp nổi> | <Điểm trở về và dữ liệu được giữ> | <ID và link> |

Phân biệt chạm dòng, mở menu, chọn **Chỉnh sửa**, **Lưu**, **Hủy** và nút quay lại khi chúng dẫn tới kết quả khác nhau. Nếu có nhiều đích, ghi điều kiện của từng đích ngay tại bước điều hướng.

## 3. Danh mục màn hình

| ID màn hình | Màn hình hoặc lớp nổi | Mục đích | Điểm vào | Story | Trạng thái |
|---|---|---|---|---|---|
| `S01` | <Tên> | <Việc người dùng cần làm> | <Nguồn dẫn vào> | <US ID> | `SPECIFIED`, `PARTIAL` hoặc `BLOCKED` |

Gom các màn hình thuộc cùng một mục tiêu thành một UX Spec. Khi nhiều story dùng chung màn hình, dẫn tới cùng một đặc tả và ghi phần áp dụng cho từng story.

## 4. Luồng tương tác và các nhánh

### FLOW-001 — <Tên luồng>

- **Bắt đầu** — <Vai trò, màn hình và trạng thái cần có>.
- **Hoàn tất** — <Điểm đến và kết quả nhìn thấy>.
- **Hủy** — <Điểm đến và dữ liệu giữ hoặc bỏ, nếu có>.

| Bước | Màn hình hoặc trạng thái đầu | Thao tác hoặc sự kiện | Điều kiện rẽ nhánh | Đích hoặc trạng thái tiếp theo | Phản hồi giao diện | BR/AC |
|---|---|---|---|---|---|---|
| 1 | <Màn hình> | <Hành động> | <Điều kiện> | <Kết quả> | <Thông báo, trạng thái hoặc thay đổi dữ liệu hiển thị> | <ID> |

Tách luồng chính và nhánh có kết quả khác. Khi áp dụng, ghi rõ dữ liệu thiếu hoặc không hợp lệ, quyền bị từ chối, lỗi tải hoặc lưu, thử lại, xung đột, thao tác có hậu quả, hủy và thoát khi chưa lưu. Ghi `N/A` và lý do khi cần làm rõ một nhánh có vẻ liên quan nhưng ngoài phạm vi.

## 5. Cấu tạo từng màn hình, sheet hoặc modal

Lặp mục 5.x cho mỗi màn hình hoặc lớp nổi trong mục 3. Đặt tên từng vùng theo thứ tự hiển thị để Dev và QC đối chiếu.

### 5.1. <ID màn hình> — <Tên>

- **Mục đích** — <Việc người dùng thực hiện trên màn hình>.
- **Mở và đóng** — <Điểm vào, điều kiện và hành vi quay lại>.
- **Hành động chính** — <Tên nút hoặc thao tác chính và khi nào khả dụng>.

| Thứ tự | ID vùng | Vùng và phân cấp | Nội dung hiển thị | ID thành phần | Điều kiện xuất hiện | Tương tác |
|---|---|---|---|---|---|---|
| 1 | `REG-001` | <Tiêu đề, thân hoặc chân trang> | <Nhãn và dữ liệu> | `E-001` | <Khi hiển thị hoặc ẩn> | <Điểm chạm và kết quả> |

Ghi thứ tự đọc, nhóm nội dung, cắt dòng, vùng cuộn hoặc cố định khi có. Dẫn tới mục 6 nếu cách sắp xếp khác theo thiết bị và mục 9 nếu vùng thay đổi theo trạng thái.

## 6. Bố cục theo kích thước và nền tảng

| Thiết bị hoặc breakpoint | Vùng chịu ảnh hưởng | Thay đổi bố cục | Cuộn, cố định hoặc tràn | Nguồn |
|---|---|---|---|---|
| <Nền tảng hoặc token> | <Màn hình/vùng> | <Thứ tự vùng, số cột, kiểu lớp nổi hoặc vị trí nút> | <Hành vi quan sát được> | <DS ID và link> |

Dùng breakpoint hoặc giá trị được xác minh trong Design System. Đưa phần còn thiếu nguồn vào mục 12.3, kèm thiết bị hoặc hành vi bị ảnh hưởng.

## 7. Đối chiếu Design System

| ID thành phần | Mục đích | DS ID và link Markdown | Biến thể, kích thước hoặc trạng thái | Token hoặc pattern | Kết quả đối chiếu |
|---|---|---|---|---|---|
| `E-001` | <Hành động chính> | <ID và link thực tế> | <Biến thể đã xác minh> | <ID áp dụng> | `VERIFIED`, `DS_GAP` hoặc `NEEDS_REVIEW` |

Tra manifest Design System đã xác minh của dự án và đọc tài liệu Markdown tương ứng với DS ID. Nếu dự án có bảng tham chiếu riêng, cập nhật ánh xạ UX → DS theo schema và đường dẫn đã xác nhận. Xem [mẫu tham chiếu Design System](DESIGN-REFERENCES-TEMPLATE.yaml) để biết cấu trúc tham khảo. Với DS gap, ghi thành phần hoặc biến thể còn thiếu, ảnh hưởng đến màn hình nào và dẫn về câu hỏi còn mở khi cần quyết định.

## 8. Đặc tả thao tác

| ID và vị trí tương tác | Sự kiện | Điều kiện và quyền | Hành vi quan sát được | Khi thành công | Khi lỗi hoặc hủy | Chuyển trạng thái | BR/AC |
|---|---|---|---|---|---|---|---|
| `E-001` / <Vùng chạm> | <Chạm, nhập hoặc gửi> | <Điều kiện> | <Thay đổi UI hoặc dữ liệu> | <Phản hồi và đích> | <Dữ liệu giữ lại và cách thử lại> | <Trạng thái đầu → cuối> | <ID> |

Nêu cách lưu tự động hoặc lưu bằng nút, giá trị được giữ sau khi quay lại, tải lại dữ liệu, chống thao tác lặp và xử lý khi dữ liệu thay đổi nếu chúng ảnh hưởng trải nghiệm. Dẫn BR khi hành vi phụ thuộc quy tắc nghiệp vụ.

## 9. Trạng thái giao diện và cách chuyển trạng thái

### 9.1. Trạng thái màn hình

| ID màn hình | Trạng thái | Sự kiện hoặc điều kiện | Nội dung và phản hồi | Hành động khả dụng | Cách thoát hoặc phục hồi |
|---|---|---|---|---|---|
| `S01` | <default, loading, empty, error, success, disabled, permission, conflict hoặc partial> | <Sự kiện> | <Nội dung thực tế hiển thị> | <Nút hoặc thao tác có thể dùng> | <Điểm đến hoặc thử lại> |

### 9.2. Trạng thái của thành phần quan trọng

| ID thành phần | Trạng thái đầu | Sự kiện | Điều kiện | Trạng thái sau | Phản hồi và dữ liệu được giữ |
|---|---|---|---|---|---|
| `E-001` | `idle` | <Chọn Lưu> | <Dữ liệu hợp lệ> | `saving` | <Chỉ báo tiến độ, nút bị vô hiệu hóa và dữ liệu được giữ> |

Chọn trạng thái phù hợp với màn hình. Ghi rõ khi nào dữ liệu nhập, focus hoặc lựa chọn được giữ hay đặt lại, nhất là sau lỗi, hủy và gửi lại.

## 10. Kiểm tra dữ liệu và nội dung giao diện

### 10.1. Trường nhập và dữ liệu

| ID và nhãn | Bắt buộc hoặc điều kiện hiển thị | Mặc định và định dạng | Khi kiểm tra | Phản hồi và cách sửa | BR/AC |
|---|---|---|---|---|---|
| `F-001` / <Nhãn> | <Điều kiện> | <Giá trị hoặc định dạng đã xác minh> | <Khi nhập, rời trường hoặc gửi> | <Thông báo, vị trí hiển thị và cách tiếp tục> | <ID> |

Khi kiểm tra liên quan nhiều trường, ghi tổ hợp hợp lệ và kết quả khi một trường đã nhập sai, kể cả khi các trường còn lại hợp lệ. Nêu thời điểm kiểm tra lại khi người dùng sửa trường liên quan.

| Trường liên quan | Tổ hợp hợp lệ | Khi một trường đã nhập sai | Vị trí báo lỗi và cách sửa | Điều kiện cho phép gửi |
|---|---|---|---|---|
| <ID và nhãn các trường> | <Giá trị hoặc quan hệ giữa các trường> | <Phản hồi và dữ liệu đã nhập được giữ hay đặt lại> | <Trường, nhóm trường hoặc vùng thông báo và cách sửa> | <Các điều kiện cần đạt trước khi có thể gửi> |

### 10.2. Nội dung UI và xác nhận

| Ngữ cảnh | Tiêu đề hoặc nhãn | Mô tả hoặc hỗ trợ | Hành động chính | Hành động phụ | Trạng thái nguồn |
|---|---|---|---|---|---|
| <Thông báo hoặc hộp thoại> | <Nội dung hiển thị> | <Hậu quả và cách phục hồi nếu có> | <Nhãn nút> | <Nhãn nút> | `APPROVED`, `PROPOSED` hoặc `FIXTURE` |

Giữ nguyên nhãn, khóa bản dịch hoặc câu thông báo đã xác minh. Với xác nhận thao tác có hậu quả, mô tả kết quả thật để người dùng lựa chọn.

## 11. Khả năng tiếp cận

| Vùng hoặc thành phần | Bàn phím và focus | Nhãn hỗ trợ và cách thông báo | Dấu hiệu ngoài màu sắc | Nguồn hoặc phần còn thiếu |
|---|---|---|---|---|
| <Màn hình/thành phần> | <Thứ tự, giới hạn hoặc trả focus> | <Nhãn, vai trò, thông báo lỗi> | <Biểu tượng, văn bản hoặc dấu hiệu khác> | <DS ID hoặc GAP ID> |

Khi áp dụng, ghi cách trả focus sau khi đóng hộp thoại, truy cập thao tác bằng bàn phím, hành vi bộ gõ và cách trình đọc màn hình nhận biết lỗi hoặc thay đổi trạng thái.

## 12. Tham chiếu, truy vết và trạng thái review

### 12.1. Truy vết yêu cầu tới UX

| US | AC/BR | FLOW ID | ID màn hình | ID thành phần hoặc trạng thái | Mức bao phủ |
|---|---|---|---|---|---|
| <ID và link> | <ID và link> | <ID> | <ID> | <ID> | `COVERED`, `PARTIAL` hoặc `N/A` kèm lý do |

### 12.2. Nguồn và tham chiếu hình ảnh

| Nguồn và link | Phiên bản hoặc ngày | Mục sử dụng | Loại bằng chứng |
|---|---|---|---|
| <Tài liệu, code đã xác minh, hình ảnh hoặc prototype> | <SHA hoặc snapshot> | <Màn hình, trạng thái và viewport> | `APPROVED`, `REVIEWED`, `PROTOTYPE`, `FIXTURE` hoặc `BENCHMARK` |

Chọn ảnh thể hiện bố cục, trạng thái hoặc khác biệt theo viewport khó diễn đạt bằng chữ. Lưu tham chiếu tại vị trí mà dự án quy định. Ghi ID, trạng thái, viewport, phiên bản nguồn và checksum nếu dự án dùng checksum. Có thể dùng cùng bộ ảnh để review thiết kế và bàn giao Dev. `REVIEWED` ghi nhận ảnh đã được kiểm tra, còn trạng thái duyệt đặc tả lấy từ mục 12.4. Figma hoặc prototype là tham chiếu bổ sung khi đã có link.

### 12.3. Câu hỏi còn mở

| ID | Câu hỏi cụ thể | Flow, màn hình hoặc thành phần bị ảnh hưởng | Có chặn bước sau? | Nguồn hoặc người cần xác minh |
|---|---|---|---|---|
| `GAP-001` | <Điểm chưa có nguồn hoặc còn mâu thuẫn> | <ID hoặc link> | <Có/Không và lý do> | <Vai trò hoặc link> |

Khi đã có nguồn xác nhận, chuyển câu trả lời vào đúng mục điều hướng, tương tác, trạng thái hoặc nội dung UI. Cập nhật truy vết và tài liệu liên quan rồi xóa dòng đã giải quyết. Nếu còn câu hỏi chặn luồng, ghi phạm vi bị chặn tại mục 12.4.

### 12.4. Mức sẵn sàng và xác nhận

| Phạm vi UX | Cấu tạo, luồng và trạng thái | DS và truy vết | Câu hỏi chặn | Mức sẵn sàng |
|---|---|---|---|---|
| <Màn hình hoặc luồng> | <Phần đã mô tả, phần còn thiếu> | <Kết quả đối chiếu> | <GAP ID còn mở> | <Trạng thái> |

- `READY_FOR_REVIEW` áp dụng khi tài liệu đủ rõ để người phụ trách UX review theo quy trình dự án.
- `READY_FOR_DEV` áp dụng khi đã giải quyết các điểm chặn, truy vết và DS được xác minh, đồng thời có xác nhận cần thiết cho đúng revision theo quy trình dự án.
- Ghi `PARTIAL`, `NEEDS_DECISION` hoặc `BLOCKED` cho phần còn thiếu nếu dự án dùng các trạng thái này. Giữ tên trạng thái và metadata theo mẫu bắt buộc của repo đích.

**Xác nhận** — <Người review và vai trò> · <Trạng thái> · <Ngày> · <Link bằng chứng và commit SHA đã duyệt>.

### 12.5. Lịch sử thay đổi

| Ngày | Mục và hành vi thay đổi | Nguồn tham chiếu | US/UX/DS bị ảnh hưởng | Người review |
|---|---|---|---|---|
| <YYYY-MM-DD> | <Thay đổi ngắn gọn> | <Link nguồn> | <ID liên quan> | <Tên hoặc vai trò> |
