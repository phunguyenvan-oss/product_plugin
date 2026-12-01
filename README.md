# Haravan Product plugin

Reusable Product skills, role agents, and declarative workflow references for Codex and Claude. Project-specific repositories, sources, templates, detailed routing, destinations, and approval requirements are supplied by the Product Owner for each task.


> **Latest plugin version: v1.0.7**
>
> After updating, confirm Haravan Product shows this version.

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

1. In Claude Desktop, open **Plugins → Add → Manage Marketplaces**.
2. Find **haravan-product-marketplace**, click **…**, then **Check for updates**.
3. Go back to **Plugins**, open **Haravan Product**, and click **Update**.
4. Confirm the plugin shows the latest version listed at the top of this README.


## Templates

Reusable, project-neutral starting points for product research, feature overview, business rules, user stories, UX specifications, opportunities, Design System manifests/foundations/components/patterns, Developer Handoff, repository adapters, skills, agents, and workflows are in [the plugin templates folder](plugins/haravan-product/templates/README.md). Replace placeholders only with verified, task-specific information and follow the target project's documented conventions.

## Use role agents and workflows

The package contains 11 role agents mapped to relevant skills and five workflow patterns. Ask for a role or workflow by name. Workflow YAML is declarative guidance and does not run automatically.

See the [team member guide](plugins/haravan-product/references/team-member-guide.md) and [role-to-skill map](plugins/haravan-product/references/role-skill-matrix.md).
