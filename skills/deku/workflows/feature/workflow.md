# Feature workflow

Read each step and its original inputs when you reach it. A PR includes a merge request.

For status or a return to active work, [reconcile the plan](recovery.md#reconcile-the-plan) first. [Continue](recovery.md#continue-on-request) only on request, within current permission.

For an explicit stop or a Retrospective, see [Closure and Retrospective](#closure-and-retrospective). A pause or interruption leaves the pipeline open without cleanup.

Follow [Check safety](../../methods/check.md#check-safety) before setup, checks or any assignment that could involve them, and on any reported incident.

If a finding could affect another Feature or an existing plan, [assess it immediately](../../shared/coordination.md#act-on-discoveries) before opening other branches.

## Design

For a new change, [check connections](../../shared/coordination.md#discover-connections) if the request or overviews suggest an Epic or dependency. [Reconsider the route](../../SKILL.md#reconsider-a-feature). If staying in Feature, create a private workspace and start [Design](design/step.md). If the user agrees no change is needed, [start early closure](close/step.md).

Otherwise, agree on one Specification and record any separate execution permission. Recommend [a fresh session](../../shared/handoff.md) for planning so the Specification can replace the exploratory discussion. Stop here with nothing running.

## Plan

When the user continues, [plan the whole change](plan/step.md). Agree on the PR plan separately from permission to execute it. The user can stop with an agreed plan and nothing running.

## Implement

[Coordinate authorized assignments](implement/step.md) through confirmed integration. Run project-required checks and those needed to decide what to do next, confirm integration or start dependent work.

As each PR becomes complete, compare its full diff and base with the plan. Report what integrated and which checks ran. Verification follows.

## Verify each complete PR

Check [permission](plan/permission.md). From a clean checkout, record the exact integrated head, target branch and target revision. Unless already published, [open or update the draft](open-pr/step.md) as soon as the change is complete and permission allows, without waiting for verification or related PRs.

### Check and review

Identify which results still apply. Arrange outstanding [independent review](review/step.md) and run or assign remaining [checks](check/step.md) from the [verification plan](plan/step.md#plan-verification) in parallel where possible. Give each agent its scope, exact revisions, relevant evidence and access to the complete change and original inputs, including the PR plan.

For behavior spanning PRs or repositories, check and review their interactions on the exact combination of integrated revisions. Keep that work pending until all are available.

[Resolve findings and renew evidence](correct/step.md) when problems arise, revisions move or shared inputs change.

### Return the result

- For requested corrections to a published PR, update that PR and its [description](open-pr/step.md#describe-the-pr) within permission. Keep it published. Report corrections and gaps. Link the PR and the record of current checks, reviews and findings.
- Otherwise, [refresh the draft and description](open-pr/step.md) after material corrections. Follow [draft handoff](deliver/step.md) whether verification passed or not.

## Human review

[Reconcile the plan](recovery.md#reconcile-the-plan) if the earlier result is missing or stale. On request, [make corrections](correct/step.md) within permission and renew affected verification. The user publishes and merges the PRs.

## Closure and Retrospective

[Close the pipeline](close/step.md) once the host confirms every planned merge or the user explicitly ends work early.

For a Retrospective during closure, [resume closure](../../shared/closure.md#would-a-retrospective-help). Otherwise [run the Retrospective](../../shared/retrospective.md).
