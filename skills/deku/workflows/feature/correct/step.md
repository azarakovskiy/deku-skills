# Resolve findings and renew evidence

## Assess each finding

Assess each independent and automated finding against the evidence. You can delegate investigation, but the decision is yours. Keep the finding, your response and the reason you accepted or rejected it.

[Delegate in-scope corrections](../implement/step.md) to native subagents, including failed checks, routine conflicts and clearer wording with unchanged meaning. Supply the original finding and evidence. Have them fix the cause. Record and report what changed and why without waiting for approval.

If a correction would change the agreed design, [reopen the affected decisions](../implement/changes.md) with the user.

Check each correction against the original finding. A reply claiming a fix is not a recheck. Close a finding yourself when the evidence is conclusive. Return a narrow unresolved question to the original reviewer. Use a fresh reviewer for broad changes or when independent reassessment is needed.

## Renew affected evidence

When the head, target branch, target revision or a shared input changes, trace the effects through related PRs and repositories. Identify which checks and review conclusions no longer apply. Preserve superseded results and explain why each reused result still applies.

Repeat only the affected [checks and reviews](../workflow.md#check-and-review) on the current revisions and inputs, including affected interactions. Link the new evidence to the results it replaces.

Continue while corrections make demonstrable progress. If progress stalls, for example because findings recur or fixes introduce regressions, show the user the evidence, what remains unresolved and the decision you need.
