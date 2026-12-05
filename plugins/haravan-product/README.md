# Haravan Product plugin

Product skills, role agents, and host-executed workflow definitions for product work. Project-specific repositories, sources, templates, detailed routing, destinations, checks, and approval requirements are supplied by the Product Owner or target project instructions for each task.

## Package contents

- `skills/` — reusable capabilities for research, requirements, UX, design-system work, quality review, testing, and product content.
- `agents/` — 12 role agents for hosts that support native subagents, each mapped to relevant skills.
- `workflows/` — six workflows that the Codex or Claude host agent coordinates and executes.
- `references/workflow-execution-contract.md` — run, resume, validation, approval, and cleanup rules.
- `references/dev-qc-delivery-contract.md` — child-task split, rolling Dev + QC delivery, sample data, the Passed label, and PO ambiguity reports.
- `references/role-skill-matrix.md` — role-to-skill map.
- `references/repo-integration-guide.md` — method for reviewing product documentation in an existing project repository.
- `references/team-member-guide.md` — install instructions and host-specific role usage.
- `templates/` — reusable, project-neutral templates, including a temporary workflow run record.

The package does not encode task-specific Bot IDs, project paths, workflow IDs, private source links, or approval records. Supply those details with each Product request; use the templates as adaptable starting points and follow the target project's conventions.

## Latest version

The current plugin release is **v1.0.11**. Confirm this version after updating.

## Execute workflows

Ask Codex or Claude to execute a workflow by name. The host agent coordinates its stages, writes a resumable run record in persistent host temporary storage when available, falling back to `.product-workflow/runs/` in the target repository, runs checks documented by that repository, and continues through all applicable steps. It pauses only for missing essential access/context, unresolved product decisions, or a required human approval.

The target repository and tools must be available to the host session. This is not background execution. The temporary record is not staged or committed and is deleted after successful completion or cancellation.

## Install

### Codex CLI/Desktop

Open Terminal and run:

```bash
codex plugin marketplace add phunguyenvan-oss/product_plugin
codex plugin add haravan-product@haravan-product-marketplace
```

### Claude Desktop Pro/Plus

1. Open **Plugins → Add → Manage Marketplaces**.
2. Find **haravan-product-marketplace**, click **…**, then **Check for updates**.
3. Go back to **Plugins**, open **Haravan Product**, and click **Update**.
4. Check that its version matches the latest version shown in the repository's root README.

See the [workflow execution contract](references/workflow-execution-contract.md) and [team member guide](references/team-member-guide.md).
