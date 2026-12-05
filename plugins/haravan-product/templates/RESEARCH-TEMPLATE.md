**schema\_version:** 1


**artifact\_type:** research\_template

**scope\_level:** FEATURE

**id:** RESEARCH-\<FEATURE\>

**title:** \<Feature\> — Feature Research Template

**file\_name:** "{Module}\_{Feature}\_Research.md"

**product:** \<Product\>

**module:** \<Module\>

**feature:** \<Feature\>

**parent\_research:** RESEARCH-\<MODULE\>

**status:** TEMPLATE

**coverage\_status:** TEMPLATE

**detail\_coverage\_status:** MISSING

**official\_doc\_coverage\_status:** UNKNOWN
**ui_help_crosscheck_status:** NOT_RUN


**business\_rule\_coverage\_status:** MISSING

**evd\_coverage\_status:** MISSING

**owner\_role:** RESEARCH

**last\_reviewed:** YYYY-MM-DD

**research\_window:** YYYY-MM-DD/YYYY-MM-DD

**platforms:** \[\]

**source\_refs:** \[\]

**related\_ids:** \[\]

**last\_synced\_to\_parent:** "YYYY-MM-DD"

**parent\_sync\_status:** PENDING

**handoffs:** \[\]

Template này dùng cho **Feature/Capability research**. Không dùng file này cho Product index hoặc Module common research.

Toàn bộ màn hình, field, filter, tab, action, validation, media và linked source phải được ghi bằng `DET-*` có evidence.

Research phải đi theo ba lớp nguồn: **tài liệu chính thức/Help Center → hệ thống thực tế → thị trường/dự án**. Không được chỉ mô tả UI rồi suy ra business rule.

Mọi bảng, finding hoặc kết luận phải tham chiếu `EVD-*`; EVD ghi rõ Help Center hay product interface on the requested platform, account/environment, route và thời điểm.

# **\<Feature\> — Research Experience Template**

> Áp dụng [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Viết kết luận, bằng chứng và giới hạn thành nội dung đọc độc lập. Đưa câu hỏi chưa rõ vào mục còn mở đúng cấp; khi đã xác minh, cập nhật nội dung chính và xóa câu hỏi đã giải quyết.

Sao chép thành `{Module}_{Feature}_Research.md`. File này là nguồn research canonical duy nhất: người dùng thấy gì, làm gì, validation/rule nào áp dụng, kết quả và evidence ra sao. Dùng ASCII `Title_Snake_Case`; không giữ tên `RESEARCH.md` chung.

Không tạo Google Sheet, PO tracker hoặc file quyết định song song. Giữ câu hỏi chưa giải quyết trong mục 18; có thể gửi bản tóm tắt qua chat để xin ý kiến.

## **0\\. Điều hướng nhanh**

* Actors và permission
* Help Center và tài liệu chính thức
* Danh sách
* Tạo/chỉnh sửa
* Media
* Chi tiết
* Wizard/import/export
* Business-rule candidates
* Bản đồ nghiên cứu business rule
* Câu hỏi cần trả lời
* Quyết định đã xác nhận
* Follow-up còn mở
* Decision changelog

Mỗi ID quan trọng (`ACT-*`, `DET-*`, `BRC-*`, `EV-*`, `EVD-*`) phải có anchor ổn định. Link chéo và sample phải dùng URL truy cập được; không dùng đường dẫn tương đối nếu viewer không resolve được.

Quy tắc provenance:

* Mỗi bảng có cột `EVD ID`; mỗi dòng dùng một hoặc nhiều `EVD-*`.
* Mỗi bullet hoặc đoạn kết luận không nằm trong bảng phải kết thúc bằng `[EVD-*]`.
* Không dùng một EVD cho hai lần truy cập khác surface, ngày hoặc account/environment.
* Phân tích tổng hợp dùng `EVD-*-ANALYSIS-*` và liệt kê EVD đầu vào; không giả làm quan sát trực tiếp.
* Thiếu bằng chứng platform không được thay bằng suy luận. Ghi `GAP/BLOCKED`; nếu PO chọn hành vi đích, tạo `EVD-*-PODEC-*` và ghi đầy đủ decision.

## **1\\. Kết luận điều hành**

* Module giải quyết nhu cầu gì?
* Người dùng đi qua những khu vực chính nào?
* Trải nghiệm nào đã đủ rõ?
* Các business rule quan trọng nào đã được tài liệu chính thức xác nhận, được quan sát trực tiếp hoặc còn xung đột?
* Những domain rule nào chưa có đủ official evidence để handoff?
* Rủi ro hoặc phần thiếu lớn nhất là gì?
* Kết luận: `READY_TO_PROTOTYPE`, `PARTIAL` hoặc `BLOCKED`.

## **2\\. Phạm vi và nguồn**

### **Trong phạm vi**

* `<Capability / màn hình / flow>`

### **Ngoài phạm vi**

* `<Lý do loại trừ>`

### **Nguồn**

| Source ID | Loại nguồn | Nguồn / publisher | URL hoặc document ID | Locale / plan / role | Published / updated | Ngày truy cập | Dùng cho | Trạng thái | Giới hạn | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `SRC-<CAP>-001` | `HELP_CENTER/ACADEMY/RELEASE_NOTE/LIVE/MARKET/PROJECT` | `<name>` | `<absolute URL>` | `<vi/en; plan; tenant role>` | `<date hoặc UNKNOWN>` | `<YYYY-MM-DD>` | `<scope>` | `VERIFIED/PARTIAL/UNKNOWN/BLOCKED` | `<limitations>` | `<EVD-*>` |

Phân loại bằng chứng:

* `OBSERVED`/`VERIFIED`: đã thấy hoặc thao tác trực tiếp trên hệ thống thực tế.
* `OFFICIAL`: tài liệu chính thức, Help Center, Academy hoặc release note; không đồng nghĩa runtime đã kiểm thử.
* `DERIVED_SAMPLE`: file mẫu được dựng lại, chưa phải file nguồn.
* `PROPOSED_REQUIREMENT`/`NEEDS_DECISION`: cần PO/Designer/Engineering chốt.
* `BLOCKED`/`UNKNOWN`: chưa có evidence; không được suy diễn.

Sau khi hoàn tất lượt nghiên cứu, ghi các câu hỏi chưa giải quyết ở mục 18. Có thể gửi bản tóm tắt qua chat và dẫn về mục này.

### **2.2 Help Center và tài liệu chính thức**

Trước khi chốt inventory UI, phải tìm tài liệu hướng dẫn chính thức của hệ thống nguồn:

1. Mở trang Help Center/knowledge base chính thức và lập bản đồ category có liên quan tới feature.
2. Tìm trong category, article con và công cụ search của Help Center bằng tên object, action và các từ đồng nghĩa/trạng thái. Không chỉ lấy trang chủ hoặc một bài tổng quan.
3. Với mỗi bài liên quan, ghi `HC-*`, tiêu đề, URL, danh mục, locale, ngày publish/update nếu có, ngày truy cập, plan/region/role áp dụng và giới hạn.
4. Trích riêng các nội dung nghiệp vụ: precondition, trigger, valid/invalid case, limit, exception, data effect, side effect xuyên module, khả năng phục hồi và support/troubleshooting.
5. Đối chiếu từng tuyên bố official với UI/runtime. Khi khác nhau, tạo `CONFLICT-*`; không tự chọn nguồn đúng.
6. Ghi rõ search nào trả về zero result. Một feature không có bài Help Center phải có bằng chứng tìm kiếm và trạng thái `NOT_FOUND`, không để trống.

| HC ID | Nhóm tài liệu | Tiêu đề + direct article link | Section / heading / anchor được trích | Locale | Published / updated | Ngày truy cập | Plan / role / region | Scope liên quan | Đã trích rule? | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `HC-<CAP>-001` | `<overview/how-to/permission/lifecycle/billing/notification/troubleshooting>` | `[<title>](<direct article URL>)` | `<heading, paragraph, page hoặc #anchor>` | `<vi/en>` | `<date hoặc UNKNOWN>` | `<YYYY-MM-DD>` | `<conditions>` | `<screen/action/rule domain>` | `YES/PARTIAL/NO` | `OFFICIAL_CONFIRMED/OFFICIAL_PARTIAL/CONFLICTING/NOT_FOUND/BLOCKED` | `<EVD-*>`

Quy tắc trích dẫn: mỗi HC-ID trong cross-check, conflict, domain map, BRC hoặc handoff phải dẫn tới bài đăng ký bằng ID ổn định; registry phải có link Markdown trực tiếp tới đúng article và heading/section/anchor được dùng. Nếu Help Center không hỗ trợ deep link, ghi URL article cùng tên heading hoặc số trang. Không dùng link trang chủ hoặc kết quả tìm kiếm.

### **2.3 Search log và coverage**

| Query ID | Nguồn / khu vực tìm | Từ khóa / category | Kết quả | Quyết định | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `QUERY-<CAP>-001` | `<Help Center/Academy/Support/Search>` | `<terms>` | `<articles found hoặc ZERO_RESULT>` | `<include/exclude/needs follow-up>` | `<EVD-*>` |

`official_doc_coverage_status` phải là một trong:

* `COMPLETE`: đã map category, tìm đủ article liên quan cho các domain áp dụng và xử lý conflict/gap.
* `PARTIAL`: đã có một số article nhưng còn domain hoặc article quan trọng chưa kiểm chứng.
* `NOT_FOUND`: đã tìm nhưng không có tài liệu chính thức phù hợp; phải lưu search log.
* `NOT_APPLICABLE`: nguồn không có Help Center hoặc feature nằm ngoài phạm vi tài liệu; phải nêu lý do.
* `BLOCKED`: không truy cập được nguồn chính thức.

### **2.4 Required live experience ↔ official Help Center comparison**

Complete this matrix for each material flow, state, rule, validation or side effect. Cite the live observation evidence and the official article evidence separately; do not merge their claims.

| Check ID | Flow / behavior | What the live screen shows | Official help claim + direct article reference | Comparison | Gap / product impact | Live EVD | Help EVD |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `CROSS-<CAP>-001` | `<screen/action/state>` | `<observed behavior + EV/DET>` | `<claim; [HC-<CAP>-001](<direct article URL>#<anchor>); heading/section>` | `MATCH/CONFLICT/UI_ONLY/HELP_ONLY/NOT_VERIFIED` | `<gap, decision or N/A>` | `<EVD-*>` | `<EVD-*>`

A product/feature research item is not READY unless the live product experience and related official help material were both checked and this comparison is complete. If either source is unavailable, or a material conflict remains unresolved, retain PARTIAL/BLOCKED status and identify the owner/next action.

### **2.5 Source conflict register**

| Conflict ID | Hành vi / rule | Official evidence | Runtime evidence | Khác biệt | Ảnh hưởng | Owner | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `CONFLICT-<CAP>-001` | `<behavior>` | `HC-*` / `EV-*` | `EV-*` | `<docs stale/UI differs/plan-dependent>` | `<BR/UX/FE/BE/QA>` | `<Research/PO/Engineering>` | `OPEN/DECIDED/OUTDATED/BLOCKED` | `<EVD-*>` |

### **2.6 EVD registry và quy tắc provenance**

`EVD` là evidence descriptor dùng để trả lời: **thông tin này đến từ đâu, bằng surface/account nào, qua route nào và vào thời điểm nào**.

| EVD ID | Evidence / decision IDs | Source class | Access method / surface | Account / environment | Route / page / article | Captured at (timezone) | Observation / decision | Scope | Limitation | Status |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<EVD-CAP-SOURCE-NNN>` | `<EV-*/HC-*/DEC-*>` | `<PLATFORM_OBSERVED/OFFICIAL_HELP/PRIOR_RESEARCH/PO_DECISION/ANALYSIS>` | `<PRODUCT_UI_WEB/PRODUCT_UI_MOBILE/PRODUCT_NATIVE_APP/OFFICIAL_HELP_ARTICLE/NOT_APPLICABLE>` | `<account type; tenant; role; plan>` | `<deep link/screen/article>` | `<YYYY-MM-DD HH:mm ICT>` | `<short assertion>` | `<feature/screen/rule>` | `<missing details/partial access>` | `<VERIFIED/PARTIAL/BLOCKED/CONFLICTING/OUTDATED>` |

`Access method / surface` dùng các giá trị chuẩn:

* `PRODUCT_UI_WEB`: authorized product user on web;
* `PRODUCT_UI_MOBILE`: authorized product user on the selected mobile interface;
* `PRODUCT_NATIVE_APP` / `PRODUCT_NATIVE_APP`: native application;
* `OFFICIAL_HELP_ARTICLE`: official help article with locale and URL;
* `PO_DECISION`: quyết định của PO cho sản phẩm đích;
* `PRIOR_RESEARCH`: evidence có trong research cũ nhưng chưa replay trong lượt hiện tại;
* `ANALYSIS`: kết luận tổng hợp, phải liệt kê EVD đầu vào;
* `N/A`: chỉ dùng cho rule/scope không gắn với platform, phải có lý do.

`PRIOR_RESEARCH` phải giữ `EV-*` cũ, ghi platform/date nếu có và nêu rõ account/session không còn khả dụng nếu chưa xác minh. Không nâng provenance từng thiếu lên `VERIFIED`.

#### **EVD cho quyết định PO**

Khi platform không có evidence hoặc hành vi đích là lựa chọn của PO, tạo một dòng `EVD-*-PODEC-*` với đủ:

| Trường | Nội dung bắt buộc | EVD ID |
| :---- | :---- | :---- |
| Decision ID | `DEC-<CAP>-NNN` | `<EVD-*-PODEC-*>` |
| Người quyết định / ngày | `<PO name; YYYY-MM-DD ICT>` | `<EVD-*-PODEC-*>` |
| Quyết định đã xác nhận | `<exact decision>` | `<EVD-*-PODEC-*>` |
| Phạm vi | `<feature/screen/action/AC>` | `<EVD-*-PODEC-*>` |
| Lý do platform không có evidence | `<not exposed/role/plan/platform/route blocked>` | `<EVD-*-PODEC-*>` |
| Phương án đã cân nhắc | `<options>` | `<EVD-*-PODEC-*>` |
| Lý do chọn | `<rationale>` | `<EVD-*-PODEC-*>` |
| Hệ quả | `<BR/UX/FE/BE/QA>` | `<EVD-*-PODEC-*>` |
| Liên kết | `<BRC-*/AC-*/GAP-*>` | `<EVD-*-PODEC-*>` |
| Trạng thái | `DECIDED`; không phải `OBSERVED` | `<EVD-*-PODEC-*>` |

Không tạo `DEC-*` hoặc `EVD-*-PODEC-*` khi chưa có câu trả lời thực tế từ PO. Trường hợp chưa quyết định dùng `GAP-*`, `NEEDS_DECISION` và `BLOCKED`.

## **3\\. Ai sử dụng?**

| Actor | Công việc chính | Điều kiện / quyền | Official evidence | Runtime evidence | Điểm chưa rõ | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<role>` | `<job>` | `<permission>` | `HC-*` | `EV-*` | `<gap>` | `<EVD-*>` |

### **3.1 Rules & Exceptions — Access**

| Rule ID | BRC ID | Action ID / AC | Rule / exception case | Expected behavior | Owner | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `RULE-<CAP>-AUTH-001` | `BRC-<CAP>-001` | `ACT-*` / `AC-*` hoặc `N/A — chưa có AC` | `<wrong tenant/role/permission revoked>` | `<expected authorization behavior>` | `<PO + Engineering>` | `NEEDS_DECISION/BLOCKED/UNKNOWN` | `<EVD-*>` |

## **4\\. Mental model**

```
Entry
→ capability chính
→ detail / action
→ cross-module result
```

Nêu màn hình hoặc action hub trung tâm và lý do.

### **4.1 Bản đồ nghiên cứu business rule**

Điền `N/A — lý do` cho domain không áp dụng; không để trống. Mỗi domain áp dụng phải có official evidence, runtime evidence hoặc gap được phân loại rõ.

| Domain ID | Domain nghiệp vụ | Áp dụng? | Câu hỏi bắt buộc phải trả lời | Official evidence | Runtime evidence | BRC liên quan | Trạng thái | Gap / owner | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `RB-<CAP>-001` | Actor, role, tenant/location, plan | `YES/N/A` | Ai được xem/tạo/sửa/xóa? quyền nào ẩn/disable/block? | `HC-*` | `DET/EV-*` | `BRC-*` | `VERIFIED/PARTIAL/UNKNOWN/BLOCKED` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-002` | Tạo, sửa, nhân bản, archive, delete, restore | `YES/N/A` | Điều kiện đầu vào, confirmation, cascade, retention và khả năng phục hồi? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-003` | Validation, format, limit và precedence | `YES/N/A` | Required/optional, boundary, uniqueness, lỗi nào hiển thị ở đâu, dữ liệu có được giữ? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-004` | Availability, booking, scheduling và capacity | `YES/N/A` | Date/time, timezone, buffer, resource, capacity, overlap, no-show/cancel? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-005` | Pricing, tax, fee, discount, payment và refund | `YES/N/A` | Nguồn giá, làm tròn, thuế/phí, eligibility, hoàn/hủy và snapshot khi bán? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-006` | Notification, communication và reminder | `YES/N/A` | Trigger, recipient, channel, timing, opt-out, retry và failure? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-007` | Entitlement, package, membership, gift card | `YES/N/A` | Nguồn benefit, eligibility, quantity, expiry, redemption, transfer và snapshot? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-008` | Inventory, stock movement, fulfillment và partial state | `YES/N/A` | Event nào đổi tồn, quantity, partial receive/return và rollback? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-009` | Import, export, media và external integration | `YES/N/A` | Format, size, limit, mapping, duplicate, partial failure, retry và source-of-truth? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-010` | Reporting, calculation và auditability | `YES/N/A` | Metric definition, date basis, inclusions/exclusions, timezone và audit trail? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |
| `RB-<CAP>-011` | Concurrency, stale data, idempotency và recovery | `YES/N/A` | Double-submit, simultaneous edit, stale reference, timeout và retry? | `HC-*` | `DET/EV-*` | `BRC-*` | `<status>` | `<gap>` | `<EVD-*>` |

Checklist tối thiểu cho từng rule domain áp dụng:

* official evidence có article/category cụ thể, không chỉ một URL trang chủ;
* runtime evidence có `DET-*`/`EV-*` nếu đã kiểm tra;
* mọi giới hạn, exception và data effect có nguồn hoặc `UNKNOWN/BLOCKED`;
* khác biệt official ↔ runtime nằm trong `CONFLICT-*`;
* rule đủ điều kiện mới được chuyển sang `BR_DRAFT_READY`.

## **4.2 End-to-end UX flow map**

Trước khi bàn giao sang viết UX Spec/US, lập bản đồ mỗi mục tiêu người dùng thành flow có điểm bắt đầu, bước theo thứ tự, nhánh điều kiện và điểm kết thúc. Các bước chi tiết phải trỏ về screen, ACT-ID, REL-ID, state và evidence bên dưới. Không gộp nhiều nhánh có kết quả khác nhau vào một câu tổng quát.

| Flow ID | Mục tiêu / actor / role | Entry screen + preconditions | Step sequence: screen → action → observable result | Decision branches + condition | Success end state | Error / cancel / back / retry | Screen / ACT / REL IDs | Live EVD + linked Help article / EVD | Coverage |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `FLOW-<CAP>-001` | `<job; actor; role>` | `<entry; permission/data state>` | `1. <screen/action/result>; 2. <...>` | `<condition → branch/result; N/A with reason>` | `<persisted or visible end state>` | `<error state, preserved input, recovery/back behavior>` | `<SCREEN-*/ACT-*/REL-*>` | `<EVD-*>; [HC-*](<direct URL>#<anchor>); EVD-*` | `VERIFIED/PARTIAL/BLOCKED` |

Một flow có thể gồm nhiều REL-ID; một REL-ID không thay thế bản đồ flow end-to-end. Ghi rõ thứ tự, nhánh, điều kiện, kết quả quan sát được, điểm quay lại và trường hợp lỗi. Nếu không thể đi hết flow trên môi trường thực tế, đánh dấu đoạn đã quan sát và phần chưa xác minh; không tự nối khoảng trống bằng suy luận.

## **5\\. Màn hình danh sách**

### **5.1 Các action trên màn hình**

Một dòng cho mỗi action nhìn thấy được. `Trigger` là sự kiện người dùng/hệ thống; `Precondition` là trạng thái phải đúng trước khi action có thể chạy.

| Action ID | Action | Kiểu | Trigger | Precondition | Kết quả | Action con | AC | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-LIST-...` | `<label>` | `<input/button/menu/row>` | `<user event>` | `<permission/data/screen state>` | `<observable result>` | `<REL-* hoặc —>` | `<AC-*>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **5.2 Relationship — `<nhóm action thứ nhất>`**

Dùng `Ngữ cảnh` để nói rõ luồng là tuần tự hay rẽ nhánh:

* `Bước: <tên>` khi các mục nối tiếp nhau.
* `Nhánh: <tên>` khi mỗi điều kiện chỉ đi vào một kết quả.

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-...` | `<Bước/Nhánh: tên>` | `<Tên action> (`ACT-\\\*`)` | `<user event>` | `<screen/permission/entity state>` | `<màn hình/menu/state>` | `<back/cancel behavior>` | `<EVD-*>` |

#### **Action con của `<nhóm action thứ nhất>`**

| Action ID | Action | Trigger | Precondition | Kiểu | Option / default | Kết quả | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-...` | `<label>` | `<user event>` | `<required state>` | `<single/multi/action>` | `<exact options/default>` | `<result>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **5.3 Relationship — `<nhóm action thứ hai>`**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-...` | `<Bước/Nhánh: tên>` | `<Tên action> (`ACT-\\\*`)` | `<user event>` | `<screen/permission/entity state>` | `<màn hình/menu/state>` | `<back/cancel behavior>` | `<EVD-*>` |

#### **Action con của `<nhóm action thứ hai>`**

| Action ID | Action | Trigger | Precondition | Kết quả | AC | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-...` | `<label>` | `<user event>` | `<required state>` | `<result>` | `<AC-*>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **5.4 Rules & Exceptions — Danh sách**

| Rule ID | BRC ID | Action ID / AC | Rule / exception case | Expected behavior | Owner | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `RULE-<CAP>-LIST-001` | `BRC-<CAP>-001` | `ACT-*` / `AC-*` hoặc `N/A — chưa có AC` | `<empty/no-match/filter/concurrency>` | `<expected behavior>` | `<owner>` | `NEEDS_DECISION/BLOCKED/VERIFIED` | `<EVD-*>` |

## **6\\. Màn hình tạo/chỉnh sửa**

### **6.1 Các action trên màn hình**

| Action ID | Action | Kiểu | Trigger | Precondition | Kết quả | Action con | AC | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-FORM-...` | `<label>` | `<button/upload/picker/toggle>` | `<user event>` | `<permission/data/form state>` | `<result>` | `<REL-* hoặc —>` | `<AC-*>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **6.2 Relationship — `Lưu`**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-SAVE` | `Nhánh: Validation error` | `Lưu` (`ACT-<CAP>-FORM-SAVE`) | Bấm `Lưu` | Form mở; dữ liệu thiếu/sai | Inline error \\+ tổng hợp lỗi | Ở lại form, giữ dữ liệu | `<EVD-*>` |
| `REL-<CAP>-SAVE` | `Nhánh: Success` | `Lưu` (`ACT-<CAP>-FORM-SAVE`) | Bấm `Lưu` | Form hợp lệ; còn quyền ghi | Toast thành công \\+ persist | Về list/detail | `<EVD-*>` |

### **6.3 Relationship — `Đóng`**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-UNSAVED` | `Nhánh: No changes` | `Đóng` (`ACT-<CAP>-FORM-CLOSE`) | Bấm `Đóng` | Form chưa sửa | Đóng ngay | Về màn trước | `<EVD-*>` |
| `REL-<CAP>-UNSAVED` | `Nhánh: Dirty` | `Đóng` (`ACT-<CAP>-FORM-CLOSE`) | Bấm `Đóng` | Form đã sửa | Mở confirmation unsaved | `Hủy` ở lại; `Thoát` bỏ thay đổi | `<EVD-*>` |

### **6.4 Relationship — `<media/file>`**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-MEDIA` | `Nhánh: mở media control` | `<Tên action> (`ACT-\\\*`)` | `<user event>` | `<permission/file/editor state>` | `<preview/manager>` | `<back/cancel behavior>` | `<EVD-*>` |

#### **Action con của `<media/file>`**

| Action ID | Action | Trigger | Precondition | Kết quả | Giới hạn quan sát | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-MEDIA-...` | `<label>` | `<user event>` | `<required state>` | `<result>` | `<MIME/size/count/ratio/behavior>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **6.5 Relationship — `<picker/linked resource>`**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-LINK` | `Nhánh: chọn nguồn liên kết` | `<Tên action> (`ACT-\\\*`)` | `<user event>` | `<source/eligibility rule>` | `<picker/manager>` | `<back behavior>` | `<EVD-*>` |

#### **Action con của manager**

| Action ID | Screen | Action | Trigger | Precondition | Kết quả | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-...` | `<manager>` | `<label>` | `<user event>` | `<required state>` | `<result>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **6.6 Rules & Exceptions — Form**

| Rule ID | BRC ID | Action ID / AC | Rule / exception case | Expected behavior | Owner | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `RULE-<CAP>-FORM-001` | `BRC-<CAP>-001` | `ACT-*` / `AC-*` hoặc `N/A — chưa có AC` | `<concurrent edit/duplicate/dependency>` | `<expected behavior>` | `<owner>` | `NEEDS_DECISION/BLOCKED/VERIFIED` | `<EVD-*>` |

### **6.7 Field validation matrix**

| Field | Control / default | Required / visibility | Format / limit quan sát | Validation / exception cần chốt | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<label>` | `<control/default>` | `<required/conditional>` | `<format/range>` | `<boundary/error copy/retained value>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

## **7\\. Màn hình media**

Chỉ giữ mục này nếu module có upload.

| Action ID | Action | Kiểu | Trigger | Precondition | Kết quả | Action con | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-MEDIA-...` | `<label>` | `<upload/gesture/crop/remove/save>` | `<user event>` | `<permission/file/editor state>` | `<result>` | `<REL-* hoặc —>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **7.1 Media validation contract**

| Thuộc tính | Giá trị / nguồn | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- |
| Accepted MIME | `<exact accept>` | `VERIFIED` | `<EVD-*>` |
| Hard maximum size | `<MB/bytes hoặc UNKNOWN>` | `OFFICIAL/VERIFIED/UNKNOWN` | `<EVD-*>` |
| Recommended size | `<MB hoặc N/A>` | `OFFICIAL/UNKNOWN` | `<EVD-*>` |
| Dimensions | `<px range hoặc UNKNOWN>` | `OFFICIAL/VERIFIED/UNKNOWN` | `<EVD-*>` |
| Aspect ratio | `<ratio hoặc UNKNOWN>` | `OFFICIAL/UNKNOWN` | `<EVD-*>` |
| Max count / multiple | `<count>` | `VERIFIED/UNKNOWN` | `<EVD-*>` |
| Crop / reorder / remove | `<behavior>` | `VERIFIED/PARTIAL` | `<EVD-*>` |
| Invalid/corrupt/oversize feedback | `<exact copy or UNKNOWN>` | `VERIFIED/PARTIAL/BLOCKED` | `<EVD-*>` |

**Rules & Exceptions**

| Rule ID | BRC ID | Action ID / AC | Rule / exception case | Expected behavior | Owner | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `RULE-<CAP>-MEDIA-001` | `BRC-<CAP>-001` | `ACT-*` / `AC-*` hoặc `N/A — chưa có AC` | `<invalid file/concurrent edit/orphan>` | `<expected behavior>` | `<owner>` | `NEEDS_DECISION/BLOCKED` | `<EVD-*>` |

## **8\\. Màn hình chi tiết**

### **8.1 Các action cấp màn hình**

| Action ID | Action | Kiểu | Trigger | Precondition | Kết quả | Action con | AC | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-DETAIL-...` | `<tab/button/overflow>` | `<tab/button/menu>` | `<user event>` | `<permission/entity screen state>` | `<result>` | `<REL-* hoặc —>` | `<AC-*>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **8.2 Relationship — `<action hub>`**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-DETAIL-ACTIONS` | `Nhánh: <child branch>` | `<Tên action> (`ACT-\\\*`)` | `<user event>` | `<permission/entity state>` | `<child screen/wizard>` | `<return behavior>` | `<EVD-*>` |

### **8.3 Action con — `<child flow 1>`**

| Action ID | Action | Trigger | Precondition | Input / điều kiện | Kết quả | AC | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-...` | `<subaction>` | `<user event>` | `<required state>` | `<input>` | `<result>` | `<AC-*>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **8.4 Action con — `<child flow 2>`**

| Action ID | Action | Trigger | Precondition | Input / điều kiện | Kết quả | AC | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-...` | `<subaction>` | `<user event>` | `<required state>` | `<input>` | `<result>` | `<AC-*>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **8.5 Relationship — `<multi-step workflow>`**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-WIZARD` | `Bước: <step name>` | `<action>` | `<user/system event>` | `<required prior step/state>` | `<result>` | `<back/cancel>` | `<EVD-*>` |

### **8.6 Relationship — `<transactional action>`**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | AC | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-FLOW` | `Nhánh: <condition>` | `<Tên action> (`ACT-\\\*`)` | `<user event>` | `<permission/business state>` | `<result>` | `<AC-*>` | `<EVD-*>` |

### **8.7 Relationship — Chỉnh sửa và xóa**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | Quay lại | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-EDIT` | `Nhánh: Edit` | `<Tên action> (`ACT-\\\*`)` | `<user event>` | `<permission/entity state>` | `<form prefilled>` | `<return behavior>` | `<EVD-*>` |
| `REL-<CAP>-DELETE` | `Nhánh: Delete` | `<Tên action> (`ACT-\\\*`)` | `<user event>` | `<delete guard>` | `<confirmation>` | `<return behavior>` | `<EVD-*>` |

### **8.8 Rules & Exceptions — Chi tiết và vận hành**

| Rule ID | BRC ID | Action ID / AC | Rule / exception case | Expected behavior | Owner | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `RULE-<CAP>-DETAIL-001` | `BRC-<CAP>-001` | `ACT-*` / `AC-*` hoặc `N/A — chưa có AC` | `<concurrent update/double submit/stale reference>` | `<expected behavior>` | `<owner>` | `NEEDS_DECISION/BLOCKED` | `<EVD-*>` |

## **9\\. Màn hình Brand, Category, Import và Export**

Đổi tiêu đề theo module thực tế; giữ cấu trúc action → relationship/wizard → sample files → rules.

| Action ID | Screen | Action | Trigger | Precondition | Kết quả | Action con | AC | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `ACT-<CAP>-...` | `<manager/import/export>` | `<label>` | `<user event>` | `<permission/data state>` | `<result>` | `<REL-* hoặc —>` | `<AC-*>` | `VERIFIED/PARTIAL/UNKNOWN` | `<EVD-*>` |

### **Relationship — Import**

| Relationship ID | Ngữ cảnh | Action | Trigger | Precondition | Kết quả | AC | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `REL-<CAP>-IMPORT` | `Bước: <step name>` | `<action>` | `<user/system event>` | `<required prior state>` | `<result>` | `<AC-*>` | `<EVD-*>` |

### **Sample files**

| Evidence ID | Artifact | Đường dẫn / URL | Source/status | Giới hạn | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `EV-<CAP>-IMPORT-SAMPLE-<DATE>` | Import sample | `<URL>` | `DERIVED_SAMPLE/VERIFIED_SOURCE` | `<nguồn field/cột và phần chưa xác minh>` | `<EVD-*>` |
| `EV-<CAP>-EXPORT-SAMPLE-<DATE>` | Export sample | `<URL>` | `DERIVED_SAMPLE/VERIFIED_SOURCE` | `<nguồn field/cột và phần chưa xác minh>` | `<EVD-*>` |

### **Rules & Exceptions — Import/Export**

| Rule ID | BRC ID | Action ID / AC | Rule / exception case | Expected behavior | Owner | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `RULE-<CAP>-IMPORT-001` | `BRC-<CAP>-001` | `ACT-*` / `AC-*` hoặc `N/A — chưa có AC` | `<invalid file/duplicate/partial failure/concurrent import>` | `<expected behavior>` | `<owner>` | `NEEDS_DECISION/BLOCKED` | `<EVD-*>` |

## **10\\. Phát hiện UX xuyên suốt**

### **Điểm mạnh**

* `<finding>`

### **Điểm dễ nhầm**

* `<ambiguity>`

### **10.1 Tóm tắt backend contract**

| Operation ID | Nghiệp vụ | Điều kiện / data effect | Rủi ro chính | EVD ID |
| :---- | :---- | :---- | :---- | :---- |
| `OP-<CAP>-...` | `<operation>` | `<entity/state effect>` | `<idempotency/concurrency/permission>` | `<EVD-*>` |

### **10.2 Business-rule candidate register**

Mỗi rule dùng được để viết Business Rule draft phải có một dòng tại đây. `Official evidence` và `Runtime evidence` được giữ riêng để không biến tài liệu hướng dẫn thành hành vi đã kiểm thử.

Một BRC tương ứng một rule nghiệp vụ có thể kiểm thử độc lập; ghi actor/scope, trigger, điều kiện, kết quả quan sát được, data effect, validation, exception/recovery và trạng thái evidence. Tách riêng các rule có điều kiện hoặc data effect khác nhau. Trong cột Official evidence, dùng HC-ID có link trực tiếp hoặc ghi N/A kèm search log khi đã tìm mà không có bài phù hợp.

| BRC ID | Rule domain | Rule IDs | Action / AC IDs | Scope / trigger | Preconditions và branches | Required behavior / data effect | Validation / exceptions | Official evidence | Runtime evidence | Conflict ID | Finding class | Owner / disposition | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `BRC-<CAP>-001` | `RB-<CAP>-...` | `RULE-<CAP>-...` | `ACT-*` / `AC-*` hoặc `N/A — chưa có AC` | `<actor + capability + trigger>` | `<state, permission, conditions>` | `<observable behavior, create/update/snapshot>` | `<valid/invalid cases, conflicts, recovery>` | `<[HC-<CAP>-001](<direct article URL>#<anchor>) or N/A + search log>` | `EV-*`, `DET-*` hoặc `NOT_TESTED` | `CONFLICT-*` hoặc `NONE` | `OBSERVED/OFFICIAL/INFERENCE/PROPOSED_REQUIREMENT` | `<owner>; BR_DRAFT_READY/NEEDS_DECISION/BLOCKED/NOT_A_RULE` | `<EVD-*>` |

Checklist:

* `BR_DRAFT_READY` chỉ dùng khi trigger, condition, behavior, validation, data effect, exception và evidence đã đủ.
* Rule có official doc và runtime evidence phải được đối chiếu; nếu chỉ có một lớp nguồn, disposition không được vượt quá mức evidence cho phép.
* Mỗi BRC phải trace tới ít nhất một `ACT-*` và `AC-*`; nếu chưa có AC, ghi rõ `N/A — chưa có AC` và tạo finding.
* Concurrency, double-submit, stale reference, permission revoked và cross-module rollback phải được ghi thành exception case khi áp dụng.
* Rule về permission, lifecycle, billing, notification, entitlement, import/export, reporting và data effect phải được kiểm tra theo `RB-*`, kể cả khi UI không hiển thị đủ.
* Observation từ đối thủ vẫn là evidence; chưa phải quyết định của sản phẩm mục tiêu.
* Rule candidate không được nâng trạng thái thành `APPROVED`.

### **10.3 Domain contract tối thiểu**

| Domain ID | Entity / value | Ý nghĩa | Invariant chính | EVD ID |
| :---- | :---- | :---- | :---- | :---- |
| `DOM-<CAP>-001` | `<entity>` | `<business meaning>` | `<uniqueness/state/calculation>` | `<EVD-*>` |

Invariant:

* `<REL-*>: <cross-entity rule>`

### **10.4 Story, AC, demo và test trace**

| Capability | Story | AC | Demo action | FE/BE contract | Test | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `CAP-<CAP>-...` | `<US-*>` | `<AC-*>` | `<DEMO-ACTION-*>` | `<OP-* / FE-*>` | `<TEST-*>` | `<EVD-*>` |

Test status:

| TEST ID | Nội dung | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- |
| `TEST-<CAP>-001` | `<scenario>` | `PASS/PASS_UI/PARTIAL/FAIL/BLOCKED/NOT_TESTED` | `<EVD-*>` |

## **11\\. Những phần còn thiếu**

| Khu vực | Còn thiếu | Nguồn cần bổ sung | Ảnh hưởng prototype/BE/BR | EVD ID |
| :---- | :---- | :---- | :---- | :---- |
| `<area>` | `<gap>` | `<Help Center category/article/query/live flow>` | `<impact>` | `<EVD-*>` |

## **12\\. Mức sẵn sàng**

| Hạng mục | Trạng thái | EVD ID |
| :---- | :---- | :---- |
| Research evidence | `PARTIAL/BLOCKED` | `<EVD-*>` |
| Official Help Center coverage | `COMPLETE/PARTIAL/NOT_FOUND/NOT_APPLICABLE/BLOCKED` | `<EVD-*>` |
| Business-rule coverage | `COMPLETE/PARTIAL/MISSING/BLOCKED` | `<EVD-*>` |
| Designer/FE prototype | `READY_TO_PROTOTYPE/PARTIAL/BLOCKED` | `<EVD-*>` |
| BE contract | `READY/PARTIAL/BLOCKED` | `<EVD-*>` |
| QA | `PASS/PARTIAL/NOT_TESTED/BLOCKED` | `<EVD-*>` |
| Overall | `READY_FOR_HANDOFF/NOT_READY/BLOCKED` | `<EVD-*>` |

## **13\\. Chuyển research sang project handoff**

### **Drive research storage and persistence**

Canonical storage destination: use the task-supplied root or approved storage location for this task. If it is missing, ask before writing or marking the handoff ready.

Before creating anything, inspect the existing product/module/feature folders and registries under this root. If the matching folder exists, update related canonical research documents and handoff in place; create a missing artifact only inside that folder. Create folder levels only when no matching folder exists. Update related index/registry entries when paths or status change. Do not duplicate folders or files. After writing, reopen/read back changed files and record links, IDs, CREATE/UPDATE operation and read-back result.

| Scope | Research folder | Research URL/ID | Handoff URL/ID | Operation | Read-back | Persist status |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<product/module/feature>` | `<folder link>` | `<canonical research link/id>` | `<handoff link/id>` | `CREATE/UPDATE` | `PASS/FAIL/BLOCKED` | `DRAFT/PARTIAL/READY/BLOCKED` |

US, UX and Design System workflows consume the persisted research documents by canonical storage link/ID, not a chat-only summary. A saved research artifact is evidence, not approval of product behavior.

| Nội dung tại đây | Dùng trong project docs | EVD ID |
| :---- | :---- | :---- |
| Action, relationship và action con | Story/AC, UX interaction, FE behavior | `<EVD-*>` |
| Field, filter, tab và list | UX spec, FE contract | `<EVD-*>` |
| Media/file contract | BR, UX, FE/BE implementation và QA | `<EVD-*>` |
| Domain và backend operations | BE contract, permission, lifecycle | `<EVD-*>` |
| BRC và evidence | Business Rules draft, traceability | `<EVD-*>` |
| Help Center rule extraction và conflict register | BR owner review, exception handling, platform adaptation | `<EVD-*>` |

### **13.1 Cách xử lý câu hỏi còn mở**

Dùng mục 18 làm danh sách câu hỏi đang mở duy nhất trong tài liệu. Chat hỗ trợ trao đổi; người đọc ở bước sau tra trạng thái tại mục 18.

Mỗi câu hỏi gồm:

| Thành phần | Nội dung | EVD ID |
| :---- | :---- | :---- |
| Decision ID | `DEC-<CAP>-NNN` hoặc `GAP-<CAP>-NNN` | `<EVD-*>` |
| Bối cảnh | Screen/action/rule/BRC/AC liên quan | `<EVD-*>` |
| Câu hỏi | Một câu hỏi ngắn, rõ, trả lời được | `<EVD-*>` |
| Hiện trạng | Official evidence, runtime evidence, conflict/gap và trạng thái | `<EVD-*>` |
| Phương án | Options và recommendation nếu đủ cơ sở | `<EVD-*>` |
| Tác động chờ | Phần business rule/prototype/FE/BE/QA/handoff bị chặn | `<EVD-*>` |

Khi có câu trả lời được xác minh, cập nhật trực tiếp mục luồng, quy tắc hoặc ngoại lệ trong `{Module}_{Feature}_Research.md`. Giữ các ID và liên kết bằng chứng cần truy vết, cập nhật trạng thái tương ứng, kiểm tra liên kết `Action → AC → Rule → BRC`, rồi xóa dòng đã giải quyết khỏi mục 18.

### **13.2 Điều kiện handoff**

Chỉ tạo hoặc cập nhật project handoff khi action, filter, tab, field, validation, media/file, linked source, concurrency/exception, `DET-*`, evidence và các câu hỏi còn mở đã được phản ánh trung thực trong file này. Nếu `official_doc_coverage_status`, `ui_help_crosscheck_status` hoặc `business_rule_coverage_status` là `PARTIAL/MISSING/BLOCKED`, handoff của scope bị ảnh hưởng phải giữ `PARTIAL/BLOCKED` và nêu rõ nguồn còn thiếu.

Feature handoff dùng cùng scope naming với research: `{Module}_{Feature}_Research.md` đi cùng `{Module}_{Feature}_Handoff.json`. Capability dùng `{Module}_{Feature}_{Capability}_Handoff.json`. `project_id` nằm trong JSON; nếu cùng scope cần map sang nhiều project thì dùng `{scope}_Handoff.<project-id>.json`.

## **14\\. Appendix — Detail và evidence registry**

### **14.1 Detail ID registry**

| Detail ID | Phạm vi | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- |
| `DET-<CAP>-...` | `<UI/action/detail block>` | `VERIFIED/PARTIAL/UNKNOWN/BLOCKED` | `<EVD-*>` |

### **14.2 Evidence registry**

| Evidence ID / pattern | Nội dung | Confidence | EVD ID |
| :---- | :---- | :---- | :---- |
| `EV-<CAP>-...` | `<observation/source>` | `OBSERVED/OFFICIAL/DERIVED_SAMPLE/PARTIAL/BLOCKED` | `<EVD-*>` |

### **14.3 Official documentation registry**

| HC ID | Article title + direct URL | Section / anchor | Rule domains đã bao phủ | Article status | Conflict / gap | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `HC-<CAP>-001` | `[<title>](<direct article URL>)` | `<heading/paragraph/page/#anchor>` | `RB-<CAP>-*` | `ACTIVE/OUTDATED/NOT_FOUND/BLOCKED` | `CONFLICT-* / GAP-* / NONE` | `<EVD-*>`

## **15\\. Changelog**

| Ngày | Thay đổi | EVD ID |
| :---- | :---- | :---- |
| `<YYYY-MM-DD>` | `<change>` | `<EVD-*>` |

\&nbsp;

## **16\\. Parent roll-up synchronization**

Sau mỗi lần cập nhật research này:

1. Cập nhật `last_reviewed`, `status`, `coverage_status`, `detail_coverage_status`, `official_doc_coverage_status`, `ui_help_crosscheck_status` và `business_rule_coverage_status`.
2. Cập nhật dòng feature trong module `{Module}_Research.md`.
3. Nếu status, coverage, source, decision hoặc handoff của module thay đổi, cập nhật Product Research Index.
4. Cập nhật `RESEARCH-REGISTRY.tsv` khi đường dẫn, parent/child hoặc handoff thay đổi.
5. Đặt `last_synced_to_parent` và `parent_sync_status: SYNCED`; nếu chưa đồng bộ, giữ `PENDING` hoặc `BLOCKED` và ghi lý do.

| Ngày đồng bộ | Parent research | Trường đã cập nhật | Người cập nhật | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `<YYYY-MM-DD>` | `RESEARCH-<MODULE>` | `<status/coverage/decision>` | `<owner>` | `SYNCED|PENDING|BLOCKED` | `<EVD-*>` |

## **17\\. Quyết định đã xác nhận**

Viết nội dung đã xác nhận ở mục chính nơi nó áp dụng. Mục này lưu ID, liên kết tới mục chính và nguồn xác nhận để truy vết. Xác nhận một nội dung không tự động nâng toàn bộ tài liệu lên `APPROVED`.

| Decision ID | Mục chính đã cập nhật | Trạng thái | Câu hỏi liên quan nếu còn | EVD ID |
| :---- | :---- | :---- | :---- | :---- |
| `DEC-<CAP>-NNN` hoặc `BRC-<CAP>-NNN` | `<exact decision>` | `DECIDED` | `<remaining constraint hoặc Không>` | `<EVD-*-PODEC-*>` |

### **Bilingual technical definitions**

| Thuật ngữ | Định nghĩa | EVD ID |
| :---- | :---- | :---- |
| `<term>` | `<plain-language definition>` | `<EVD-*>` |

## **18\\. Follow-up còn mở sau lượt chốt**

| ID | Câu hỏi | Owner | Blocking | Evidence / EVD ID |
| :---- | :---- | :---- | :---- | :---- |
| `GAP-<CAP>-NNN` | `<question>` | `PO/PRODUCT_DESIGNER/ENGINEERING` | `YES/NO` | `<EVD-*>` |

## **19\\. Decision changelog**

| Ngày | Nguồn | Thay đổi | EVD ID |
| :---- | :---- | :---- | :---- |
| `<YYYY-MM-DD>` | `<chat/decision register/business rules>` | `<decision changed>` | `<EVD-*>` |

\&nbsp;

&nbsp;
