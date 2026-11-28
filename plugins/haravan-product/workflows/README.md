# Product workflows

These files describe reusable workflow patterns for product tasks. They are not an automation runtime. The orchestrator or user follows the relevant sequence using available skills and host capabilities.

| Workflow | Use when | Core outcome |
|---|---|---|
| [Product discovery](product-discovery.yaml) | Evidence and problem framing are needed before scope is clear. | Evidence brief, options, and open decisions. |
| [Product to development handoff](product-to-dev.yaml) | A product request needs requirements, relevant UX work, review, and handoff. | A traceable documentation package for the requested scope. |
| [Requirements to UX](requirement-to-design.yaml) | Confirmed requirements need UX behavior and targeted reviews. | Requirements and UX artifacts aligned to project sources. |
| [Change impact](change-impact.yaml) | An approved source or decision changes and its consumers need review. | Impact summary and targeted follow-up actions. |
| [Product content](product-content.yaml) | Help, announcement, or release-note content is requested. | Source-traceable content draft and next steps. |

## Task-specific context

For each run, obtain project identity, sources, repository, terminology, applicable roles, workflow order, templates, destinations, and human review requirements from the Product Owner or project instructions. These files do not encode internal project routes or approval gates.

Run stages manually unless the host provides and confirms an actual runtime. If the host cannot delegate to agents, use the listed roles as sequential perspectives and record that delegation did not occur. Never claim tool access, approval, publication, or handoff without evidence.
