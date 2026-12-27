# Feature workflow

Start at the applicable step without Build. Read each step when you reach it. Use the original inputs and guidance it calls for. A PR includes a merge request on the user's Git host.

At any step, an explicit request to end the pipeline goes to [closure](#closure-and-retrospective). A pause or interruption leaves it open without cleanup.

For a request to start or resume a Retrospective, go to [Closure and Retrospective](#closure-and-retrospective). For status or a return to active work, [reconcile the Feature plan](recovery.md#reconcile-the-plan) first. For status only, answer and stop. On request, [continue](recovery.md#continue-on-request) from the saved decisions and current permission.

## Design

Start new work with [Design](design/step.md). If the user agrees no change is needed, [start early closure](close/step.md). Otherwise finish with one agreed Specification and a record of any separate execution permission.

At agreement, follow [Session handoff](../../shared/handoff.md) to recommend a fresh session for planning. The agreed Specification replaces the exploratory discussion and leaves more room for orchestration. End design with nothing running. Do not start implementation.

## Plan

When the user continues here or returns after design, [plan the whole change](plan/step.md). Establish the PR plan and execution permission separately. The user can stop with an agreed plan and nothing running.

## Implement

[Coordinate authorized assignments](implement/step.md) through confirmed integration. While the work is underway, run the checks you need to decide what to do next, confirm integration or let dependent work start. Run any checks the project requires along the way.

As each PR's change becomes complete, check its full diff and base against the plan. Report what integrated and which checks ran. Integration alone does not verify a PR.

## Verify each complete PR

Check [permission](plan/permission.md) for the work. Pin this PR's clean Candidate revision: the exact integrated head, target branch and exact target revision. Unless already published, [open or update its draft](open-pr/step.md) as soon as the change is complete and permission allows, without waiting for verification or related PRs.

### Check and review

Once the PR is complete, see which results still hold for the integrated change. Run the remaining checks and reviews in parallel where you can.

Assign [checks](check/step.md) from the [verification plan](plan/step.md#plan-verification) and reconcile the required coverage for [independent review](review/step.md). Keep the complete change and originals available. Give each agent its assigned scope, exact revisions, pertinent evidence and readable paths to its inputs, including the relevant original PR plan and [workspace guidance](../../shared/workspace.md).

Where behavior spans PRs or repositories, also check and review their interactions on the exact combination of integrated revisions. Keep that coverage pending until the combination is available.

[Resolve findings and renew evidence](correct/step.md) when problems arise, revisions move or shared inputs change.

### Return the result

- After requested changes to a published PR, keep it published. Don't convert it to a draft or create a replacement. Update that PR and its [description](open-pr/step.md#describe-the-pr) within permission. In your reply, report the corrections and remaining gaps. Link the PR and the record of current checks, reviews and findings.
- Otherwise, [refresh the draft and description](open-pr/step.md) after material corrections. Follow [draft handoff](deliver/step.md) for both verified and unverified outcomes.

## Human review

Use the whole-plan reconciliation from Feature recovery. [Reconcile again](recovery.md#reconcile-the-plan) only if it is missing or stale. On request, [address review changes](correct/step.md) within permission and renew affected verification. Never publish or merge on the user's behalf.

Pending and closed unmerged PRs keep the pipeline open. Proceed to normal closure only when the Git host confirms every planned merge.

## Closure and Retrospective

[Close the pipeline](close/step.md) after confirmed merges or an explicit early end. Closure includes one optional Retrospective, preservation and cleanup by agreement.

To start or resume a chosen Retrospective, follow [Retrospective](../../shared/retrospective.md). It handles the fresh-session handoff and returns a closing pipeline to preservation. A Retrospective alone doesn't end or reopen a pipeline.
