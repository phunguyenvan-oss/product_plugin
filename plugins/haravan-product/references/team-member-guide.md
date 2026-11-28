# Use Haravan Product in Codex and Claude

Install the marketplace using the repository's README. Role and workflow behavior differs by host.

## Claude Desktop Pro/Plus chat

1. Open **Plugins** in the sidebar.
2. Select **Add → Add marketplace → Add from a repository**.
3. Enter `phunguyenvan-oss/product_plugin` and choose **Sync**.
4. Enable **Haravan Product**.
5. Type `/` to choose a skill, or describe the task and ask Claude to use a role from the plugin's role map.

Example:

> Act as the Product Requirement Analyst. Use `product-requirements` to prepare the requested requirements. Read the target project's instructions and supplied templates first. Ask if repository context or decision authority is missing.

Claude Desktop chat can use plugin skills. Its chat surface does not delegate to the plugin's native subagent files; role requests there guide the main conversation.

## Cowork or Claude Code

These hosts can delegate to plugin agents. Ask for a role explicitly, for example:

> Delegate evidence collection to the Market Researcher agent, then have the Product Quality Reviewer check the resulting draft. Use the workflow and project context supplied in this task.

In Claude Code, an agent can also be selected by its plugin-scoped name, such as `@agent-haravan-product:market-researcher`. Agent availability depends on the host and installed plugin version.

## Codex

Codex loads the plugin skills. Markdown files under `agents/` are not native Codex subagents. Ask Codex to take a role and use its mapped skill, or ask it to follow a workflow in `workflows/`.

## Workflows and project context

Workflow YAML files are declarative reference sequences; they do not run automatically. Ask Codex or Claude to follow a named workflow and provide the target repository, source material, templates, detailed route, destination, and review rules that apply. The plugin does not infer access or approval from a role name.

When context is missing, have the agent report the blocker instead of inventing project-specific rules. Review drafts against the task and project instructions before treating them as approved.
