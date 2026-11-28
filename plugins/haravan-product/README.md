# Haravan Product plugin

Reusable product skills for Codex and Claude. Project-specific repositories, sources, terminology, roles, workflows, templates, destinations, and approval rules are supplied by the Product Owner or target project instructions for each task.

## Package contents

- `skills/` — reusable methods for research, requirements, UX, design-system work, quality review, testing, and product content.
- `references/product-agent-architecture.md` — boundaries and task-context rules.
- `references/repo-integration-guide.md` — method for reviewing product documentation in an existing project repository.
- `references/team-member-guide.md` — install and update instructions.

The public package does not define project-specific templates, role mappings, or workflow routing. Use the materials provided for the current task. Skills do not grant access, write permission, or approval authority.

## Install

Codex CLI/desktop:

```bash
codex plugin marketplace add phunguyenvan-oss/product_plugin
codex plugin add haravan-product@haravan-product-marketplace
```

Claude Desktop Pro/Plus: choose **Plugins → Add → Add marketplace → Add from a repository**, enter `phunguyenvan-oss/product_plugin`, sync the marketplace, and enable **Haravan Product**. See the [team member guide](references/team-member-guide.md).

## Update

Update the marketplace in Codex or sync it from Claude Desktop. For package changes, update the version in the plugin metadata and Claude marketplace catalog. The plugin source is edited directly; no build step is required.
