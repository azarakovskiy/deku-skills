# Pending review

## Inspect the bundle

Confirm the user owns the pending review on this PR. Inspect the full text, inline locations and everything the host would submit together. If ownership differs or you can't complete these checks, leave the review untouched and explain why.

Reuse pending comments that cover a finding. Discuss duplicates and questionable or unsafe details privately. Preserve the user's wording unless they request edits. For submission, use [Publication](step.md).

## Change the pending review

1. Inspect the bundle before proposing a change. Use the [drafting rules](../discuss/proposal.md#write-for-each-pr) for additions and edits. Show the original and get explicit permission for the exact change on this PR.
2. Before writing, inspect the bundle again. If it differs from the approved original, stop and seek fresh permission based on the new state.
3. Require one atomic host operation that checks the intended review is still pending and leaves it pending. If it could overwrite text, require the same operation to match the approved original version. If the host can't enforce these conditions, stop and explain why.
4. Apply only the approved change. Read back the review. Check that it remains pending and matches the approved result. Report any difference.
