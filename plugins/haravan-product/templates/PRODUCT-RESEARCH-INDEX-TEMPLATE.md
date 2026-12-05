**schema\_version:** 1


**id:** "RESEARCH-\<PRODUCT\>"

**artifact\_type:** "research\_index"

**scope\_level:** "PRODUCT"

**title:** "\<Product\> — Research Index"

**file\_name:** "{Product}\_Research.md"

**product:** "\<Product\>"

**status:** "DRAFT"

**coverage\_status:** "UNKNOWN"

**detail\_coverage\_status:** "UNKNOWN"

**official\_doc\_coverage\_status:** "UNKNOWN"
**ui_help_crosscheck_status:** NOT_RUN

**business\_rule\_coverage\_status:** "UNKNOWN"

**evd\_coverage\_status:** "UNKNOWN"

**owner\_role:** "RESEARCH"

**last\_reviewed:** "\<YYYY-MM-DD\>"

**research\_window:** "\<YYYY-MM-DD/YYYY-MM-DD\>"

**module\_registry:** "RESEARCH-MODULES.tsv"

**module\_ids:** \[\]

**source\_refs:** \[\]

# **\<Product\> — Research Index**

> Áp dụng [Chuẩn viết tài liệu](DOCUMENT-WRITING-STANDARD.md). Viết kết luận, bằng chứng và giới hạn thành nội dung đọc độc lập. Đưa câu hỏi chưa rõ vào mục còn mở đúng cấp; khi đã xác minh, cập nhật nội dung chính và xóa câu hỏi đã giải quyết.

Đây là bản đồ research cấp Product, không phải nơi chứa chi tiết module.

Canonical source của từng module là `{Module}_Research.md` trong folder module tương ứng.

Khi một module thay đổi status, coverage, source, Help Center coverage, UI/Help cross-check, business-rule coverage, EVD coverage, gap hoặc decision, cập nhật dòng roll-up và last_reviewed.

## **0\\. Điều hướng nhanh**

* Kết luận điều hành  
* Bản đồ product  
* Module roll-up  
* Quan hệ xuyên module  
* Quyết định và gap cấp product  
* Coverage tổng hợp  
* Nguồn và evidence  
* Quy tắc đồng bộ

## **1\\. Kết luận điều hành**

* Product giải quyết nhóm công việc nào?  
* Module nào đã đủ rõ để đọc tiếp?  
* Module nào đang `PARTIAL`, `BLOCKED` hoặc `NOT_STARTED`?  
* Tài liệu Help Center chính thức đã bao phủ các module trọng yếu đến đâu?  
* Domain business rule nào còn thiếu, xung đột hoặc chưa được xác nhận?  
* Rủi ro hoặc quyết định lớn nhất đang ảnh hưởng nhiều module là gì?  
* Kết luận tạm thời: `READY_FOR_PRODUCT_REVIEW`, `PARTIAL` hoặc `BLOCKED`.

## **2\\. Bản đồ product**

```
<Product>/
├── {Product}_Research.md
├── RESEARCH-MODULES.tsv
├── <Module-A>/
│   ├── <Module-A>_Research.md
│   └── <Feature>/
│       ├── <Module-A>_<Feature>_Research.md
│       └── Evidence/
└── <Module-B>/
    ├── <Module-B>_Research.md
    └── <Feature>/
        ├── <Module-B>_<Feature>_Research.md
        └── Evidence/
```

Quy ước:

* Product index chỉ tổng hợp và điều hướng.  
* Module research sở hữu IA, glossary, lifecycle và quan hệ giữa các feature.  
* Feature research sở hữu screen, action, field, filter, validation, media, BRC và evidence chi tiết.  
* Tên file dùng ASCII `Title_Snake_Case` và phản ánh scope; không dùng `RESEARCH.md` chung cho research mới hoặc vừa sửa.  
* Official Help Center evidence được map ở feature/module sở hữu, có article registry, search log và conflict register; Product index chỉ roll-up coverage và rủi ro xuyên module.  
* Folder được tạo khi có research thật; trạng thái chưa bắt đầu nằm trong roll-up/registry với `NOT_STARTED`.

## **3\\. Module roll-up**

| Module ID | Module | Folder | Module research | Status | Coverage | Detail coverage | Official docs | UI/Help cross-check | Business rules | EVD coverage | Last reviewed | Handoff(s) | Thay đổi gần nhất | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| RESEARCH-<MODULE> | <Tên module> | <Research folder URL/path> | <Module>_Research.md | NOT_STARTED/DRAFT/PARTIAL/BLOCKED/VERIFIED | UNKNOWN/PARTIAL/COMPLETE/BLOCKED | MISSING/PARTIAL/COMPLETE | COMPLETE/PARTIAL/NOT_FOUND/NOT_APPLICABLE/BLOCKED | MATCH/CONFLICT/PARTIAL/NOT_VERIFIED/BLOCKED | COMPLETE/PARTIAL/MISSING/BLOCKED | COMPLETE/PARTIAL/MISSING/BLOCKED | <YYYY-MM-DD> | <HANDOFF IDs or research storage links> | <ID + short description> | <EVD-*> |

Module handoff tương ứng dùng `{Module}_Handoff.json` và nằm cùng folder với module research. Mỗi feature dùng `{Module}_{Feature}_Handoff.json` trong feature folder; product index chỉ roll up trạng thái, không lặp mapping chi tiết.

Quy tắc roll-up:

1. Mỗi module có đúng một dòng canonical.  
2. `Status`, `Coverage`, `Detail coverage` và `Last reviewed` phải lấy từ module `{Module}_Research.md`; không tự suy ra từ số folder.  
3. Any UI/Help cross-check other than MATCH, or partial/blocked official documentation or business-rule coverage, prevents Product coverage from being COMPLETE. NOT_FOUND/NOT_APPLICABLE may only be resolved with complete search evidence and an explicit scope rationale.
4. Khi module thêm/bớt feature con, cập nhật cột `Thay đổi gần nhất` và module registry.  
5. Khi chỉ sửa chi tiết trong một feature, vẫn cập nhật `Last reviewed` và roll-up của module cha nếu status, coverage, source hoặc decision thay đổi.

## **4\\. Quan hệ xuyên module**

| From module | To module | Điểm kết nối | Ảnh hưởng | Evidence / research | Status | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<module>` | `<module>` | `<entity/action/event>` | `<side effect>` | `<EV/DET/BRC IDs>` | `VERIFIED|PARTIAL|UNKNOWN|BLOCKED` | `<EVD-*>` |

Chỉ ghi quan hệ xuyên module hoặc side effect không thuộc riêng một feature. Chi tiết thực thi nằm trong module/feature research tương ứng.

## **5\\. Quyết định và gap cấp product**

| Decision / Gap ID | Module bị ảnh hưởng | Vấn đề | Official evidence | Runtime evidence | BRC / conflict | Owner | Trạng thái | Next action | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<D/GAP>` | `<module IDs>` | `<question>` | `HC-*` | `EV/DET-*` | `BRC-* / CONFLICT-*` | `PO|PRODUCT_DESIGNER|ENGINEERING|RESEARCH` | `OPEN|DECIDED|BLOCKED|SUPERSEDED` | `<action>` | `<EVD-*>` |

Giữ câu hỏi chưa rõ có tác động từ hai module trở lên hoặc chặn toàn sản phẩm. Dẫn tới tài liệu cấp dưới cho câu hỏi thuộc module/feature. Khi đã xác minh, ghi tác động vào bản đồ sản phẩm hoặc quan hệ xuyên module và xóa mục khỏi danh sách còn mở.

## **6\\. Coverage tổng hợp**

### **Theo module**

| Module | Verified capabilities | Partial | Blocked | Not started | Ghi chú | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<module>` | `<n>` | `<n>` | `<n>` | `<n>` | `<note>` | `<EVD-*>` |

### **Theo artifact đích**

| Artifact đích | Verdict | Lý do / blocker chính | EVD ID |
| :---- | :---- | :---- | :---- |
| Product Overview | `READY|PARTIAL|BLOCKED` | `<reason>` | `<EVD-*>` |
| Official Help Center research | `READY|PARTIAL|BLOCKED` | `<reason>` | `<EVD-*>` |
| Business Rules | `READY|PARTIAL|BLOCKED` | `<reason>` | `<EVD-*>` |
| User Stories / AC | `READY|PARTIAL|BLOCKED` | `<reason>` | `<EVD-*>` |
| UX Specs | `READY|PARTIAL|BLOCKED` | `<reason>` | `<EVD-*>` |
| Dev Handoff | `READY|PARTIAL|BLOCKED` | `<reason>` | `<EVD-*>` |

Coverage tổng là kết quả roll-up. Không đánh `COMPLETE` chỉ vì mọi folder tồn tại; UI/Help cross-check của tất cả feature áp dụng phải hoàn tất và không còn conflict chưa xử lý.

## **7\\. Nguồn và evidence**

| Source ID | Loại nguồn | Nguồn / category | URL / revision / ngày | Module liên quan | Giới hạn | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<SRC>` | `HELP_CENTER/ACADEMY/RELEASE_NOTE/LIVE/MARKET/PROJECT` | `<source>` | `<absolute URL + revision/accessed date>` | `<module IDs>` | `<limits>` | `<EVD-*>` |

Evidence đầy đủ nằm trong module hoặc feature research. Product index chỉ tổng hợp nguồn có ảnh hưởng từ hai module trở lên. Với hệ thống nguồn, phải tổng hợp riêng độ phủ Help Center, search log ở module/feature và các conflict chưa xử lý.

## **8\\. Quy tắc đồng bộ**

Khi hoàn tất một lần cập nhật research:

1. Cập nhật file canonical tại scope sở hữu, evidence, findings và decisions.  
2. Cập nhật last_reviewed, status, coverage, detail coverage, official_doc_coverage_status, ui_help_crosscheck_status, business_rule_coverage_status và evd_coverage_status của scope.
3. Cập nhật dòng module trong Product Index nếu bất kỳ trường roll-up nào thay đổi.  
4. Cập nhật `RESEARCH-MODULES.tsv` nếu đường dẫn, parent/child, status hoặc canonical ID thay đổi.  
5. Kiểm tra lại tổng coverage và các gap xuyên module.  
6. Ghi thay đổi vào bảng changelog dưới đây.

## **9\\. Changelog đồng bộ**

| Ngày | Scope thay đổi | Research ID | Trường roll-up đã cập nhật | Người cập nhật | Trạng thái | EVD ID |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| `<YYYY-MM-DD>` | `<module/feature>` | `<RESEARCH-ID>` | `<status/coverage/source/decision>` | `<owner>` | `SYNCED|PARTIAL` | `<EVD-*>` |

\&nbsp;

&nbsp;

&nbsp;
