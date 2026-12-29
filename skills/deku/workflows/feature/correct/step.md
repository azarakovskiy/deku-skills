# Resolve findings and renew evidence

## Assess each finding

Check each independent and automated finding against the evidence. Delegate investigation if useful, but decide yourself. Record the finding, your response and why you accepted or rejected it.

If a fix would change the agreed design, [reopen the affected decisions](../implement/changes.md#the-design-changes) with the user.

[Dispatch related fixes together](../implement/step.md#dispatch-ready-work) to a native implementer separate from the independent reviewers. Include in-scope fixes for failed checks, routine conflicts and unclear wording with unchanged meaning. Give the implementer the original findings and evidence and have them fix the causes. Record and report what changed and why. Work within scope and permission needs no further approval.

Wait for all related fixes before checking again unless you need an answer to proceed or the project requires an earlier check. [Confirm integration](../implement/integration.md) on the intended local target before formal rechecks.

[Renew affected evidence](#renew-affected-evidence) on the integrated revisions. Recheck each fix against the original finding before resolving it. Close it yourself when the evidence is conclusive. Return a narrow unresolved question to the original reviewer. Use a fresh reviewer for broad changes or when you need independent reassessment.

If the same problem remains or progress stalls, pause that part of the work. Say what you tried, then [explain the finding and ask for a decision](../implement/changes.md#explain-the-finding).

## Renew affected evidence

Before formal rechecks or when a head, target branch, target revision or shared input changes, [account for evidence](../../../shared/recovery.md#account-for-evidence) across related PRs. Reuse the assessment from recovery if the inputs still match.

Return to [Check and review](../workflow.md#check-and-review) on the current revisions and inputs, including affected interactions. Reuse valid results. Repeat only affected checks and review questions. Pick up missing required checks and [review questions](../review/step.md).
