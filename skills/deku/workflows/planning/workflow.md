# Planning workflow

For new work, draft a plan. For status or resumed work, [reconcile first](#return). For closure or a Retrospective, see [Close](#close).

Follow [Check safety](../../methods/check.md#check-safety) before setup, checks or any assignment that could involve them, and on any reported incident.

## Switch from Feature

A switch authorizes planning only. Link any existing Feature from the plan and reuse applicable decisions and permissions. Before starting overlapping work, establish which step the Feature covers, if any.

## Draft a plan

Investigate the context and establish the destination. Ask only what blocks a useful draft. Share it early and refine it together. Test assumptions that could change the plan.

Keep one private `plan.md` in the Planning workspace. Give each step a purpose, expected outcome, context and recommended approach. Decisions, investigations, prototypes and manual actions can stand alone. Subdivide as needed and track dependencies across branches.

Publish to a repository or issue tracker only on request. Omit private material, including paths and links.

**Plan only:** Deliver the saved plan and stop, regardless of size.

## Coordinate an Epic

Create an Epic only when the user wants ongoing coordination across Features. Choose a permanent `epic-` name unused among active and archived workspaces. If converting a saved plan, rename its workspace, update references and continue from existing decisions.

Identify the Epic, destination, scope, repositories and recognizable planned Features in the overview, including unstarted work. Distinguish proposals from agreed outcomes.

[Check connections](../../shared/coordination.md#discover-connections) when creating or resuming an Epic and when work joins or moves.

## Work through the plan

Recommend the next step. Start only what the user authorizes, including independent steps in parallel. A pause keeps the plan available.

Investigate alternatives, resolve decisions with the user and incorporate manual results.

For implementation, [search overviews](../../SKILL.md#find-or-start-a-pipeline) if entry missed this outcome or its repositories. Resume the matching [Feature](../feature/workflow.md) or start one. Use fresh context if yours includes unrelated branches. Supply the step, relevant references, Epic connections and applicable permissions.

After each result, revisit dependent steps. [Act on discoveries](../../shared/coordination.md#act-on-discoveries) that affect other work or agreed scope.

Keep the Epic unless the destination changes. Then recommend revising or replacing it based on how much work still applies. Preserve superseded decisions, record their replacements and explain effects on completed and active work. Redirection alone does not cancel Features.

## Return

For a specific step, reconcile only what affects it. Compare the plan and decisions with progress and linked Feature outcomes. Identify discoveries, invalid assumptions and unresolved dependencies. [Account for evidence](../../shared/recovery.md#account-for-evidence) for checks and reviews. Explain changes and recommend the next step.

For status, leave the plan and connections unchanged. [Answer and stop](../../shared/recovery.md#status-only). Otherwise apply discoveries and continue only as requested and authorized.

## Close

Recommend closure when the Epic's outcome appears achieved or the user discontinues the effort. Explain remaining coordination needs and ask before [closing Planning](../../shared/closure.md). Leave linked Features independent.

Outside closure, [start or resume a requested Retrospective](../../shared/retrospective.md).