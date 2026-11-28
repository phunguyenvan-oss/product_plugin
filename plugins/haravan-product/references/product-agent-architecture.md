# Product plugin architecture

The plugin packages reusable product skills, role agents for hosts that support subagents, and declarative workflow references.

- **Skills** describe reusable methods and load when relevant to a task.
- **Role agents** preload mapped skills and provide focused instructions where the host supports delegation.
- **Workflow YAML** describes suggested stages. It is followed manually unless a host provides an actual runtime.

Project identity, sources, repository conventions, local templates, detailed workflow routing, storage destinations, and approval requirements come from the Product Owner or target project instructions for each task. This plugin provides portable role names and skill mappings, not project-specific identities or approvals.

A skill or role does not grant access or authority. Report only actions completed with evidence. Claude Desktop chat can use the plugin's skills; native role-agent delegation is available in supported surfaces such as Cowork and Claude Code. Codex uses the packaged skills; do not assume these Markdown agents are native Codex subagents.
