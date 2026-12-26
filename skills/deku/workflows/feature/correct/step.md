# Resolve findings and renew evidence

## Assess each finding

Assess each independent and automated finding against the evidence. You can delegate investigation, but the decision is yours. Keep the finding, your response and the reason you accepted or rejected it.

Group related fixes. Wait until they're all in before you check again, unless you need the answer to move on or the project requires an earlier check.

If a correction would change the agreed design, [reopen the affected decisions](../implement/changes.md#the-design-changes) with the user.

[Assign the in-scope batch](../implement/step.md) to a native implementer who does not independently review the change. This includes failed checks, routine conflicts and clearer wording with unchanged meaning. Give the implementer the original findings and evidence and have them fix the causes. Record and report what changed and why without waiting for approval.

[Confirm integration](../implement/integration.md) on the intended local target before formal rechecks. Before you assign or run those checks, compare each prior check's inputs from its original evidence with the inputs on the integrated revision. In the [verification record](../../../shared/workspace.md#verification), link and explain each passing result you can reuse because its relevant inputs are unchanged and it still meets project requirements. Assign or run only the remaining checks.

Check each fix against the original finding. A reply claiming a fix is not a recheck.

Close a finding yourself when the evidence is conclusive. Return a narrow unresolved question to the original reviewer. Use a fresh reviewer for broad changes or when independent reassessment is needed.

If the same problem is still there or you're no longer making progress, pause that part of the work. Say what you tried, then [explain the finding and ask for a decision](../implement/changes.md#explain-the-finding).

## Renew affected evidence

When the head, target branch, target revision or a shared input changes, trace the effects through related PRs and repositories. Identify which checks and review conclusions no longer apply. Keep superseded results and unresolved findings visible in the [verification record](../../../shared/workspace.md#verification).

Repeat only the affected [checks and reviews](../workflow.md#check-and-review) on the current revisions and inputs, including affected interactions.
