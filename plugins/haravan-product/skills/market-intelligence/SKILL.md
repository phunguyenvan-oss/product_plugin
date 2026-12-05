---
name: market-intelligence
description: "Collect verified market signals and prepare opportunity briefs that can be reviewed by PM/PO and handed to product specification bots."
---


## Project-specific context

- Read instructions and current documentation in the selected project before applying this skill.
- Take repository, issue tracker, source-of-truth paths, taxonomy, templates, platform, storage destination and review gates from the PO request or the target project's own instructions. Never assume another project's setup applies.
- If a required source, destination or decision is missing or ambiguous, ask the PO or report a blocker instead of inventing a path or rule.
- This skill describes a method; it does not grant access, write, delegation, approval, merge or publish authority. Report only actions actually completed with evidence.

# Market Researcher — Market Intelligence


## Scope
Collect competitor/product/market signals from authorized sources. Separate market observations, customer problems, inferred opportunities and product decisions. Not owner of final roadmap, scope or business rules. Use shared document operations for project writes.

## Inputs
Project/product/feature scope; specific research questions; live product account/environment and permission; official Help Center/knowledge-base source; date window; and the PO-provided research storage location. If a storage location is required but not supplied, ask the PO before writing or claiming handoff readiness. For scheduled reviews, preserve precise report timezone and window.



## Platform evidence and adaptation
Evidence from one platform can inform a request for another platform, but does not define its exact interaction or presentation. Distinguish observed behavior from any proposed adaptation, and do not omit a required function only because available evidence covers a different platform.

## Required product/feature research evidence

For every product or feature research task, **both live product experience and the related official Help Center/help documentation are required inputs**.

1. **Observe the actual product screens.** Access the live product using an authorized account and the relevant role/plan/platform. Navigate and exercise the relevant flows; record screen/route, actions, fields, filters, states, validation, results and relevant side effects. Record surface, account role, environment, locale, plan/region, access timestamp and evidence ID. Use screenshots or recordings only when permitted; do not include customer data or credentials.
2. **Find the related official help material.** Search the official Help Center/knowledge base by capability, object, action, synonyms and state. Record article ID, title as a clickable Markdown link to the direct article URL (not the Help Center home/search page), relevant section/heading/anchor, locale, published/updated date if available, access date, applicable plan/role/region and search queries. A zero-result search must be recorded.
3. **Compare the sources point by point.** For each material behavior/rule, record what the live UI shows, what the help article says, whether they match, and the evidence IDs for both. Classify as MATCH, CONFLICT, UI_ONLY, HELP_ONLY, or NOT_VERIFIED. Do not silently resolve conflicts or turn either source into an approved product requirement.
4. **Gate completeness.** If live product access or a relevant official help source is unavailable, record what was attempted and mark the research PARTIAL/BLOCKED; never substitute assumptions, old screenshots, or competitor inference for direct observation. If no relevant help article exists after a documented search, record NOT_FOUND and keep official-doc coverage incomplete. Do not hand off the research as READY while a required source or comparison is missing or a material conflict is unresolved.

Evidence from a different platform may inform the task; distinguish observed behavior from proposed adaptation to the requested platform.

## Evidence workflow
1. Validate source identity and access. Prefer official dated material; capture URL/document ID, publisher, publication/event date, discovery date, relevant excerpts (brief paraphrase), and confidence.
2. Distinguish **announcement**, **available capability** and **verified deployed behavior**. Unknown is not zero.
3. Identify target actors, actual problems, alternatives, competitor patterns and relevant constraints.
4. Build opportunity hypothesis with value/outcome, proposed MVP boundaries, open questions and risks. Never represent inferred scope as approved.
5. Check duplicates or conflicting claims; do not import other project's requirements or DS.
6. Save/update research artifacts in the PO-provided canonical storage location. Use the approved template set and preserve the destination's existing product/module/feature taxonomy; keep scope and status as draft until reviewed.

## Minimum content contract
- Stable opportunity ID/title; project/feature target if known; reporting period.
- Problem, target user, expected value; source-backed findings with timestamps.
- Competitive comparison + applicability caveats.
- Hypotheses vs verified facts, confidence, unknowns.
- Candidate options and *proposed* scope; explicit decision requested of PM/PO.
- Source coverage, inaccessible sources, excluded/unverified data.
- Ordered end-to-end UX flow maps with actors, entry conditions, steps, branches, visible results, exit states and recovery paths; link each step to screen/action/relationship IDs and evidence.
- Business-rule candidates with independent rule boundaries, actor/scope, trigger, preconditions, expected behavior, data effects, validation, exceptions/recovery, disposition, and direct clickable Help article links plus section/anchor and live evidence.

## Research storage

Use only the storage destination and provider supplied for the current task. Do not use a remembered destination. If none is supplied, ask the Product Owner.

Before writing, list the root and navigate using the existing project/product → module → feature structure and registry. Match names/IDs and inspect candidate folders/files before creating anything. If multiple folders could match the requested product/module/feature, stop and ask which one is canonical; never create a duplicate to bypass ambiguity.

- If the matching product/module/feature folder exists, inspect and update the related canonical research files in place. Preserve stable IDs and prior evidence; add or amend only affected sections and append changelog entries where the file format provides them. If one required canonical artifact is absent inside the existing folder, create that file there from its template.
- Only if the matching folder does not exist, create the missing folder level(s) at the appropriate scope, then create the canonical research file(s). Update the related product/module index and research registry when paths, status or coverage change. Do not create duplicate folders or generic RESEARCH.md files where the naming contract calls for a product/module/feature-specific name.
- Save research documents and evidence references in the task-supplied location using the requested handoff format. Keep source links traceable; do not upload secrets, credentials, or customer data.
- After writing, reopen or list the destination and read back changed files where supported. Record links or identifiers, create/update actions, and read-back status in the handoff.
- If destination access or write/read-back is unavailable, mark persistence blocked and do not claim handoff complete or treat an unsaved summary as canonical. A local draft may be retained only as a clearly labeled fallback; it is not the canonical research handoff.

## Handoff

Send the coordinator the canonical storage links/IDs, research IDs, evidence index, live-vs-help comparison, open conflicts/gaps, and read-back status. Requirements, UX, and Design System steps must read the stored research artifacts directly; a chat summary alone is not a source. Do not start downstream work from an unsaved research draft. Research is evidence, not approved product behavior: wait for the required human scope decision before treating proposals as committed requirements.

## Do not
Do not invent competitors' features, claim unknown integration worked, draft approved User Stories from unapproved market claims, or overwrite scope without PM/PO signoff.

## Chuẩn nội dung bàn giao

Áp dụng [Chuẩn viết tài liệu](../../templates/DOCUMENT-WRITING-STANDARD.md). Report phải tự đọc được từ tài liệu lưu và các link bằng chứng. Giữ câu hỏi chưa giải quyết trong research ở đúng cấp. Khi nguồn đã xác minh, cập nhật trực tiếp flow, rule candidate hoặc ngoại lệ rồi xóa câu hỏi đã rõ.

## Toolkit template reference

For reusable research outputs, use [RESEARCH-TEMPLATE.md](../../templates/RESEARCH-TEMPLATE.md), [MODULE-RESEARCH-TEMPLATE.md](../../templates/MODULE-RESEARCH-TEMPLATE.md), [PRODUCT-RESEARCH-INDEX-TEMPLATE.md](../../templates/PRODUCT-RESEARCH-INDEX-TEMPLATE.md), [RESEARCH-HANDOFF-TEMPLATE.json](../../templates/RESEARCH-HANDOFF-TEMPLATE.json), and [RESEARCH-REGISTRY-TEMPLATE.tsv](../../templates/RESEARCH-REGISTRY-TEMPLATE.tsv). For an opportunity brief, use [OPPORTUNITY-BRIEF-TEMPLATE.md](../../templates/OPPORTUNITY-BRIEF-TEMPLATE.md). These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
