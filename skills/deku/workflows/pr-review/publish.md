# Publish the review

Before asking for a decision, explain each missing in-scope review and what the gap means. Posting requires the result or the user's explicit waiver of that review. Agreed exclusions need no waiver. A waiver does not establish coverage, make stale conclusions current or override repository requirements.

> Show exactly what would be submitted on each PR, including pending comments and the verdict. Publish only what the user explicitly authorizes. If submission would also publish unapproved comments, stop and resolve that with the user first.

Use the proposal from [Discussion](discuss.md), with **Approve**, **Comment** or **Request changes** for each review. When recording authorization, bind the approved version and subset to durable, readable originals of the exact proposal shown (text, PR destinations, inline locations and verdicts) and the user's scoped reply. Save a private exact copy when there is no durable original. If the exact proposal or reply cannot be recovered, show the proposal again and get fresh authorization before attempting submission. A waiver and publication permission can come in the same reply, but neither implies the other. Agreement with a finding or permission to edit pending work does not authorize submission.

## Preflight each submission

Only start or resume submissions at the user's request to publish. Status and review follow-up neither claim publication nor write to the host.

Before preflight, take one exclusive local publication claim for the selected pipeline. Use an atomic operation shared by all continuations, such as creating the same `publication.claim` directory in the workspace with `mkdir`. Record the owner's continuation ID. If an owner is active or unknown, or you cannot claim exclusively, hold and report why. Reclaim only when the prior owner cannot send again and recovery itself is exclusive. The owner releases the claim when done sending and all attempts are durably resolved or recorded as unresolved.

While holding the claim, [reconcile the stack](recovery.md#reconcile-the-stack), including every unresolved attempt, before deciding what can be sent. Do this immediately before each submission. Check the authorization against current revisions, inline locations, account, audience, repository requirements, coverage and what the operation would send together. If a changed input invalidates review evidence, hold affected conclusions and [renew the affected review](continue.md#renew-affected-review) before rebuilding the proposal. This includes conclusions on unchanged PRs that depend on the changed input. If a publication input changed, rebuild the affected proposal in [Discussion](discuss.md) using the current Review handoff and obtain fresh authorization. Keep unaffected authorization only for items that still meet the gates and can be sent separately.

Bind the write to the exact approved content, destination, verdict, reviewed revisions and inline anchors. Use an explicit payload isolated from mutable pending material with fixed revisions and anchors, or a host operation that enforces the inspected version and content, revisions and anchors at submission. For a pending review, use [Pending review](pending.md). A preflight read is not a lock: a draft ID alone cannot bind a mutable bundle. If access or host capabilities cannot establish the binding, hold the submission and explain the limitation. Let the user act directly, or present a supported exact operation that cannot publish withheld material and get separate authorization for it.

## Submit and confirm

Skip confirmed posts. Hold unresolved attempts, even if a later read shows no review. Proceed only for items that were never attempted or whose prior attempts are definitively known not to have been accepted, subject to current preflight and separability.

Before each host call, save an unresolved attempt in the private workspace. Record a unique attempt ID, the scoped authorization and proposal version, the exact operation and content or private link, the PR and reviewed revisions, and any host correlation reference available. Send only after the record is saved. Link any reference the host returns to that attempt.

Read back the host review and compare the actual verdict, text and inline locations with the authorized proposal. Resolve the attempt only with evidence of acceptance or definitive nonacceptance; link confirmed outcomes and never post them twice. For an interrupted, partial, uncertain or differing outcome, [reconcile the submission](reconcile-submission.md). Report what posted and what remains unsent or unknown before [offering follow-up or closure](close.md).
