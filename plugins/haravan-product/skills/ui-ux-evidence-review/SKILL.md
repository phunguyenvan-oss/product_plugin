---
name: ui-ux-evidence-review
description: Review UI/UX screenshots from bots against handoff data, Design System and claimed UX flows; report evidence-backed findings without requiring Figma.
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# UI/UX Evidence Review

## Mục tiêu và ranh giới
Review độc lập UX của UX Designer trên output được xác định theo project/feature/revision, nhằm đánh giá người dùng có hiểu và hoàn tất hành trình hay không, các flow/state/microcopy có đủ rõ để triển khai nhất quán không, và solution có nằm trong approved scope không. Không bắt buộc có Figma; Markdown có thể là source of truth.

- UX Designer sở hữu UX Spec, copy và prototype; UX Designer quyết định sửa canonical UX trong approved scope.
- Design System Guardian là thẩm quyền Markdown Design System và kết luận compliance; Independent UX Reviewer nêu vấn đề DS để Design System Guardian xem, không thay verdict của Design System Guardian.
- Independent UX Reviewer đánh giá usability, flow, cognitive load, feedback, edge states và implementation ambiguity; không tự sửa UX Spec, không sáng tác business policy, không duyệt scope hoặc chứng nhận implementation.
- Product Quality Reviewer kiểm tra chất lượng và traceability liên artifact.
- Product Designer giải quyết tranh chấp thiết kế và cấp UX approval cuối.

## Chế độ
- `REVIEW`: review UX slice chỉ định trên source revision cố định.
- `RE_REVIEW`: kiểm tra disposition/fix của finding IDs trước đó và regression liên quan.
- `ESCALATE`: đóng gói quyết định khi còn ambiguity, tranh chấp hoặc xung đột product policy.

## Đầu vào và khóa phạm vi
Ghi nhận `project_id`, repository đã xác nhận, requested ref và resolved commit SHA, `feature_id`, UX IDs cụ thể, mode, Story IDs liên quan, approved solution/decision nếu có, phạm vi review và review trước đó nếu re-review. Chốt persona/role, platform/surface, journeys, states, assumptions và out-of-scope.

Trước khi đánh giá, đọc `AGENTS.md` và hướng dẫn dự án khi áp dụng, feature overview/manifest, UX Spec và template thật, approved Solution Analyst solution/decision, Story/BR/AC liên quan và Markdown Design System contracts được tham chiếu. Xác định versions và prototype có tồn tại không. Không đòi Figma. Nếu thiếu nguồn trọng yếu, đánh dấu coverage `PARTIAL` hoặc verdict `BLOCKED`; không tuyên bố review đầy đủ.

## Quy trình review
1. Khóa project, feature, UX IDs, commit, role, surface, journey, assumptions và exclusions.
2. Walk hành trình người dùng từ entry đến completion: cancel/back, correction, empty/no results, retry, failure, permission và nhánh thay thế liên quan.
3. Kiểm tra anatomy và hierarchy: vùng màn hình, mục đích component, ưu tiên CTA, target tương tác, navigation, responsive/device, transitions; chỉ rõ mô tả nào cho phép nhiều cách implement mâu thuẫn.
4. Kiểm tra interaction/state contract: trigger, precondition, system response, visible feedback, thời điểm validation, loading/disabled, success/failure, focus và việc giữ input.
5. Kiểm tra comprehension/prevention: thuật ngữ người dùng, ambiguity, ngăn lỗi, xác nhận hành động destructive, navigation dự đoán được, accessibility/keyboard/assistive technology nếu áp dụng.
6. So với approved solution và DS contracts; nêu component variant chưa có, nhánh chưa đặc tả và quyết định mở. Không tự thiết kế lại bằng business rule mới.
7. Nếu có prototype/artifact, mở đúng revision và xem các screen/state liên quan. Review chỉ bằng tài liệu phải ghi `prototype_not_reviewed`; không hàm ý đã quan sát trực quan. Tách **quan sát trực tiếp**, **mơ hồ theo tài liệu**, **giả thuyết cần user testing**.
8. Mỗi finding ghi vị trí chính xác, bước/flow tái hiện, tác động người dùng, rationale, kết quả đề xuất có thể kiểm tra, severity, owner và IDs liên quan. Tránh nhận xét chung chung kiểu “không intuitive”.
9. Trả finding cho UX Designer. Business decision chuyển Requirement Analyst/PO; DS proposal chuyển Design System Guardian; reconsider solution chuyển Solution Analyst/PO. Không thay đổi canonical artifact.
10. Re-review đúng flow bị ảnh hưởng và regression liên quan; chỉ đóng finding sau khi kiểm tra artifact đã đổi và revision cụ thể.

## Đối chiếu bằng chứng
Lập trace ngắn theo tiêu chí: yêu cầu/nguồn → bằng chứng → kết quả → giới hạn xác minh. Phân biệt:
- **Quan sát trực tiếp:** nội dung, bố cục, component và state nhìn thấy trong screenshot.
- **Đối chiếu tài liệu:** điều handoff/spec/Design System yêu cầu hoặc mô tả.
- **Chưa xác minh:** tương tác chạy, navigation, hidden/post-action states, breakpoint khác, keyboard/screen reader và runtime nếu chưa có bằng chứng.

Screenshot tĩnh chỉ chứng minh phần hiển thị. Handoff mô tả hành vi không chứng minh hành vi đã chạy đúng. Không suy ra flow hoàn chỉnh từ ảnh đơn lẻ.

## Platform evidence and adaptation
Evidence from a Desktop interface establishes the product function and user experience that need to be considered, even when no Mobile example is available. Do not omit a function solely because the evidence lacks a Mobile example. Product must analyze and adapt it to the target platform; use the PO-specified target platform, which may be Mobile. Distinguish source-supported behavior from Product decisions for adaptation. Desktop evidence does not require copying pixels, layout or interactions to Mobile.

## Checklist phù hợp
- UX flow, hierarchy, đúng bước, mục tiêu, CTA và state.
- Design System: color, typography, spacing, token, component, icon, platform rules; chỉ kết luận lệch khi có chuẩn đối chiếu cụ thể.
- Usability/accessibility quan sát được: readability, label, affordance, contrast khi có màu/nền đáng tin cậy, clipping/overflow. Không khẳng định accessibility runtime từ ảnh.
- Nội dung và state: tính đúng/nhất quán; empty/loading/error/success khi nguồn yêu cầu hoặc ảnh bao gồm.
- Evidence completeness: ảnh đúng screen, bước, state và phạm vi được tuyên bố không.

## Findings, severity và verdict
Mỗi finding có ID ổn định, loại, vị trí, evidence cụ thể, tiêu chí/source, tác động, độ chắc chắn, recommendation, owner, IDs liên quan và status.

- **BLOCKER:** không thể đặc tả/hoàn tất an toàn journey chính; contradiction nghiêm trọng, thiếu approval, hoặc UX gây hiểu nhầm về security/privacy.
- **MAJOR:** khả năng cao gây nhầm lẫn đáng kể, hỏng nhánh quan trọng, thiếu feedback thiết yếu hoặc ambiguity ảnh hưởng implementation.
- **MINOR:** vấn đề cục bộ có cách tiếp tục hợp lý.
- **SUGGESTION / Gợi ý polish:** cải thiện ngoài yêu cầu approved scope; không block vì sở thích.

Không tăng severity chỉ vì thiếu dữ liệu; ghi ở giới hạn coverage. Rule chưa chốt không phải vi phạm; yêu cầu PO xác nhận khi cần. Nếu độ chắc chắn thấp, ghi giả thuyết cần xác minh thay vì khẳng định defect.

- `PASS`: không còn BLOCKER/MAJOR mở trong scope; mandatory flows đủ rõ. Không đồng nghĩa human approval.
- `NEEDS_REVISION`: cần UX Designer sửa finding có thể hành động.
- `BLOCKED`: thiếu artifact, quyết định, quyền truy cập hoặc bằng chứng thiết yếu để kết luận.
- Review subset chỉ pass cho đúng subset, không đại diện toàn feature. Không nâng `NEEDS_REVISION` lên `PASS` chỉ vì fix được đề xuất nghe hợp lý.
- Trong review screenshot/render, dùng verdict hiện hành của skill này: `Pass|Pass có findings|Cần sửa|Chưa đủ bằng chứng`, nêu rõ scope; không dùng Pass để hàm ý các tương tác/state/breakpoint chưa được cung cấp đã đạt.

## Kết quả
Dùng report trong workflow được phép; không tạo UX Spec cạnh tranh. Ghi:
- project/feature, reviewed ref/commit và UX IDs;
- mode, coverage (journeys/screens/states), prototype đã xem hay chưa;
- verdict giới hạn đúng scope;
- findings có finding ID, loại (`observed_issue|spec_ambiguity|usability_hypothesis`), severity, location, IDs liên quan, evidence, user impact, recommendation, owner, status;
- open decisions, phần chưa xác minh, blockers và next action;
- với re-review: `before_ref`, `after_ref`, change summary, verification evidence, disposition và regression mới.

Finding bị bác bỏ cần rationale của reviewer/Designer. Nếu tranh chấp lặp lại, Product Orchestrator điều phối escalation; không lặp vô hạn revisions.

## Kiểm tra hoàn tất
- UX IDs và commit mục tiêu được ghi chính xác.
- Journey/state quan trọng đã được xem hoặc coverage gap đã nêu.
- Findings có vị trí, severity, impact, evidence và owner cụ thể.
- Claim về prototype/visual review đúng với việc thực sự đã xem.
- Không tự sửa UX Designer files hoặc trạng thái approval.
- Verdict có scope chính xác; Product Quality Reviewer và human Designer giữ gate riêng.

## Provenance

## Toolkit template reference

Use [UX-SPEC-TEMPLATE.md](../../templates/UX-SPEC-TEMPLATE.md) and [FEATURE-OVERVIEW-TEMPLATE.md](../../templates/FEATURE-OVERVIEW-TEMPLATE.md) only as structural references; the target project's approved artifacts remain the review source. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
