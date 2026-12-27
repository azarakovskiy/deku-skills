# Publish the review

Before asking for authorization, explain each missing in-scope review and its consequences. Wait for the result or the user's explicit waiver of that review. Agreed exclusions need no waiver. A waiver does not establish coverage, make stale conclusions current or override repository requirements.

> Show exactly what would be submitted on each PR, including pending comments and the verdict. Publish only what the user explicitly authorizes. If submission would also publish unapproved comments, stop and resolve that with the user first.

Use the [Discussion proposal](../discuss/step.md) with **Approve**, **Comment** or **Request changes** for each review. Bind the approved version and subset to durable, readable originals of the exact text, PRs, inline locations and verdicts shown and the user's scoped reply. Save exact private copies if needed. If you cannot recover the proposal or reply, show the proposal again and get fresh authorization. A waiver and authorization can come in one reply; neither implies the other. Agreement with a finding or permission to edit a pending review does not authorize submission.

## Preflight each submission

Start or resume submission only at the user's request to publish. Status and review follow-up neither claim publication nor write to the host.

Take one exclusive local claim for the selected pipeline before preflight. Use an atomic operation shared by all continuations, such as `mkdir` of the same `publication.claim` directory in the workspace. Record the owner's continuation ID. Hold and report why if the owner is active or unknown or you cannot claim exclusively. Reclaim only when the prior owner cannot send again and recovery itself is exclusive. The owner releases the claim when done sending and all attempts are durably resolved or recorded as unresolved.

While holding the claim, [reconcile the stack](../recovery.md#reconcile-the-stack) immediately before each submission. Check authorization against current revisions, inline locations, account, audience, repository requirements, coverage and what the operation would send together. Before rebuilding the proposal, hold stale conclusions and [renew affected review](../recovery.md#renew-affected-review). If a publication input changed, rebuild the affected proposal in [Discussion](../discuss/step.md) with the current Review handoff and get fresh authorization. Retain unaffected authorization only for items that pass every gate and can be sent separately.

If the operation would send pending content, [inspect the full bundle](pending.md#inspect-the-bundle). Bind the write to the approved content, PR, verdict, reviewed revisions and inline anchors. Use an explicit payload isolated from mutable pending content with fixed revisions and anchors, or a host operation that enforces the inspected version, content, revisions and anchors at submission. An earlier read or draft ID cannot bind a mutable bundle. If access or host capabilities cannot establish that binding, hold and explain why. Let the user act directly, or show a supported exact operation that cannot publish withheld material and get separate authorization for it. Apply the same preflight to that operation.

## Submit and confirm

Send only separable items that pass preflight and were never attempted or are proven not accepted. Skip confirmed posts and hold unresolved attempts, even if no review is visible.

Before each submission call, save an unresolved attempt in the private workspace: a unique attempt ID, scoped authorization, proposal version, exact operation and content or a private link to it, PR, reviewed revisions and any available host correlation reference. Link any reference returned by the host to that attempt.

Read back the host review and compare the verdict, text and inline locations with the approved proposal. Resolve only on evidence of acceptance or definitive nonacceptance, and link confirmed outcomes. For an interrupted, partial, uncertain or differing result, [reconcile the submission](reconcile-submission.md). Bring the confirmed links and any unsent or unknown items to [follow-up or closure](../close/step.md).
