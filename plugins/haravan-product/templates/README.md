# Haravan Product plugin templates

This is a reusable set of product document templates. The Product Owner or target project instructions supply any required source material, repository conventions, storage destination, and review process for a task. These templates are adaptable starting points, not approved product content or a complete project configuration.

## Template groups

- **Product documents:** feature overview, business rules, user stories, UX specifications, opportunity briefs, and Developer Handoff.
- **Design System:** manifest, foundation, component, pattern, and feature-level design-reference templates.
- **Research:** product and module research, index, registry, and handoff structures.
- **Agent configuration:** generic agent, skill, and workflow templates for task-specific setup.
- **Workflow execution:** a transient run record for resumable state. Prefer persistent host temporary storage; use the target project only as fallback. Delete the record after completion or cancellation.
- **Repository integration:** generic repository profile and documentation adapter templates.

## Use

1. Read the target project's instructions and existing taxonomy before selecting a template.
2. Preserve the target project's naming, identifiers, statuses, evidence, and review conventions.
3. For product research, use sources and storage destinations specified for the current task. If required access or context is missing, ask the Product Owner.
4. Replace placeholders only with verified information. Do not treat a template as approved content.
5. Adapt a template when project conventions require it; do not copy a parallel structure into the project by default.
6. For multi-step workflows, follow the workflow execution contract and keep the run record out of canonical docs and commits; prefer persistent host storage and use the project repo only as fallback.

Project-specific template sources or variants must be supplied with the task. This package does not embed private source links or project-specific configurations.
