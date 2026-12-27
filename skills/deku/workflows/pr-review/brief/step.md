# Brief the user and assess review depth

Reuse current [host observations](../../../methods/observe-pr.md) to pin each in-scope PR's head, target branch and target revision. Record the exact combination and link the observations. Report gaps and hold work that needs a missing revision.

Use the briefing evidence for a quick, read-only smoke check. Inspect build and CI results and why checks failed. Trace the main path. Look for missing code or dependencies, incompatible changes across PRs and obvious mismatches with intent.

Share the results immediately, before manual or independent review. Explain any fundamental blocker and its effect. Recommend a depth based on whether deeper review would help. A failed check alone needn't stop review. The user can override your recommendation.

- **Smoke only.** For a fundamentally broken or substantially incomplete change, pause deeper review. Discuss reporting only the blockers, waiting for fixes or proceeding anyway.
- **Focused.** Agree on what to cover and leave out before narrowing. Keep each applicable axis unless the user agrees to exclude it.
- **Full.** For a healthy stack without agreed limits, select Correctness, Specification and Standards without asking again.

Record the smoke evidence and conclusions, depth, selected axes and agreed exclusions. Keep deeper review paused while the choice is open.

Brief the user by default. Use relevant tickets, specifications, discussions and decisions to explain the need, current behavior, what changes and how it works. Connect the PRs, dependencies, compatibility and deployment constraints. Separate facts from inferred intent and flag missing context. Suggest a reading order and where to focus.

Answer follow-up questions. On request, [walk through the change](walkthrough.md).
