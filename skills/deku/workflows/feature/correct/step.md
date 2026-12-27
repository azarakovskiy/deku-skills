# Resolve findings and renew evidence

## Assess each finding

Assess each independent and automated finding against the evidence. You can delegate investigation, but the decision is yours. Keep the finding, your response and the reason you accepted or rejected it.

Group related fixes. Wait until they're all in before you check again, unless you need the answer to move on or the project requires an earlier check.

If a correction would change the agreed design, [reopen the affected decisions](../implement/changes.md#the-design-changes) with the user.

[Assign the in-scope batch](../implement/step.md) to a native implementer who does not independently review the change. This includes failed checks, routine conflicts and clearer wording with unchanged meaning. Give the implementer the original findings and evidence and have them fix the causes. Record and report what changed and why without waiting for approval.

[Confirm integration](../implement/integration.md) on the intended local target before formal rechecks. [Renew affected evidence](#renew-affected-evidence) on the integrated revisions before resolving findings.

Check each fix against the original finding. A reply claiming a fix is not a recheck.

Close a finding yourself when the evidence is conclusive. Return a narrow unresolved question to the original reviewer. Use a fresh reviewer for broad changes or when independent reassessment is needed.

If the same problem is still there or you're no longer making progress, pause that part of the work. Say what you tried, then [explain the finding and ask for a decision](../implement/changes.md#explain-the-finding).

## Renew affected evidence

Before formal rechecks, or when a head, target branch, target revision or shared input changes, [assess evidence coverage](../../../methods/assess-evidence.md) across the related PRs. Reuse an assessment from recovery if it still matches the current inputs.

Return to [Check and review](../workflow.md#check-and-review) on the current revisions and inputs, including affected interactions. Reuse valid results. Repeat only affected checks and review questions, and pick up missing required checks and [review questions](../review/step.md).
