---
name: release-note-writing
description: Turn an approved release/change inventory into accurate, scannable customer-facing release notes. Use for a versioned or dated record of shipped changes, fixes, and known limitations; not for launch messaging or task instructions.
metadata:
  scope: "PRODUCT_CONTENT"
---
# Release Note Writing

## Inputs

- Confirmed release/change inventory and release/version/date.
- Per-item status, affected product/module, audience, behavior change, availability, and known limitations.
- Approved issue/spec references and any related Help or announcement links.

## Procedure

1. Confirm the release boundary and include only changes verified as shipped or explicitly marked under rollout. Exclude proposals and unresolved items from shipped sections.
2. Group entries using the target publication convention (for example: new features, improvements, fixes, known issues). Preserve issue-to-entry traceability.
3. For each entry, describe what changed and who is affected in customer language. Add required action, availability caveat, or link only when verified and useful.
4. Distinguish behavior changes from bug fixes and operational notices. Do not overstate impact or repeat internal implementation details that do not help customers.
5. Check the release inventory against approved sources, dates, product names, plan/region availability, terminology, and links; flag missing or conflicting evidence.
6. Return a review-ready draft with excluded/uncertain items listed separately for owner resolution. Publication is separate.

## Outputs

A dated/versioned release-note draft, traceable item list, linked customer resources where applicable, and unresolved release facts.

## Validation

- Every entry belongs to the stated release and has verified status.
- Customer impact and availability are clear and accurate.
- No unapproved roadmap claims, internal-only details, duplicate entries, or broken references.

## Boundaries

Do not infer shipped status from a ticket being closed or a target date. Do not publish/send externally or modify release systems without explicit authorization and a permitted destination workflow. Do not use release notes as a substitute for detailed Help instructions.

## Toolkit template reference

No release-note template is included. Follow the target channel's current release-note structure and publication rules. These templates are starting points only: a template supplied by the target project takes precedence. See the [template catalog](../../templates/README.md) for the full set.
