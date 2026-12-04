# Workflow script

Run the bundled `workflow.mjs` with Node.js 22 and Git from a host with shell access to the target checkout. Codex or Claude reads the selected YAML, executes the applicable skills and calls the script to enforce stage order, run checks and save evidence.

Pass an absolute checkout path and one JSON object on stdin. For every action use the same `workflow`, `task`, checkout, branch and `stateRoot` when set.

```sh
node /path/to/skill/scripts/workflow.mjs start /path/to/checkout <<'JSON'
{"workflow":"product-to-dev","task":"issue_123"}
JSON
```

| Action | Additional JSON fields |
|---|---|
| `start`, `status`, `resume` | Optional `stateRoot` shared by every call. Start returns an existing run with the same identity if found. |
| `validate` | `paths` lists relevant changed or reviewed files. `checks` is an array of command argument arrays, such as `[["node","scripts/check.mjs"]]`. Optional `refs` contains objects with `sha` and `path`. |
| `checkpoint` | `stage`, `outcome` (`completed` or `skipped`), `evidence`. Set `requiresValidation` for required checks and `requiresApproval` for a PO gate. |
| `wait` | `question` and `paths` covering the whole scope presented to the PO. |
| `record-decision` | `approved` (boolean) and `evidence` (reference to the real authorized decision). |
| `restart` | `reason`, after reconciling previous outputs. Clears stage progress and approvals for the run. |
| `cleanup` | `outcome` (`completed` or `cancelled`). For completion, include `report`, the summary or permanent report reference. |

For a writing or validation stage, run the checks required by the project before checkpointing it, using only documented commands approved for execution in the host. The CLI runs argument arrays directly with a timeout. Treat a failed or missing check as a blocker. Keep the scope and the evidence references minimal in run state.

Product to Dev requires a recorded PO approval and a passing local Git pin check before the script accepts a completed handoff checkpoint. Verify the actual handoff URLs using the host with access. The local pin check confirms the supplied full commit SHA and document path exist in the selected checkout. For a handoff from a separate docs repo, resolve the refs in that repo before starting the handoff and use the Product Docs checkout for this workflow. PO identity and authorization come from the task or project process. The script records the agent's supplied evidence and detects changes to the reviewed paths and HEAD.

Use a documented writable host directory that later sessions can rediscover as `stateRoot`. The script adds `haravan-product/runs/` there. Omit it to use the checkout's `.product-workflow/runs/` fallback, which must be kept out of commits. Save the returned location for resume. The fallback is local to that checkout unless the next host can access the same files.

When resume reports a changed HEAD or workflow, reconcile source and artifact changes before restarting. Reuse existing outputs that still apply and obtain fresh validation and required approvals. Cancel only on explicit instruction. Cleanup removes one JSON state file and preserves product artifacts.
