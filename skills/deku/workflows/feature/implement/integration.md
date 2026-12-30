# Confirm integration

Inspect the actual source change, expected artifact and evidence from the assigned checks. Recover missing work or return the ticket to the implementer.

## Assign a fresh integrator

Run one integration at a time into each target. Independent targets can progress together. For each integration or PR branch construction, [prepare an assignment](assignments.md) with the exact source changes, current target and intended base. Give it to a [fresh integrator](../../../shared/workspace.md#who-can-take-an-assignment) with [Integrate the change](../../../methods/integrate.md). Leave publication and merge of the PR to the user.

## Check the result yourself

Inspect what reached the target, including conflict resolutions and earlier work. For each repository and PR, record the branches, source revisions, starting and resulting target revisions, checks and unresolved problems.

Confirm the combined behavior against evidence from the clean resulting revisions. Where changes depend on one another across repositories, verify that exact combination together. Leave missing, incompatible or unverified prerequisites pending.

Only you mark a ticket integrated after confirming the result. If a target changes, recheck affected dependencies before relying on them.
