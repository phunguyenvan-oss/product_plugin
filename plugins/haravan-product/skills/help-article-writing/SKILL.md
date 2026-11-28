---
name: help-article-writing
description: Write or update customer-facing Help Center articles from verified product behavior, approved specifications, and support context. Use for help documentation; do not use for product requirements or release announcements.
metadata:
  scope: "PRODUCT_CONTENT"
---
# Help Article Writing

## Inputs

- Help request, audience, locale, product/module, affected capability, and target Help Center format.
- Approved/current product behavior from the canonical spec, release record, or verified live product.
- Existing related Help articles, terminology/glossary, links, screenshots, and source owner.

## Procedure

1. Identify the user task and whether the request is documentation or a product defect/feature request. Route product changes to the product workflow; do not present proposed behavior as current behavior.
2. Find the canonical source for every material claim. Read related articles and the applicable glossary/style rules. Map each requested point to an existing article/section or explain why a new article is needed.
3. Separate verified behavior from assumptions, known limits, plan/role/region differences, and unresolved questions. Use only confirmed UI paths, labels, and outcomes.
4. Draft for task completion: descriptive title, prerequisites, ordered steps, expected result, relevant exceptions/troubleshooting, and links to related topics as appropriate. Match the target Help Center's template and voice.
5. Check factual accuracy, terminology, scope, links, accessibility of images/alt text, duplication, and whether each step can be followed as written.
6. Keep the artifact in draft/review state. Publishing, repository workflow, and approval follow the target Help Center owner's rules; this skill does not authorize external writes or publication.

## Outputs

A draft or focused update, a source-to-claim trace, and a short list of unresolved confirmations. If no target repository/template is supplied, return content in the requested format without inventing one.

## Validation

- Every product behavior claim traces to an approved/current source.
- Steps and UI labels match the stated product/version and audience.
- Existing article placement and terminology have been checked.
- Unverified claims and missing screenshots/links are clearly identified.

## Boundaries

Do not create product rules, approve feature behavior, expose customer-sensitive information, open issues/MRs, commit, publish, or claim an article is live unless the user explicitly requests the applicable action and the destination workflow permits it. Do not assume a particular Help Center CMS or repository.

## Toolkit template reference

No Help Center article template is included. Follow the target Help Center's current article template and voice; do not force an unrelated toolkit template. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
