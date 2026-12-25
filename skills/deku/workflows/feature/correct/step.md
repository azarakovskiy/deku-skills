# Resolve findings and renew evidence

## Assess each finding

Assess each independent and automated finding against the evidence. You can delegate investigation, but the decision is yours. Keep the finding, your response and the reason you accepted or rejected it.

Group related fixes. Wait until they're all in before you check again, unless you need the answer to move on or the project requires an earlier check.

[Delegate in-scope corrections](../implement/step.md) to native subagents, including failed checks, routine conflicts and clearer wording with unchanged meaning. Supply the original finding and evidence. Have them fix the cause. Record and report what changed and why without waiting for approval.

If a correction would change the agreed design, [reopen the affected decisions](../implement/changes.md) with the user.

Check each fix against the original finding. A reply claiming a fix is not a recheck.

Close a finding yourself when the evidence is conclusive. Return a narrow unresolved question to the original reviewer. Use a fresh reviewer for broad changes or when independent reassessment is needed.

If the same problem is still there or you're no longer making progress, pause that part of the work. Tell the user what you tried, what still goes wrong and what you need them to decide.

## Renew affected evidence

When the head, target branch, target revision or a shared input changes, trace the effects through related PRs and repositories. Identify which checks and review conclusions no longer apply. Keep superseded results and unresolved findings visible in the [verification record](../../../shared/workspace.md#verification).

Repeat only the affected [checks and reviews](../workflow.md#check-and-review) on the current revisions and inputs, including affected interactions.
