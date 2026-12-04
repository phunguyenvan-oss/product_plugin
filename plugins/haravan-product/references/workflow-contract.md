# Workflow contract

The YAML files under `../workflows/` are executable-by-the-host workflow definitions. Codex or Claude acts as the orchestrator for the current task: it reads the chosen workflow, coordinates applicable stages, runs documented checks, records progress, and resumes after interruptions. No separate workflow MCP server is required.

Before running a workflow, follow the [host-driven workflow execution contract](workflow-execution-contract.md). The target project's instructions define the repository, branch, sources, templates, destinations, permissions, and approval gates.

Use a single skill for small tasks. For multi-step work, select the closest workflow and execute all applicable stages in order. Skip irrelevant stages with a recorded reason. Continue without asking whether to proceed after each draft or stage.

Persist state in `.product-workflow/runs/<unique-run-id>.md`. Keep it while in progress, blocked, or waiting for a human decision. Do not stage or commit it. Delete only that run record after successful completion or explicit cancellation, following the execution contract.

The host agent must not claim a check, approval, delegation, write, handoff, merge, or publication without evidence. Human decision gates and explicit authorization for external actions remain in force.
