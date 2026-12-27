# Recover PR Review work

## Reconcile the stack

On return and immediately before each submission, compare the private record with current [host observations](../../methods/observe-pr.md) without changing the host. Reconcile the confirmed stack, including the combination reviewed: each PR's identity, head, target branch and target revision. Check the review inputs, existing reviews and comments, including relevant pending state, not just Git revisions. For publication preflight, or if publication was attempted or the record is incomplete, [reconcile publication](#reconcile-publication) and pass its results to the caller.

[Account for evidence](../../shared/recovery.md#account-for-evidence). Trace changed inputs through related PRs and stack-wide conclusions. Identify what can still be relied on and what needs renewal. Check affected comment locations and pending content against the current host state. Save the current observations and gaps. For status only, [answer and stop](../../shared/recovery.md#status-only), even if prior publication authorization still applies.

## Continue on request

Use the saved scope and permissions. If stack membership or scope may need to change, return to [Scope](scope.md) for confirmation. Revisit the [Briefing](brief.md) if changed inputs affect the explanation or depth assessment. Use [Review](review.md) to renew only affected PR and stack evidence and conclusions, including any affected gaps. Keep unaffected findings and decisions. For follow-up, compare the author's replies and changes with the original findings and tell the user what remains unresolved. Follow the saved disclosure decision when presenting independent results.

Invalidate publication authorization for affected PRs, including when relevant context, inline locations, pending content or audience changes. Preserve unaffected permission within its original conditions. If the user returns to posting, take the affected proposal through [Discussion](discuss.md) and fresh authorization through [Publication](publish.md). A request for review follow-up never resumes publication, even with prior authorization.

## Reconcile publication

Read the host without changing it. Compare the authorized content and any attempts with the reviews, verdicts and comments posted or still pending. Return what the host confirms as posted, what it shows is unsent and what is unknown. Flag changed inputs or outcomes separately, including changes to what the host would submit together.

If the host contradicts the private record, keep the original attempt and authorization. Record and link the observed state and explain the discrepancy. Rely on confirmed host evidence for what posted; return unknown wherever you cannot resolve the conflict. Report the results to the caller and stop.
