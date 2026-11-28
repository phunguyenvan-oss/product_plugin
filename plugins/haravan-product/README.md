# Haravan Product plugin

Product skills, role agents, and declarative workflow references for product work. Project-specific repositories, sources, templates, detailed routing, destinations, and approval requirements are supplied by the Product Owner or target project instructions for each task.

## Package contents

- `skills/` — 16 reusable capabilities for research, requirements, UX, design-system work, quality review, testing, and product content.
- `agents/` — 11 role agents for hosts that support native subagents, each mapped to relevant skills.
- `workflows/` — five declarative workflow patterns. They are guidance, not automatic execution.
- `references/role-skill-matrix.md` — role-to-skill map.
- `references/repo-integration-guide.md` — method for reviewing product documentation in an existing project repository.
- `references/team-member-guide.md` — install instructions and host-specific role usage.

The package intentionally does not encode task-specific Bot IDs, project paths, workflow IDs, templates, or approval records. Supply those details with each Product request.

## Install

Codex CLI/desktop:

```bash
codex plugin marketplace add phunguyenvan-oss/product_plugin
codex plugin add haravan-product@haravan-product-marketplace
```

Claude Desktop Pro/Plus: choose **Plugins → Add → Add marketplace → Add from a repository**, enter `phunguyenvan-oss/product_plugin`, sync the marketplace, and enable **Haravan Product**.

In Claude Desktop chat, select a plugin skill or ask Claude to take a named role. Native role-agent delegation is available in Cowork and Claude Code. See the [team member guide](references/team-member-guide.md).

## Update

Update the marketplace in Codex or sync/check for updates in Claude. For package changes, update the version in the plugin metadata and Claude marketplace catalog. The plugin source is edited directly; no build step is required.
