# Recover Feature work

## Reconcile the plan

[Start from the checkpoint](../../shared/recovery.md#start-from-the-checkpoint). Compare the user's answers and conditions with the actual scope and work. Consult the current Specification and PR plan only as needed.

If the request or overview matches suggest a new connection, [check it](../../shared/coordination.md#discover-connections) and [link confirmed work](../../shared/coordination.md#link-the-work) on continuation. For linked work, including direct handoffs after Epic closure, [check shared context](../../shared/coordination.md#check-shared-context) before relying on earlier decisions.

Compare assignments and integration records with Git branches, revisions and working changes.

If work could have reached the Git host, [check host state](observe-pr/step.md) for every planned PR, including any missing from the records. Reuse current evidence and fill gaps with permitted reads. A head or target that differs from the record requires delegated investigation within permission, even if local Git matches the host.

For a status investigation, ask what the host evidence alone establishes. Explicitly leave local comparisons out of the assignment. [Record the assignment and link the original reply](../../shared/workspace.md#what-reached-each-agent).

[Account for evidence](../../shared/recovery.md#account-for-evidence). For status only, [answer and stop](../../shared/recovery.md#status-only).

## Continue on request

Continue design or planning from saved decisions without requiring execution permission. Resume execution only for unfinished work that [permission](plan/permission.md) still covers.

If a head, target branch, target revision or shared input changed, [renew affected evidence](correct/step.md#renew-affected-evidence) before relying on earlier results. Otherwise, resume unfinished verification at [Check and review](workflow.md#check-and-review) even when revisions match. An older review plan alone leaves verified or already handed-back work settled.
