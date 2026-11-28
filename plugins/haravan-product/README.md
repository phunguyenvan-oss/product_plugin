# Haravan Product plugin

Product skills, role agents, and declarative workflow references for product work. Project-specific repositories, sources, templates, detailed routing, destinations, and approval requirements are supplied by the Product Owner or target project instructions for each task.

## Package contents

- `skills/` — 16 reusable capabilities for research, requirements, UX, design-system work, quality review, testing, and product content.
- `agents/` — 11 role agents for hosts that support native subagents, each mapped to relevant skills.
- `workflows/` — five declarative workflow patterns. They are guidance, not automatic execution.
- `references/role-skill-matrix.md` — role-to-skill map.
- `references/repo-integration-guide.md` — method for reviewing product documentation in an existing project repository.
- `references/team-member-guide.md` — install instructions and host-specific role usage.
- `templates/` — reusable, project-neutral templates for research, product documents, and agent/workflow setup.

The package does not encode task-specific Bot IDs, project paths, workflow IDs, private source links, or approval records. Supply those details with each Product request; use the templates as adaptable starting points and follow the target project's instructions.

## Install

### Codex CLI/Desktop

Open Terminal and run:

```bash
codex plugin marketplace add phunguyenvan-oss/product_plugin
codex plugin add haravan-product@haravan-product-marketplace
```

### Claude Desktop Pro/Plus

In Claude Desktop, open **Customize → Plugins → Add → Add marketplace → Add from a repository**, enter `phunguyenvan-oss/product_plugin`, sync the marketplace, then add/enable **Haravan Product**.

In Claude Desktop chat, select a plugin skill or ask Claude to take a named role. Native role-agent delegation is available in Cowork and Claude Code. See the [team member guide](references/team-member-guide.md).

## Update

When a new plugin version is published, update the marketplace catalog and plugin metadata versions, then push the changes to the repository's default branch. The plugin source is edited directly; no build step is required.

### Codex CLI/Desktop

Open Terminal and run:

```bash
codex plugin marketplace upgrade haravan-product-marketplace
codex plugin list
```

The first command refreshes the marketplace catalog; then check that Haravan Product is enabled and reports the expected version. If the installed plugin still shows the previous version, update/re-add it from the refreshed marketplace using the plugin controls available in your Codex version.

### Claude Desktop Pro/Plus

1. Open **Customize → Plugins**.
2. Open the menu for the `haravan-product-marketplace` marketplace and choose **Sync** or **Check for updates**.
3. Open **Haravan Product** and click **Update** if it is available.
4. Confirm the plugin detail page shows the new version. If it still shows the previous version, return to the marketplace and sync again; ensure the marketplace points to `phunguyenvan-oss/product_plugin` on its default branch.
5. Optionally enable **Sync automatically** for this marketplace if Claude Desktop offers that setting.

A GitHub push does not guarantee that Claude has synced the marketplace yet. The plugin page can continue to show the last synced version until the marketplace refresh completes.

