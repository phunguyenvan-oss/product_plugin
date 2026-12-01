# Product documentation repository integration guide

Use this guide when asked to review a project repository and recommend how its Product documentation should fit into the existing structure. This is a procedure, not a sample repository or a scaffold to copy.

## Review the target repository

1. Read its project instructions, README files, local contribution guidance, and current working state.
2. Inspect existing product documents, their canonical locations, templates, taxonomy, lifecycle, links, and validation tools.
3. Identify the source of truth and owners from repository evidence or the Product Owner's request.
4. Summarize the current structure and gaps before proposing file or folder changes.

## Integrate with existing conventions

- Extend an existing structure when it meets the need. Avoid parallel sources of truth and unnecessary bulk moves.
- Derive taxonomy, filenames, feature names, templates, and statuses from the target project. Do not infer them from this plugin or another repository.
- A template or example directory is not a real feature. Never register a placeholder name as a product feature.
- If the repository lacks a suitable structure, propose the smallest useful addition and state the rationale. Follow the review and approval process supplied for the task.
- Add concise entry-point guidance only where the repository conventions call for it. Do not overwrite existing instructions with a duplicate policy document.

## Report changes

Before editing, identify the intended files and unresolved decisions. After work, review all changed paths and links, run checks available in the repository when requested or required, and report the results. Mark assumptions, blockers, and human review needs clearly. Do not claim access, validation, approval, merge, or publication without evidence.

## Design System in the docs repository

When reviewing a product-documentation repository, inspect its Design System separately from the feature registry. Some repositories keep a project-level Design System manifest that catalogs foundation, component, and pattern artifacts; each artifact may have its own Markdown contract and lifecycle status.

Also inspect how feature UX specifications declare the Design System IDs they consume. A feature-level design-reference registry may map UX artifact IDs to Design System IDs and optional prototype or verified implementation links. Record the actual fields and paths discovered in the repository profile/adapter.

During integration:

- Capture the Design System root, manifest, artifact directories, ID prefixes, artifact templates, feature-reference template/path pattern, status source, approval owner, and validation rules.
- Keep the Design System manifest distinct from the root feature manifest when the project does so.
- When a Design System artifact changes, find all consuming UX specs/reference records, update affected references, and preserve review/approval status.
- Do not assume every project uses a Design System, impose the Salon paths on another repository, or copy project-specific tokens/IDs/content into this toolkit.
