# Developer Handoff contract

Use this contract when preparing a task for implementation or updating a developer ticket with Product context. The target project's instructions and work-tracker process take precedence.

## Source of truth

- Approved Product documents remain canonical. The handoff ticket is an entry point and implementation brief; it must not become a parallel copy of the full specification.
- Link to the smallest relevant set of approved feature overview, Business Rules, User Stories/Acceptance Criteria, UX specifications, and Design System references.
- Identify each source by its stable artifact ID and exact repository revision. Include the Product Docs repository and commit SHA; identify the code repository/ref separately when it is a different repository.
- Use direct links that resolve at the pinned revision. Do not rely on a floating branch link when behavior can change after the ticket is prepared.

## When it is ready

Prepare a handoff only after its scope and required Product decisions have been reviewed according to the target project's approval process. If the project requires Product Docs to be merged first, use the merge commit SHA as the approved baseline.

Mark the handoff `DRAFT`, `NEEDS_REVIEW`, or `BLOCKED` while approval, a pinned source revision, required permissions, or implementation-critical decisions are missing. Do not call it ready based on a draft, a latest branch URL, or an assumed approval.

## Handoff content

Use the [Developer Handoff template](../templates/DEVELOPER-HANDOFF-TEMPLATE.md) and [document writing standard](../templates/DOCUMENT-WRITING-STANDARD.md). State the delivery outcome and scope so Dev can act directly. Link the relevant AC/BR/US/UX/DS at the approved SHA. Put project-specific dependencies or validation in the linked source where they are needed; include only unresolved items that affect the handoff.

For screenshots/prototypes, include only references that clarify the assigned change. Record the related UX ID, screen/state, viewport when relevant, source revision, and evidence/approval status. Visual evidence supplements and never replaces approved behavior, requirements, or Design System contracts.

Keep unresolved questions visible with an owner and next action. A ticket with a material unresolved decision is not fully ready for implementation; unaffected scope may be separated only when the project owner approves that split.

## Child tasks and rolling delivery

When the handoff covers more than one independently testable flow, include the proposed child-task breakdown and delivery order in the handoff. After the handoff is `READY`, split, deliver, test on sample data, label passed child tasks, and report ambiguous test cases to the PO according to the [Dev + QC delivery contract](dev-qc-delivery-contract.md) and the `dev-qc-delivery` workflow.

## Work-tracker actions and lifecycle

Use the target project's designated tracker and create/update an issue only when the task explicitly requests that action and the agent has authorized access. Follow project-specific sequencing: some projects create the issue after approved Product Docs are merged; others use an existing ticket. Never assume the tracker, issue type, or sequence.

Do not claim issue creation, approval, or publication without evidence. Record the actual decision owner, decision, date, and pinned Product Docs revision when the target process requires an approval record.

## Completion check

Before reporting handoff readiness, verify:

- Scope and non-goals are clear.
- All referenced artifact IDs and links resolve at the pinned revision.
- Product Docs revision is approved under the target project's process.
- Relevant UX and Design System references are included and their status is accurately represented.
- Unresolved blockers are explicit. Any resolved question has been incorporated into the applicable source and removed from the open list.
- No source-of-truth document was duplicated or silently changed.
