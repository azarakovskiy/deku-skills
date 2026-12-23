# Observe the Git host

Find each assigned PR on the Git host. Check the source and target repositories and branches, head and current target revision. Identify open drafts, published PRs, closed unmerged PRs and confirmed merges. For a merge, capture the host's merge record and resulting revision. Report missing, ambiguous or inaccessible state.

For open PRs, check whether they can merge cleanly, independently of CI. Distinguish conflicts from unknown mergeability. Compare required checks with actual results. Identify failed, pending, missing and stale checks. For a CI merge commit, establish which head and target it combined.

Inspect review requests, comments and automated findings for unresolved problems. Investigate failures enough to make them actionable. Save and return a concise report with exact revisions, outcomes, evidence links and gaps under the [workspace rules](../shared/workspace.md). Leave the PR and branches unchanged.
