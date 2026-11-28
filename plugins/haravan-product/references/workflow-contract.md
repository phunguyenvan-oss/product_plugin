# Workflow contract

The YAML files under `../workflows/` describe reusable workflow patterns. They are reference instructions, not executable automation. A host or coordinator must actually run each stage and verify its result.

## Apply a workflow

1. Choose a workflow that matches the requested outcome; use a single skill for a small task.
2. Read the target project's instructions and take source, repository, roles, templates, storage, sequence, and review requirements from the current task context.
3. Treat each stage as a suggested step. Skip irrelevant work with a brief reason; stop when a required source, decision, permission, or owner is missing.
4. Keep evidence, recommendations, drafts, reviews, and human decisions distinct.
5. Report completed steps, deliverables, blockers, and review status. Do not claim a stage ran without evidence.

YAML conditions and outputs document intent only. They do not grant tool access, delegate automatically, write files, approve work, or publish changes.
