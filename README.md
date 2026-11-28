# Haravan Product plugin

Reusable Product skills, role agents, and declarative workflow references for Codex and Claude. Project-specific repositories, sources, templates, detailed routing, destinations, and approval requirements are supplied by the Product Owner for each task.

## Install in Codex

Run in Terminal:

```bash
codex plugin marketplace add phunguyenvan-oss/product_plugin
codex plugin add haravan-product@haravan-product-marketplace
```

Codex loads the plugin skills. The Markdown role-agent files are for hosts with native subagent support.

## Install in Claude Desktop

Open **Plugins → Add → Add marketplace → Add from a repository**, enter:

```text
phunguyenvan-oss/product_plugin
```

Sync the marketplace and enable **Haravan Product**. Claude Desktop chat can use plugin skills. Cowork and Claude Code can also delegate to the packaged role agents.

## Update the plugin

After a new version is published to this GitHub repository, refresh the marketplace in the host app so it can see the latest plugin version.

### Codex CLI/Desktop

Open Terminal and run:

```bash
codex plugin marketplace upgrade haravan-product-marketplace
codex plugin list
```

Check that Haravan Product is enabled and shows the expected version. If Codex still shows the old version, refresh the marketplace again and use the plugin update controls available in your Codex version.

### Claude Desktop Pro/Plus

1. Open **Customize → Plugins**.
2. Open the menu for the `haravan-product-marketplace` marketplace and choose **Sync** or **Check for updates**.
3. Open **Haravan Product** and click **Update** if available.
4. Confirm the plugin detail page shows the new version. If it still shows the old version, sync the marketplace again and confirm it points to `phunguyenvan-oss/product_plugin` on the repository's default branch.
5. If Claude offers **Sync automatically**, enable it to have the marketplace refresh automatically.

A GitHub push alone does not ensure Claude Desktop has synchronized the marketplace. It may continue showing the last synced version until the refresh completes.

## Templates

Reusable, project-neutral starting points for product research, feature overview, business rules, user stories, UX specifications, opportunities, repository adapters, skills, agents, and workflows are in [the plugin templates folder](plugins/haravan-product/templates/README.md). Replace placeholders only with verified, task-specific information and follow the target project's documented conventions.

## Use role agents and workflows

The package contains 11 role agents mapped to relevant skills and five workflow patterns. Ask for a role or workflow by name. Workflow YAML is declarative guidance and does not run automatically.

See the [team member guide](plugins/haravan-product/references/team-member-guide.md) and [role-to-skill map](plugins/haravan-product/references/role-skill-matrix.md).
