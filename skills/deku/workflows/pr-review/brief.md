# Brief the user and assess review depth

Use [Observe the Git host](../../methods/observe-pr.md) to pin each in-scope PR's head, target branch and target revision. Record the exact combination assessed and link the observations in the [workspace](../../shared/workspace.md#verification). Reuse current observations. Say when a pin or other evidence is unavailable; don't treat an unpinned revision as reviewed.

Use the briefing evidence for a lightweight, read-only smoke check before starting independent reviews. Check existing build and CI results and why they failed, the main execution path, missing implementation or dependencies, incompatible changes across PRs and obvious mismatches with intended behavior. Judge whether deeper review would help. A failed check alone is not a reason to defer. This is not a fourth review axis or proof of correctness.

Show the smoke conclusions as soon as you have them, before dispatch or manual review. Give the evidence and explain any fundamental blocker and its effect. Recommend a depth; the user can override it:

- **Smoke check only.** If the change is fundamentally broken or substantially incomplete, pause deeper work. Discuss reporting blockers, waiting for fixes or proceeding anyway. If the user chooses smoke only, select no independent axes.
- **Focused review.** Agree on the concerns or parts to review and what to leave out. Keep each applicable axis unless the user agrees to exclude it. Narrowing the behavior does not by itself exclude an axis.
- **Full review.** For a healthy stack without an agreed limitation, select Correctness, Specification and Standards without another approval step.

Give a briefing by default. Use relevant tickets, specifications, discussions and decisions to explain why the change is needed, how the affected functionality works now, what changes and how it works. Connect the PRs, dependencies, compatibility and deployment constraints. Suggest a reading order and where to focus. Separate observed facts from inferred intent and say what context is missing.

Record the smoke evidence and conclusions, selected depth and axes, and agreed exclusions of behavior or axes. Use these choices for assignments, coverage and the Discussion handoff. If depth still needs a decision, leave deeper review paused.

## Explore the change

Answer follow-up questions as the selected review proceeds. If the user asks for a guided walkthrough, follow [Walk through the change](walkthrough.md).
