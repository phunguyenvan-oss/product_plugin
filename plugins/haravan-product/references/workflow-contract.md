# Workflow contract

The YAML files under `../workflows/` are workflow definitions executed by the host agent. Codex or Claude coordinates applicable stages, runs documented checks, records progress, and resumes after interruption. No separate workflow MCP service is required.

Before running a workflow, follow the [host-driven workflow execution contract](workflow-execution-contract.md). The target project's instructions define the repository, branch, sources, templates, destinations, permissions, and approval gates.

Use a single skill for small tasks. For multi-step work, select the closest workflow and execute all applicable stages in order. Skip irrelevant stages with a recorded reason. Continue without asking whether to proceed after each draft or stage.

Prefer the host's documented persistent temporary workspace for run state if later sessions can access it. Otherwise use `.product-workflow/runs/<unique-run-id>.md` in the project repo. Record the selected location, keep the run record out of commits, and delete only that record after successful completion or explicit cancellation.

Human decision gates and explicit authorization for external actions remain in force. Never claim a check, approval, delegation, write, handoff, merge, or publication without evidence.
