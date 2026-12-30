# Pending review

## Inspect the bundle

Confirm the user owns the pending review on this PR. Inspect the full text, inline locations and everything the host would submit together. If ownership differs or you can't complete these checks, leave the review untouched and explain why.

Reuse pending comments that cover a finding. Discuss duplicates and questionable or unsafe details privately. Preserve the user's wording unless they request edits. For submission, use [Publication](step.md).

## Change the pending review

Use the [separate sender](step.md#publish-the-review) for edits too. If unavailable, leave the pending review untouched.

1. Inspect the bundle before proposing a change. Use the [drafting rules](../discuss/proposal.md#write-for-each-pr) for additions and edits. Show the original and get explicit permission for the exact change on this PR.
2. Before writing, inspect the bundle again. If it differs from the approved original, stop and seek fresh permission based on the new state.
3. Require one atomic host operation that checks the intended review is still pending, matches the approved original version and leaves the review pending. For additions that cannot overwrite text, the host may replace the version check with a guarantee that each approved addition applies at most once across sessions. If the host can't enforce these conditions, stop and explain why.
4. Use that operation to apply only the approved change. Read back the review. Check that it remains pending and matches the approved result. Report any difference.
