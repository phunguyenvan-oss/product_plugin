**`schema_version:`** `1`


**`id:`** `"RESEARCH-<MODULE>"`

**`artifact_type:`** `"research"`

**`scope_level:`** `"MODULE"`

**`title:`** `"<Module> — Module Research"`

**`file_name:`** `"{Module}_Research.md"`

**`product:`** `"<Product>"`

**`module:`** `"<Module>"`

**`parent_research:`** `"RESEARCH-<PRODUCT>"`

**`child_research:`** `[]`

**`target_product_context:`** `"<project/platform>"`

**`status:`** `"DRAFT"`

**`coverage_status:`** `"UNKNOWN"`

**`detail_coverage_status:`** `"UNKNOWN"`

**`official_doc_coverage_status:`** `"UNKNOWN"`
**`ui_help_crosscheck_status:`** `"NOT_RUN"`


**`business_rule_coverage_status:`** `"UNKNOWN"`

**`evd_coverage_status:`** `"UNKNOWN"`

**`owner_role:`** `"RESEARCH"`

**`last_reviewed:`** `"<YYYY-MM-DD>"`

**`research_window:`** `"<YYYY-MM-DD/YYYY-MM-DD>"`

**`platforms:`** `[]`

**`source_refs:`** `[]`

**`evidence_root:`** `"Evidence/"`

**`handoffs:`** `[]`

**`structural_preflight_status:`** `"NOT_RUN"`

# **`<Module> — Module Research`**

> Áp dụng [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Viết kết luận, bằng chứng và giới hạn thành nội dung đọc độc lập. Đưa câu hỏi chưa rõ vào mục còn mở đúng cấp; khi đã xác minh, cập nhật nội dung chính và xóa câu hỏi đã giải quyết.

`Đây là canonical research cấp module, được lưu thành {Module}_Research.md. File này giữ IA, domain model, lifecycle, dependency và quyết định dùng chung.`

`Chi tiết màn hình, field, filter, action, validation và evidence theo feature nằm trong research của từng feature.`

`Trước khi chốt IA hay lifecycle, phải map Help Center/tài liệu chính thức và tách rõ official evidence với hành vi đã quan sát.`

`Mọi dòng và finding cấp module phải có EVD-*; EVD ghi surface, account/environment, route và thời điểm.`

`Trước khi điền template: đọc inventory thư mục đích, canonical Product/Module research và registry; phân loại từng feature theo RESEARCH-MODEL.md. Không bắt buộc mở module mẫu. Chỉ dùng module mẫu khi nguyên tắc chuẩn mâu thuẫn/thiếu rule, validator báo lệch hoặc user chỉ định; mọi khác biệt phải được ghi thành conflict.`

## **`0\. Điều hướng nhanh`**

* `Mục đích và biên giới`
* `Official documentation, IA và navigation`
* `Domain model và glossary`
* `Actors và permission dùng chung`
* `Lifecycle và state dùng chung`
* `Quan hệ xuyên feature`
* `Shared UX patterns`
* `Cross-feature rules và decisions`
* `Feature research map`
* `Evidence, handoff và changelog`

## **`1\. Mục đích và biên giới`**

### **`Module giải quyết việc gì`**

* `\<mục tiêu nghiệp vụ\>`

### **`Trong phạm vi`**

* `\<feature/capability cấp module\>`

### **`Ngoài phạm vi`**

* `\<item \+ lý do\>`

### **`Kết luận điều hành`**

* `\<trạng thái tổng của module\>`
* `\<domain business rule dùng chung đã được official docs xác nhận hoặc còn thiếu\>`
* `\<rủi ro hoặc dependency lớn nhất\>`

## **`2\. Official documentation, IA và navigation`**

### **`2.1 Official documentation coverage`**

| HC ID | Category / article title + direct Help link | Section / heading / anchor | Phạm vi module | Rule domain | Locale / plan / role | Published / updated | Ngày truy cập | Trạng thái | Giới hạn | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| HC-<MODULE>-001 | [<title>](<direct article URL>) | <heading / section / #anchor> | <shared IA/lifecycle/permission> | RB-<MODULE>-* | <conditions> | <date hoặc UNKNOWN> | <YYYY-MM-DD> | OFFICIAL_CONFIRMED/OFFICIAL_PARTIAL/CONFLICTING/NOT_FOUND/BLOCKED | <gap> | <EVD-*>

`Phải lưu search log cho các category/keyword đã dùng. Không đánh module COMPLETE chỉ vì feature research đã có UI inventory nếu chưa map tài liệu chính thức liên quan hoặc chưa ghi lý do NOT_APPLICABLE.`

`Mỗi dòng IA, domain, lifecycle, permission hoặc BRC phải tham chiếu EVD-*. Module chỉ giữ EVD ảnh hưởng từ hai feature trở lên; EVD chi tiết thuộc feature sở hữu. EVD từ quyết định PO phải ghi DEC-*, ngày, owner, quyết định đầy đủ, lý do thiếu platform evidence và hệ quả.`

Mỗi HC-ID được viện dẫn ở module phải truy được tới đúng bài Help bằng direct Markdown link và heading/section cụ thể trong registry; không dùng trang Help Center chủ hoặc kết quả search thay cho link bài.

| Query ID | Nguồn / khu vực tìm | Từ khóa | Kết quả | Quyết định | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- |
| QUERY-\\\<MODULE\\\>-001 | \\\<Help Center category/search\\\> | \\\<terms\\\> | \\\<articles hoặc ZERO\\\_RESULT\\\> | \\\<include/exclude/follow-up\\\> | `<EVD-*>` |

`&nbsp;`

| Conflict ID | Hành vi | Official evidence | Runtime evidence | Ảnh hưởng xuyên feature | Owner | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| CONFLICT-\\\<MODULE\\\>-001 | \\\<behavior\\\> | HC-\\\* | EV-\\\* | \\\<features\\\> | \\\<owner\\\> | OPEN/DECIDED/OUTDATED/BLOCKED | `<EVD-*>` |

### **`2.2 Đối chiếu trải nghiệm thực tế và Help Center`**

Tóm tắt các đối chiếu xuyên feature ở cấp module; chi tiết từng màn hình/flow nằm trong feature research. Cả hai nguồn đều bắt buộc cho product/feature research.

| Feature / flow | Quan sát UI thực tế | Nội dung Help Center | Kết quả | Conflict / gap / owner | Live EVD | Help HC/EVD |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<feature/flow>` | `<observed claim>` | `<official article claim>` | `MATCH/CONFLICT/UI_ONLY/HELP_ONLY/NOT_VERIFIED` | `<gap/owner/next action>` | `<EVD-*>` | `<HC-*> / <EVD-*>` |

Không đánh module READY/COMPLETE nếu feature áp dụng còn thiếu một trong hai nguồn hoặc chưa đối chiếu. Không có bài phù hợp phải kèm search log và trạng thái NOT_FOUND; không truy cập được UI/Help Center thì PARTIAL/BLOCKED.

### **`2.3 IA và navigation`**

| Khu vực / menu | Route / entry | Mục đích | Feature research | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `<label>` | `<route or entry>` | `<job>` | `<Module>_<Feature>_Research.md` | `NOT_STARTED|PARTIAL|VERIFIED|BLOCKED` | `<EVD-*>` |

`Chỉ mô tả entry, thứ tự và quan hệ điều hướng. Không lặp danh sách field/action chi tiết của từng feature.`

## **`3\. Domain model và glossary`**

| Domain ID | Khái niệm | Định nghĩa | Invariant / phân biệt chính | Feature sở hữu | Evidence | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| DOM-\\\<MODULE\\\>-001 | \\\<term\\\> | \\\<meaning\\\> | \\\<uniqueness/lifecycle/relationship\\\> | \\\<feature\\\> | \\\<EV-\\\*\\\> | `<EVD-*>` |

`Các cặp khái niệm dễ nhầm phải được phân biệt rõ, ví dụ: service vs service bundle; prepaid package vs service bundle; product vs stock item; category vs brand; stocktake vs stock order; membership vs gift card.`

## **`4\. Actors và permission dùng chung`**

| Actor | Công việc trong module | Permission / điều kiện | Phạm vi áp dụng | Official evidence | Runtime evidence | Điểm chưa rõ | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| \\\<role\\\> | \\\<jobs\\\> | \\\<permission\\\> | \\\<features\\\> | HC-\\\* | EV-\\\* | \\\<gap\\\> | `<EVD-*>` |

`Quyền riêng của từng action phải nằm trong feature research. Chỉ giữ ở đây các role/permission nền tảng dùng cho toàn module.`

## **`5\. Lifecycle và state dùng chung`**

| State / transition | Ý nghĩa | Áp dụng cho | Điều kiện vào/ra | Side effect | Official evidence | Runtime evidence | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<state>` | `<meaning>` | `<entities>` | `<transition>` | `<effect>` | `HC-*` | `EV-*` | `VERIFIED|PARTIAL|UNKNOWN` | `<EVD-*>` |

`Ghi rõ khác biệt giữa active/inactive, archived/deleted, draft/completed, ordered/partial/received/cancelled và các trạng thái tương đương.`

## **`6\. Quan hệ xuyên feature`**

| From | To | Trigger | Ảnh hưởng | Snapshot / retention | Evidence | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<feature/entity>` | `<feature/entity>` | `<event>` | `<effect>` | `<rule or UNKNOWN>` | `<EV/DET/BRC>` | `VERIFIED|PARTIAL|UNKNOWN|BLOCKED` | `<EVD-*>` |

`Chỉ giữ quan hệ thực sự cần hiểu ở cấp module. Flow chi tiết thuộc feature research.`

## **`7\. Shared UX patterns`**

| Pattern ID | Pattern | Khi dùng | Hành vi chung | Ngoại lệ theo feature | Evidence | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| UXP-\\\<MODULE\\\>-001 | \\\<pattern\\\> | \\\<surfaces\\\> | \\\<behavior\\\> | \\\<differences\\\> | \\\<EV-\\\*\\\> | `<EVD-*>` |

`Ví dụ: list/detail/form shell, action overflow, archive/delete confirmation, filter apply/cancel, empty/loading/error states. Không dùng mục này để chép toàn bộ label/field của child.`

## **`8\. Cross-feature rules và decisions`**

### **`Cross-feature business-rule candidates`**

| BRC ID | Rule domain | Rule | Features bị ảnh hưởng | Trigger / data effect | Exceptions | Official evidence | Runtime evidence | Conflict | Owner / disposition | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| BRC-\\\<MODULE\\\>-001 | RB-\\\<MODULE\\\>-\\\* | \\\<rule\\\> | \\\<features\\\> | \\\<actor, trigger, preconditions, behavior/data effect\\\> | \\\<validation, exception, recovery\\\> | `[HC-\\\<MODULE\\\>-001](<direct article URL>#<anchor>)` | EV/DET | CONFLICT-\\\* / NONE | \\\<owner; status\\\> | `<EVD-*>` |

`Chỉ đưa vào đây rule ảnh hưởng từ hai feature trở lên. Rule riêng của một feature nằm trong feature research.`

### **`Phát hiện và câu hỏi còn mở cấp module`**

Trình bày phát hiện và hành vi dùng chung ở mục 3–8 tương ứng. Bảng theo dõi chỉ giữ câu hỏi chưa rõ hoặc liên kết truy vết; khi đã xác minh, cập nhật mục chính và bỏ câu hỏi khỏi danh sách đang mở.

| ID | Vấn đề | Feature / scope | Evidence | Owner | Trạng thái | Tác động | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `F/DEC-<MODULE>-001` | `<question/finding>` | `<scope>` | `<EV/DET>` | `PO|PRODUCT_DESIGNER|ENGINEERING` | `OPEN|DECIDED|BLOCKED` | `<impact>` | `<EVD-*>` |

## **`9\. Feature research map`**

| Feature ID | Feature | Research | Status | Coverage | Detail coverage | Official docs | UI/Help cross-check | Business rules | EVD coverage | Last reviewed | Open blockers | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| RESEARCH-<FEATURE> | <feature> | <Module>_<Feature>_Research.md | NOT_STARTED/DRAFT/PARTIAL/BLOCKED/VERIFIED | UNKNOWN/PARTIAL/COMPLETE/BLOCKED | MISSING/PARTIAL/COMPLETE | COMPLETE/PARTIAL/NOT_FOUND/NOT_APPLICABLE/BLOCKED | MATCH/CONFLICT/PARTIAL/NOT_VERIFIED/BLOCKED | COMPLETE/PARTIAL/MISSING/BLOCKED | COMPLETE/PARTIAL/MISSING/BLOCKED | <YYYY-MM-DD> | <IDs> | <EVD-*> |

Module không được đánh COMPLETE nếu UI/Help cross-check của feature áp dụng khác MATCH, hoặc feature còn NOT_STARTED/PARTIAL/BLOCKED, detail coverage chưa COMPLETE hay official-doc/business-rule coverage chưa hoàn tất; ngoại lệ phải có scope và lý do được ghi rõ.

`RESEARCH_STARTED chỉ áp dụng khi đã có ít nhất một workflow/article được map, một EVD-* hợp lệ, một DET-*/BRC-*/flow-ledger row và next action. Khi đạt điều kiện này phải tạo feature folder + canonical feature research trong cùng checkpoint. Inventory label/backlog/screenshot chưa có EVD vẫn là NOT_STARTED.`

### **`9.1 Structural preflight và post-write verification`**

| Check | Kết quả | Evidence / path | Blocker / next action |
| :---- | :---- | :---- | :---- |
| Destination inventory đã đọc | `PASS/FAIL/BLOCKED` | `<folder/file refs>` | `<action>` |
| Scope, canonical filename và parent/child IDs đã resolve | `PASS/FAIL/BLOCKED` | `<IDs/paths>` | `<action>` |
| Started feature có folder + feature research | `PASS/FAIL/BLOCKED` | `<paths>` | `<action>` |
| NOT_STARTED/excluded không có folder rỗng | `PASS/FAIL/BLOCKED` | `<rows/paths>` | `<action>` |
| Handoff requirement matrix đã áp dụng | `PASS/FAIL/BLOCKED` | `<handoff/adapter refs>` | `<action>` |
| UI/Help comparison matrix có direct article links | `PASS/FAIL/BLOCKED` | `<CROSS-* / HC-* links / EVD-*>` | `<action>` |
| Product/module/registry roll-up đã sync | `PASS/FAIL/BLOCKED` | `<refs>` | `<action>` |
| Canonical files đã reread sau write | `PASS/FAIL/BLOCKED` | `<revision/hash/date>` | `<action>` |

`structural_preflight_status` chỉ được đặt `PASS` khi mọi check áp dụng đều PASS.`

## **`10\. Evidence, handoff và changelog`**

### **`Evidence`**

| Evidence group | Source type | Scope | Canonical location | Ghi chú | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- |
| \\\<group\\\> | HELP\\\_CENTER/ACADEMY/RELEASE\\\_NOTE/LIVE/MARKET/PROJECT | \\\<module/feature\\\> | \\\<path\\\> | \\\<limit\\\> | `<EVD-*>` |

`Evidence metadata phải nằm trong research sở hữu. Không tạo file metadata riêng cho từng screenshot. Help Center evidence phải giữ URL article, category, locale, ngày publish/update nếu có, ngày truy cập và search log; không chỉ ghi tên hệ thống.`

### **`Project handoff`**

| Project | Handoff | Scope được map | Research IDs | Status | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- |
| `<project-id>` | `<Module>_Handoff.json` | `<module scope>` | `<research/DET/BRC IDs>` | `PARTIAL|READY|BLOCKED` | `<EVD-*>` |

`Module handoff chỉ được chứa mapping của nội dung cấp module. Mapping feature chi tiết nằm trong handoff của feature để tránh trùng nguồn.

Destination: dùng storage location do PO cung cấp trong yêu cầu hiện tại. Tìm folder hiện có theo product/module và cập nhật research liên quan; nếu chưa có thì tạo đúng các cấp folder còn thiếu. Sau khi ghi, đọc lại và lưu URL/ID cùng read-back status. Nếu thiếu destination hoặc quyền truy cập, hỏi PO và chưa đánh dấu handoff sẵn sàng.`

### **`Changelog và đồng bộ`**

| Ngày | Thay đổi | Research / evidence IDs | Product roll-up đã cập nhật | Handoff impact | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<date>` | `<change>` | `<IDs>` | `YES/NO + trường đã đổi` | `<impact>` | `SYNCED|PARTIAL|BLOCKED` | `<EVD-*>` |

`Khi file này thay đổi status, coverage_status, detail_coverage_status, official_doc_coverage_status, ui_help_crosscheck_status, business_rule_coverage_status, evd_coverage_status, source hoặc decision cấp module, cập nhật ngay dòng module tương ứng trong Product Research Index và RESEARCH-MODULES.tsv.`

&nbsp;

&nbsp;
