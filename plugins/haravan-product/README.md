# Haravan Product plugin

Product skills, role agents, and declarative workflow references for product work. Project-specific repositories, sources, templates, detailed routing, destinations, and approval requirements are supplied by the Product Owner or target project instructions for each task.

## Package contents

- `skills/` — 16 reusable capabilities for research, requirements, UX, design-system work, quality review, testing, and product content.
- `agents/` — 11 role agents for hosts that support native subagents, each mapped to relevant skills.
- `workflows/` — five declarative workflow patterns. They are guidance, not automatic execution.
- `references/role-skill-matrix.md` — role-to-skill map.
- `references/repo-integration-guide.md` — method for reviewing product documentation in an existing project repository.
- `references/team-member-guide.md` — install instructions and host-specific role usage.
- `templates/` — reusable, project-neutral templates for research, product documents, Design System foundations/components/patterns, Developer Handoff, and agent/workflow setup.

The package does not encode task-specific Bot IDs, project paths, workflow IDs, private source links, or approval records. Supply those details with each Product request; use the templates as adaptable starting points and follow the target project's instructions.

## Latest version

The current plugin release is **v1.0.7**. Confirm this version after updating.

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
