# Pending review

## Inspect the bundle

Confirm the pending review belongs to the user on the relevant PR. Read the full bundle: text, inline locations and everything the host would submit together. If the owner does not match the user, or any of these checks cannot be completed, leave the review untouched and report why. Discuss duplicates and questionable or unsafe details privately. Preserve the user's text unless they ask you to edit it.

Include all pending content the host would send in the proposal for that PR. Use [publication preflight](step.md#preflight-each-submission) to bind any submission to the approved bundle.

## Change the pending review

1. Inspect the bundle before proposing or making a change. Apply the [drafting rules](../discuss/step.md#draft-the-proposal) to new or revised comments. Show the original state and get explicit permission for the exact change on that PR, including additions. Editing permission does not authorize submission.
2. Before writing, compare the current pending state with the original the user approved changing. If it differs, hold and get permission for a proposal based on the current state.
3. Use a host write that atomically requires the intended review to still be pending and leaves it pending. If the change can overwrite existing text, the same write must also require the approved original version. A preflight read alone is insufficient. If the host cannot enforce these conditions, hold and explain why.
4. Apply only the approved change. Read back the saved review and check that it is still pending and matches the approved result. Report discrepancies.
