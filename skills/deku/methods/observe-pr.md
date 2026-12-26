# Observe the Git host

Use the checks that answer the current question:

- Find a PR even if its link is missing. Identify its source and target repositories and branches, head and current target revision as needed. Distinguish open drafts, published PRs, closed unmerged PRs and confirmed merges. For a merge, capture the host's merge record and resulting revision.
- For readiness, check whether the open PR can merge cleanly, independently of CI. Distinguish conflicts from unknown mergeability. Compare required checks with actual results. Identify failed, pending, missing and stale checks. For a CI merge commit, establish which head and target it combined. Look for unresolved problems in review requests, comments and automated findings.
- For an investigation, trace discrepancies or failures far enough to make them actionable.

Leave the PR and branches unchanged. Report missing, ambiguous or inaccessible evidence. Keep exact revisions, outcomes, evidence links and gaps under the [workspace rules](../shared/workspace.md).
