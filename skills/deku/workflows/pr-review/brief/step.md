# Brief the user and assess review depth

Reuse current [host observations](../../../methods/observe-pr.md) to pin each in-scope PR's head, target branch and target revision. [Record](../../../shared/workspace.md#verification) the exact combination assessed and link the observations. Report missing evidence; an unpinned revision is not reviewed.

Use the briefing evidence for a lightweight smoke check. Inspect existing build and CI results and causes of failure, the main execution path, missing implementation or dependencies, incompatible PR changes and obvious mismatches with intended behavior. Use this evidence to assess whether deeper review would help, not as a fourth axis or proof of correctness. A failed check alone is not a reason to defer.

Show the smoke conclusions immediately, before dispatch or manual review. Recommend a depth with evidence and explain any fundamental blocker's effect. The user can override the recommendation:

- **Smoke check only.** If the change is fundamentally broken or substantially incomplete, pause deeper work. Discuss reporting blockers, waiting for fixes or proceeding anyway. Select no independent axes for smoke only.
- **Focused review.** Agree on what to review and what to leave out. Keep each applicable axis unless the user agrees to exclude it.
- **Full review.** For a healthy stack without an agreed limit, select Correctness, Specification and Standards without another approval step.

Give a briefing by default. Use relevant tickets, specifications, discussions and decisions to explain why the change is needed, how the affected functionality works now, what changes and how it works. Connect the PRs, dependencies, compatibility and deployment constraints. Suggest a reading order and where to focus. Separate observed facts from inferred intent and identify missing context.

Record the smoke evidence and conclusions, depth, selected axes and agreed exclusions of behavior or axes. Leave deeper review paused while the depth decision is open.

## Explore the change

Answer follow-up questions. On request, [walk through the change](walkthrough.md).
