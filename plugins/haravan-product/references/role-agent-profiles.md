# Role agent profiles

The files in `../agents/` define focused Claude subagents. Each agent preloads the skills listed in its frontmatter and states its scope in the system instructions.

Use a role agent only when it fits the request. The orchestrator may delegate independent work when the host supports it; otherwise follow the relevant skills sequentially. Role agents remain subject to the permissions of the host and project. They do not approve or publish work on behalf of a human owner.

Project-specific ownership, sources, repository conventions, handoff details, and review criteria must come from the task or target project instructions.
