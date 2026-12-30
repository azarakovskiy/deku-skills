# Recover PR Review work

## Reconcile the stack

[Restore isolation](workflow.md#review-material) before opening any review text. [Start from the checkpoint](../../shared/recovery.md#start-from-the-checkpoint). Compare current [host observations](../../methods/observe-pr.md) and any local comparison revisions with the confirmed stack and the exact combination each result covered. Observing a new revision doesn’t extend review coverage. Distinguish risks visible in a snapshot from a fresh smoke result or a decision to block a rollout.

Check each PR's identity, head, target branch and target revision, review inputs, existing reviews and comments, affected inline locations and relevant pending state.

[Reconcile each unresolved submission](publish/reconcile-submission.md), including interruptions, partial or uncertain outcomes and gaps that leave it unclear whether anyone attempted submission.

[Account for evidence](../../shared/recovery.md#account-for-evidence). Mark affected publication authorization stale, including when context, inline locations, pending content or audience changes. Keep unaffected permission within its original conditions.

Reconstruct [disclosure choices](review/step.md#manual-review-and-disclosure) from the user's original answers and the [private handoff](review/step.md#handoff-for-discussion), separately from manual review progress. Check for an applicable opt-in even when an older handoff only says “open”. Preserve valid choices, scoped requests and prior disclosures without repeating the offer.

Apply the disclosure rule to every answer, including status. Report host observations, publication status, current smoke results, review progress and evidence gaps. For status only, [answer and stop](../../shared/recovery.md#status-only).

## Continue on request

After reconciliation, use the saved next action within scope and permission. [Confirm changes to membership or scope](scope/step.md). [Renew affected evidence](#renew-affected-review) before reuse.

Keep follow-up read-only: compare the author's replies and changes with the original findings and report what remains unresolved.

## Renew affected review

Compare fresh pins and evidence digests. Reuse an earlier snapshot only if the inputs and permissions still match. The [bundled runner](isolation.md) keeps reports on their own snapshot. If inputs changed, compare through a trusted isolated service that supports both versions or review the affected work afresh within existing limits. In the latter case, record the missing comparison and leave any conclusions that require it unresolved.

Keep unaffected evidence, findings and decisions. If changed inputs could affect the smoke results, explanation or review depth, [revisit the briefing and depth decision](brief/step.md). Refresh only the affected parts. Pause here while the choice is open or if the user decides to wait.

Agree on any scope or depth change before adding work. For focused or full review, [renew independent review](review/independent.md) only for affected findings and coverage within the agreed scope and selected axes.

Update the private [handoff](review/step.md#handoff-for-discussion) with current evidence and per-axis coverage. Distinguish renewed results, missing in-scope results and agreed exclusions. Keep manual input and disclosure decisions intact through renewal and waivers.

Report coverage gaps and share current findings and evidence under the [disclosure rule](review/step.md#manual-review-and-disclosure). Withhold conclusions that still depend on stale evidence, even after a waiver.
