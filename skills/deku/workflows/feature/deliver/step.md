# Return a verified draft

After checks and reviews, [check the Git host](../observe-pr/step.md) again immediately before handoff, even if another gap prevents verification. Use permitted reads to compare the draft and every PR it interacts with against the plan and evidence. If you can't get a fresh result, report the gap and leave the draft unverified.

Confirm all of the following before calling the draft verified:

- The planned PR is still an open draft and can merge cleanly.
- Each PR's head, target branch and target revision match those checked and reviewed. The interaction checks and reviews cover that exact combination of revisions.
- Required checks passed. Independent review covered [all three questions](../review/step.md#review-questions), with separate reviewers where needed. All findings are resolved. The evidence covers the agreed behavior.

If any condition fails or is unknown, name the specific blocker and what would resolve it. If a revision, target branch or shared input changed, [reassess coverage](../correct/step.md#renew-affected-evidence). Keep the result unverified until current evidence establishes every condition.

In your reply:

- Explain briefly what changed, where responsibilities live, which decisions you made, what needed correction and what uncertainty remains.
- Link the draft and the verification record. For instruction changes, include the final wording and before-and-after exchanges.
- Give the user a short way to try the change and explain what to expect.

Leave publication for human review and merge to the user. Save the state and next action so the user can close the conversation without anyone monitoring the PR. Keep the pipeline open for human review.
