# Return a verified draft

After checks and reviews finish, take a fresh look at the draft and every PR it interacts with, immediately before you hand it back. Compare what you find with the plan and the evidence.

Use [Git host observation](../observe-pr/step.md) to take this snapshot with permitted access, even if another gap already prevents verification. If you cannot take it, report the gap and leave the draft unverified.

Confirm all of the following before calling the draft verified:

- The planned PR is open and still a draft. It can merge cleanly. Passing CI alone doesn't establish this.
- Each observed head, target branch and current target revision matches the corresponding Candidate. The interaction checks and reviews cover that exact combination of revisions.
- Required checks passed. Independent review covered both the Specification and the project's standards, with separate reviewers where needed. All findings are resolved. The evidence covers the agreed behavior.

If any condition fails or is unknown, name the specific blocker and what would resolve it. If a revision, target branch or shared input changed, [reassess coverage](../correct/step.md#renew-affected-evidence). Keep the result unverified until current evidence establishes every condition.

In your reply:

- Explain briefly what changed, where responsibilities live, which decisions you made, what needed correction and what uncertainty remains.
- Link the draft and the [verification record](../../../shared/workspace.md#verification). For instruction changes, include the final wording and before-and-after exchanges.
- Give the user a short way to try the change and explain what to expect.

Leave publication for human review and merge to the user. Save the state and next action so the user can close the conversation without anyone monitoring the PR. Keep the pipeline open for human review.
