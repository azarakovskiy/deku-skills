# Feature workflow

Read each step and its original inputs when you reach it. A PR includes a merge request.

For status or a return to active work, [reconcile the plan](recovery.md#reconcile-the-plan) first. [Continue](recovery.md#continue-on-request) only on request, within current permission.

For an explicit stop or a Retrospective, see [Closure and Retrospective](#closure-and-retrospective). A pause or interruption leaves the pipeline open without cleanup.

Before you set up or run a check, follow [Check safety](../../methods/check.md#check-safety). Give this instruction to every delegate who might run one.

Tell the user promptly about access incidents, even blocked attempts. Explain what happened and what’s unknown without sharing sensitive details. Report reruns separately.

At any stage, if a discovery could affect other Features or the wider plan, [assess it immediately](../../shared/coordination.md#act-on-discoveries), before investigating other branches.

## Design

For a new change, [check for connections](../../shared/coordination.md#discover-connections) if the user or overview matches suggest an Epic or dependency. If the Feature exists, [recover it](recovery.md) instead.

[Consider staged delivery](#consider-staged-delivery) before creating a private workspace. If continuing in Feature, create the workspace, [link any agreed connections](../../shared/coordination.md#link-the-work) and [check shared context](../../shared/coordination.md#check-shared-context) for linked work before starting [Design](design/step.md). If the user agrees no change is needed, [start early closure](close/step.md).

Otherwise, agree on one Specification and record any separate execution permission. Recommend [a fresh session](../../shared/handoff.md) for planning so the Specification can replace the exploratory discussion. Stop here with nothing running.

### Consider staged delivery

Recommend Planning if independently useful outcomes would benefit from staged delivery or an early result could change later work. One coherent change can span many PRs, repositories or sessions.

Explain why, sketch the first steps and wait. Only if the user accepts, [switch to Planning](../planning/workflow.md#switch-from-feature). Otherwise continue in Feature.

## Plan

When the user continues, [plan the whole change](plan/step.md). Agree on the PR plan separately from permission to execute it. The user can stop with an agreed plan and nothing running.

## Implement

[Coordinate authorized assignments](implement/step.md) through confirmed integration. Run project-required checks and those needed to decide what to do next, confirm integration or start dependent work.

As each PR becomes complete, compare its full diff and base with the plan. Report what integrated and which checks ran. Verification follows.

## Verify each complete PR

Check [permission](plan/permission.md). From a clean checkout, record the exact integrated head, target branch and target revision. Unless already published, [open or update the draft](open-pr/step.md) as soon as the change is complete and permission allows, without waiting for verification or related PRs.

### Check and review

Identify which results still apply. Assign remaining [checks](check/step.md) from the [verification plan](plan/step.md#plan-verification) and outstanding [independent review](review/step.md) in parallel where possible. Give each agent its scope, exact revisions, relevant evidence and access to the complete change and original inputs, including the PR plan.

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
