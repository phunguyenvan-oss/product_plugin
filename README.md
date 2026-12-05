# Haravan Product plugin

Reusable Product skills, role agents, and workflow definitions for Codex and Claude. Project-specific repositories, sources, detailed routing, destinations, and approval requirements are supplied by the Product Owner or target project instructions for each task.

> **Latest plugin version: v1.0.10**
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

Reusable, project-neutral starting points for product research, feature overview, business rules, user stories, UX specifications, opportunities, Design System manifests/foundations/components/patterns, Developer Handoff, repository adapters, skills, agents, workflows, and temporary workflow run state are in [the plugin templates folder](plugins/haravan-product/templates/README.md).

## Execute workflows

Ask Codex or Claude to execute a named workflow. The host agent coordinates the applicable stages, records progress in the host's persistent temporary workspace when available, falling back to `.product-workflow/runs/` in the target project, runs the checks documented by that project, and continues until completion or a required human decision/access gate. Resume a paused run by opening the same project and asking the host to resume it. The temporary run record is deleted after completion or cancellation.

The [bundled workflow script](plugins/haravan-product/skills/product-orchestration/scripts/README.md) requires shell access to a Git checkout with Node.js and Git. The target repository and required tools must be available to the host. Workflows run while the host session is active; they are not background jobs. The plugin does not grant repository access or human approval.

See the [team member guide](plugins/haravan-product/references/team-member-guide.md), [workflow execution contract](plugins/haravan-product/references/workflow-execution-contract.md), and [role-to-skill map](plugins/haravan-product/references/role-skill-matrix.md).
