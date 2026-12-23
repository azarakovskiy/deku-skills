# Delegate Git host observation

At each checkpoint with permitted Git host access, delegate a read-only snapshot of the assigned PRs to a native subagent, even when their links are missing. Give it the [observation method](../../../methods/observe-pr.md), host access, [workspace rules](../../../shared/workspace.md), relevant PR plan, repositories, expected revisions, required checks and known PR links.

If access is unavailable, restore it within permission or report the gap. Continue authorized local work without polling.
