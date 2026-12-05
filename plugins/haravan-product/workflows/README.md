# Product workflows

These workflow definitions are executed by the host agent. Codex or Claude coordinates applicable skills and roles, records progress, runs repository-defined checks, and reports evidence. No separate MCP workflow service is required.

| Workflow | Use when | Core outcome |
|---|---|---|
| [Product discovery](product-discovery.yaml) | Evidence and problem framing are needed before scope is clear. | Evidence brief, options, and open decisions. |
| [Product to development handoff](product-to-dev.yaml) | A product request needs requirements, relevant UX work, review, and handoff. | A traceable documentation package for the requested scope. |
| [Requirements to UX](requirement-to-design.yaml) | Confirmed requirements need UX behavior and targeted reviews. | Requirements and UX artifacts aligned to project sources. |
| [Change impact](change-impact.yaml) | An approved source or decision changes and its consumers need review. | Impact summary and targeted follow-up actions. |
| [Dev + QC delivery](dev-qc-delivery.yaml) | A READY handoff is split into child tasks that Dev and QC deliver one by one. | Child tasks tested on sample data, labeled Passed by QC, and open ambiguities reported to the PO. |
| [Product content](product-content.yaml) | Help, announcement, or release-note content is requested. | Source-traceable content draft and next steps. |

## Run a workflow

Ask Codex or Claude to execute a workflow by name and provide task context it cannot discover from the open repository. The host agent reads the target project's instructions, resolves source revisions, taxonomy, templates, destination, and review process, then executes applicable stages continuously.

The agent prefers the host's documented persistent temporary workspace for run state if it survives across sessions and is discoverable. Otherwise it uses `.product-workflow/runs/<run-id>.json` in the target repo. It updates state after each stage, resumes after interruption, invokes checks documented by the target project, and deletes the record after completion or cancellation.

The agent pauses only for missing essential context/access, unresolved product decisions, required human approval, or a permission prompt. The target repo and necessary tools must be available to the host. Execution occurs while the host agent is active; it is not a background job.

Project identity, sources, repository, terminology, templates, storage, sequence, destinations, and review requirements come from the Product Owner or target project instructions. This plugin does not grant access, permission, or approval.
