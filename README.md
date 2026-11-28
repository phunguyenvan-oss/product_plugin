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

## Use role agents and workflows

The package contains 11 role agents mapped to relevant skills and five workflow patterns. Ask for a role or workflow by name. Workflow YAML is declarative guidance and does not run automatically.

See the [team member guide](plugins/haravan-product/references/team-member-guide.md) and [role-to-skill map](plugins/haravan-product/references/role-skill-matrix.md).
