# Publish the review

Keep [review isolation](../workflow.md#review-material) through preflight and confirmation. A separate trusted sender must bind the user's approval to the exact payload and revisions without interpreting review text. Never give the reader a write tool or forward its prose to an agent with one. If no such sender is available, show the proposal privately and leave posting to the user.

Before asking for authorization, explain each missing in-scope review and its consequences. Require its result or the user's explicit waiver before posting. Agreed exclusions need no waiver. A waiver leaves coverage gaps, stale conclusions and repository requirements unchanged.

> Show exactly what would be submitted on each PR, including pending comments and the verdict. Publish only what the user explicitly authorizes. If submission would also publish unapproved comments, stop and resolve that with the user first.

The user can authorize all or part of the [proposal](../discuss/proposal.md). Keep this decision separate from accepting a finding, editing a pending review or waiving a missing review. One reply can explicitly cover several decisions.

Link the approved version and selection to durable, readable originals of the exact text, PRs, inline locations and verdicts shown and the user's reply. Save exact private copies if needed. After edits or if either original is unavailable, show the affected proposal again and get fresh authorization.

## Preflight each submission

Only a request to publish starts or resumes submission. Before preflight, take an exclusive claim for this pipeline in one atomic operation shared by all sessions, including across hosts. Generate and record a unique owner ID when taking the claim.

Stop and explain if another owner is active, ownership is unclear or exclusivity is unavailable. Under the claim, confirm you can read and update the same current, durable authorization and submission records as every other owner. Stop if you can’t establish that.

Reclaim only when the prior owner can no longer send and recovery is exclusive. Only the owner releases the claim, once finished sending and after recording every outcome or unresolved attempt durably.

Under the claim, immediately before each submission:

1. [Reconcile the stack](../recovery.md#reconcile-the-stack). Check authorization against current revisions, inline locations, account, audience, repository requirements, coverage and everything the operation would send. [Inspect the full pending bundle](pending.md#inspect-the-bundle) if included.
2. If a publication input changed, [renew affected review](../recovery.md#renew-affected-review) before [rebuilding the affected proposal](../discuss/step.md) from the current handoff. Get fresh authorization for it and repeat preflight.
3. Proceed only with separable items that pass every check and were never attempted or proven not accepted. Hold any overlap with an unresolved attempt.

Bind the operation to the approved PR, content, verdict, reviewed revisions and inline anchors. Use a fixed, explicit payload isolated from mutable drafts or a host operation that enforces these values and the inspected version at submission. A prior read or draft ID alone cannot do this.

If access or host support falls short, stop and explain. Let the user act directly or show an exact supported alternative that excludes withheld content. Get separate authorization and repeat preflight for that alternative.

## Submit and confirm

Before each submission call, save an unresolved attempt in the private workspace: unique ID, scoped authorization, proposal version, exact operation and content or a private link to them, PR, reviewed revisions and any host correlation reference. Link any returned reference to the attempt.

Send the authorized text unchanged. Read back the verdict, text and inline locations and compare them with the proposal. Resolve only on evidence of acceptance or definitive nonacceptance. Link confirmed outcomes. For interrupted, partial, uncertain or differing results, [reconcile the submission](reconcile-submission.md). Take confirmed links and unsent or unknown items to [follow-up or closure](../close/step.md).
