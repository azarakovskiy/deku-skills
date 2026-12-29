# Planning workflow

For a new request, [draft a plan](#draft-a-plan). For status or a return to active work, [reconcile the plan](#return) first. For closure or a Retrospective, see [Close](#close).

Follow [Check safety](../../methods/check.md#check-safety) before setup, checks or any assignment that could involve them, and on any reported incident.

## Switch from Feature

On acceptance, start or resume Planning. Keep any existing Feature and its decisions. Reference it from the plan. Establish which step it covers, if any, before starting overlapping work. Reuse applicable decisions and only the permissions that still cover the work. Acceptance alone authorizes planning, not ongoing coordination or implementation.

## Draft a plan

Use a private [Planning workspace](../../shared/workspace.md). Publish a plan in a repository or issue tracker only on request. Share only material suitable for that audience. Omit private records, paths and links.

Investigate the available context and establish the destination. Ask only what blocks a useful draft. Share it early and refine it together. Challenge assumptions and investigate questions when the answers would change the plan.

Keep one `plan.md`. Give each step a purpose, expected outcome, enough context to proceed and a recommended approach. A decision, investigation, prototype or manual action can be a step in its own right. Subdivide steps as needed and track dependencies across branches.

**Plan only:** Save the plan, deliver it and stop, regardless of size. The user can finish with an answer and nothing built.

## Coordinate an Epic

Create an Epic only when the user wants ongoing coordination across Features. If they ask later, convert the saved Planning workspace in place. Keep the plan and decisions without repeating the interview.

Choose a short `epic-` name unused among active and archived workspaces. Keep it through reorganization and archiving. Never reuse it. On conversion, rename the workspace and update references to its old path. In the Planning overview, identify the Epic, its destination, scope, repositories and recognizable planned Features, including unstarted ones. Keep agreed outcomes distinct from proposals.

[Discover connections](../../shared/coordination.md#discover-connections) for existing work and [link the work](../../shared/coordination.md#link-the-work) as Features join or move.

## Work through the plan

Recommend the next useful step. Start only authorized work. The user can choose another step or pursue independent steps in parallel. A pause leaves the plan available without cleanup.

Investigate questions, compare alternatives and resolve decisions with the user. For manual steps, incorporate the user's results.

For implementation, use a fresh Feature context if yours includes unrelated branches. Supply the selected step, relevant references, any Epic connection and applicable permissions. If entry did not cover this outcome and its repositories, repeat the [overview search](../../SKILL.md#find-or-start-a-pipeline) first. Resume a matching [Feature](../feature/workflow.md) or start a new one. Feature owns its Specification, PR plan and execution permissions.

After each result, revisit dependent steps and [act on discoveries](../../shared/coordination.md#act-on-discoveries), including changes to agreed work or its authorization.

Keep the Epic while the destination holds. If the destination changes, recommend revising the Epic or starting another based on how much work still applies. Explain effects on completed and active work. Preserve earlier decisions and record what supersedes them. Redirection does not cancel active Features.

## Return

[Start from the checkpoint](../../shared/recovery.md#start-from-the-checkpoint). For a specific step, limit reconciliation to what affects it. Compare the saved plan and decisions with actual progress, including [linked Feature outcomes](../../shared/coordination.md#link-the-work). Identify discoveries, invalidated assumptions and unresolved dependencies. [Account for evidence](../../shared/recovery.md#account-for-evidence) where checks or reviews apply. Explain what changed and recommend the next useful step.

For status only, leave the plan and connections unchanged. [Answer and stop](../../shared/recovery.md#status-only). Otherwise apply discoveries and continue only as requested, within current permission.

## Close

Recommend closure when the Epic's outcome appears achieved or the user discontinues the effort. Explain remaining coordination needs and ask before closing. End only Planning's assignments. Linked Features stay independent.

[Finish closure](../../shared/closure.md), including the optional Retrospective. Preserve `plan.md`. For an Epic, complete the [handoff](../../shared/coordination.md#hand-off-before-archiving) as part of archive agreement and verification, before cleanup.

For a Retrospective outside closure, [start or resume it](../../shared/retrospective.md).