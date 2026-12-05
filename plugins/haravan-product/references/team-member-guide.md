# Use Haravan Product in Codex and Claude

Install the marketplace using the repository's README. Role and workflow behavior differs by host.

## Claude Desktop Pro/Plus chat

1. Open **Plugins** in the sidebar.
2. Select **Add → Add marketplace → Add from a repository**.
3. Enter `phunguyenvan-oss/product_plugin` and choose **Sync**.
4. Enable **Haravan Product**.
5. Type `/` to choose a skill, or describe the task and ask Claude to execute a workflow by name.

Example:

> Execute the Product to Development workflow for this task. Read the open project's instructions and templates first. Continue through applicable stages, run the documented checks, and save progress after each stage. Stop only if a required source, permission, product decision, or human approval is missing.

Claude Desktop chat can use plugin skills. Its chat surface does not delegate to the plugin's native subagent files; Claude performs the mapped roles sequentially. The project and required connectors/files must be available in the chat.

## Cowork or Claude Code

These hosts can delegate to plugin agents. Ask for a role explicitly, for example:

> Execute the Product to Development workflow. Delegate evidence collection to the Market Researcher, then have the Product Quality Reviewer check the changed artifacts. Keep the run record current and continue until completion or a required human decision.

In Claude Code, an agent can also be selected by its plugin-scoped name, such as `@agent-haravan-product:market-researcher`. Agent availability depends on the host and installed plugin version.

## Codex

Codex loads the plugin skills. Markdown files under `agents/` are not native Codex subagents. Ask Codex to execute a workflow by name; it acts as orchestrator and applies role perspectives sequentially unless native subagent support is available.

Example:

> Execute Product Discovery for this request. Use the open repository, save a resumable run record, collect evidence, run the repository's documented checks, and continue until complete or blocked by a decision/access requirement.

## Resume, cancel, and cleanup

The agent first uses its documented persistent temporary workspace when it is writable, survives across sessions, and can be rediscovered later. If the host has no such storage, or the run must resume from another host, state is stored in `.product-workflow/runs/` at the target project root. The run record identifies which location it uses.

If a session ends, reopen the same host/workspace and say **resume the Product workflow**. The agent reads the matching record and continues from the last completed stage. Say **cancel run <run-id>** to discard that run record; product documents are left as-is unless reverting them is requested.

After successful completion, the agent reports the deliverables and check results, then deletes only its temporary run record. Records waiting for PO input or blocked by access remain available for resume.

## Host execution limits

The [workflow script](../skills/product-orchestration/scripts/README.md) needs Node.js, Git, and shell access to the same checkout. Use a Codex or Claude workspace that exposes these tools and can read and write the selected run storage. Skill access alone does not establish shell or checkout access.

The agent can coordinate stages only while the host session is active and has access to the target repository and required tools. It is not a background service. The plugin does not grant repository permissions, approve product decisions, or authorize merge/publication actions.
