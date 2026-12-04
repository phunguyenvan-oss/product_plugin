# Product workflows

These workflow definitions are executed by the host agent. Codex or Claude coordinates the applicable skills and roles, keeps a resumable run record in the target project, runs its documented checks, and reports evidence. No separate MCP workflow service is required.

| Workflow | Use when | Core outcome |
|---|---|---|
| [Product discovery](product-discovery.yaml) | Evidence and problem framing are needed before scope is clear. | Evidence brief, options, and open decisions. |
| [Product to development handoff](product-to-dev.yaml) | A product request needs requirements, relevant UX work, review, and handoff. | A traceable documentation package for the requested scope. |
| [Requirements to UX](requirement-to-design.yaml) | Confirmed requirements need UX behavior and targeted reviews. | Requirements and UX artifacts aligned to project sources. |
| [Change impact](change-impact.yaml) | An approved source or decision changes and its consumers need review. | Impact summary and targeted follow-up actions. |
| [Product content](product-content.yaml) | Help, announcement, or release-note content is requested. | Source-traceable content draft and next steps. |

## Run a workflow

Ask Codex or Claude to execute a workflow by name and provide the task context it cannot discover from the open repository. The host agent must read the target project's own instructions and resolve its source revisions, taxonomy, templates, destination, and review process before making changes.

The agent executes applicable stages continuously in the current host session. It records progress after each stage in `.product-workflow/runs/<unique-run-id>.md`, resumes that record after interruption, invokes checks documented by the target project, and deletes the temporary record after completion or cancellation. It pauses only for missing essential context/access, unresolved product decisions, required human approval, or a required permission prompt.

## Host requirements and limits

The target repository must be available to the host agent and the host must have the necessary file, terminal, browser, or connector tools and permissions. Codex and Claude Desktop chat may not expose native subagents; in that case the host agent performs the mapped roles sequentially. Workflow execution runs while the host agent is active. It is not a background job and does not continue after the session ends without a later resume request.

Project identity, sources, repository, terminology, templates, storage, sequence, destinations, and human review requirements come from the Product Owner or target project instructions. This plugin does not grant access, permission, or approval.
