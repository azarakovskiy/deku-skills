# Return a verified draft

After checks and reviews finish, [delegate a fresh Git host observation](../observe-pr/step.md) of this draft and every interacting PR immediately before handoff. Compare the report with the plan and evidence. Confirm all of the following:

- The planned PR is open and still a draft. It can merge cleanly. Passing CI alone doesn't establish this.
- Each observed head, target branch and current target revision matches the corresponding Candidate. The interaction checks and reviews cover that exact combination of revisions.
- Required checks passed. Both independent reviews are complete. All findings are resolved. The evidence covers the agreed behavior.

If any condition fails or is unknown, name the specific blocker and what would resolve it. If any head or target moved, [reassess coverage](../correct/step.md#renew-affected-evidence). Keep the result unverified until current evidence establishes every condition.

In your reply:

- Explain briefly what changed, where responsibilities live, which decisions you made, what needed correction and what uncertainty remains.
- Link the draft and the evidence. Give direct links or one linked record leading to the checks, both reviews and finding dispositions. For instruction changes, include the final wording and before-and-after exchanges.
- Give the user a short way to try the change and explain what to expect.

Leave publication for human review and merge to the user. Save the state and next action so the user can close the conversation without anyone monitoring the PR. Keep the pipeline open for human review.
