# Role-to-skill map

These portable role profiles preload the skills that best match each role. The Product Owner or target project instructions may narrow, reorder, or extend this mapping for a particular task. A role profile is not an approval authority and does not grant additional access.

| Role | Primary skills | Supporting skills |
|---|---|---|
| Product Orchestrator | `product-orchestration` | `product-document-operations`, `product-quality-review` |
| Product Strategist | `product-design-method` | `market-intelligence`, `product-requirements` |
| Market Researcher | `market-intelligence` | — |
| Product Content Writer | `help-article-writing`, `product-announcement-writing`, `release-note-writing` | `product-quality-review` |
| Requirement Analyst | `product-requirements` | `product-document-operations`, `product-quality-review` |
| UX Designer | `product-ux-spec` | `ux-flow-planner`, `information-architect`, `design-system` |
| Design System Guardian | `design-system` | `product-document-operations` |
| Independent UX Reviewer | `ui-ux-evidence-review` | `ux-flow-planner` |
| Product Quality Reviewer | `product-quality-review` | `product-document-operations` |
| QA Test Designer | `qa-test-design` | `product-document-operations`, `product-quality-review` |
| Dev + QC Coordinator | `dev-qc-delivery` | `developer-ticket-context`, `qa-test-design` |
| Developer Context Reader | `developer-ticket-context` | `product-document-operations` |

## Host behavior

Claude Code and Cowork can delegate to packaged role agents. Claude Desktop chat exposes the plugin's skills and commands; ask for a role explicitly or select the corresponding skill. Codex loads the packaged skills; do not assume the Markdown agent profiles are native Codex subagents.
