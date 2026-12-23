# Close the pipeline

For an early end, suspend dispatch. Say how the work ended. Explain unfinished work and practical consequences, especially anything surprising or irreversible. Skip steps that no longer apply without marking them done. If a serious risk seems overlooked or the request looks accidental, clarify it first. Respect an informed stop without requiring a merge or Retrospective. Record the outcome and reason if known.

Stop active assignments and reconcile late changes, results and evidence with the progress record. If you can't confirm a stop, tell the user what may still change. Protect the resources in use and leave archiving and cleanup pending until every assignment is accounted for.

## Would a Retrospective help?

Check `feedback.md`, Retrospective candidates across the private records and recorded problems. Account for every user note, including resolved ones. Keep this check brief. Save session investigation for a Retrospective.

If an investigation could improve future work, recommend one Retrospective for the whole pipeline. Explain what you could learn and why it matters. Otherwise, say why you'd skip it. If the user hasn't already said yes or no, ask and wait.

If chosen, follow the [Retrospective handoff](../workflow.md#closure-and-retrospective) and finish the discussion before you preserve the work.

## Preserve the work

Review what the pipeline created and what's still in use. Recommend what else to keep and why, especially evidence, unresolved findings and work needed for open PRs. Use an earlier agreement about what to archive and where if it still applies. If the choice is open, ask only for the missing details and wait.

If the user hasn't agreed to an archive, leave closure open and wait. Otherwise, save the agreement in the original pipeline workspace before creating the archive directory or copying anything into it.

If you already made the archive as agreed, use it. Otherwise, archive a compact private record at `~/.deku/archived/YYYY/MM/<pipeline>/` by closure date. Use a distinct name if necessary to protect earlier work. Record the archive path in `progress.md`. Keep:

- A searchable [overview](../../../shared/workspace.md) with the actual outcome, relevant PRs, unfinished work and any known reason for an early end.
- The Specification if one exists, important decisions, relevant evidence and links to the results.
- Retrospective conclusions where available, outstanding candidates and user notes with their supporting references.

Save any additional selections. Confirm that the archive, links and selected material are accessible independently of the original workspace and anything else you plan to remove. Resolve preservation gaps before removal.

## Clean up by agreement

Use a cleanup answer that still applies. Otherwise, ask whether the user wants cleanup and, if so, which obsolete resources you may remove. Ask this on its own and wait for an answer. A request to keep the original workspace does not answer whether to remove a named file from it. Save the cleanup answer. If the user declines cleanup, leave everything in place.

Remove only agreed, obsolete pipeline-owned resources, including the original workspace only if authorized. Check ownership, current use and working changes first. Protect unrelated work, uncommitted changes, open PR branches and anything still needed.

Leave the pipeline open until the cleanup answer is saved, the closure work is done and no choices remain. Then mark any retained workspace's `overview.md` closed and link the archive there. Say how the work ended, what you saved, removed or left in place, and that Deku has nothing more to offer for this pipeline.
