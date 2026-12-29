# Coordinate an Epic and its Features

## Discover connections

Use the overview matches at entry. Search again when Design reveals a possible connection. Compare the requested outcome with the Epic's planned work, including unstarted Features. Check the relevant decision if agreement is unclear. Asking to coordinate a draft does not accept its proposed Features.

- Link work the user assigns to an Epic or starts from it. Otherwise link automatically and mention it only for one clear match to an unstarted Feature whose inclusion and outcome the user accepted. Specification agreement comes later.
- If membership is uncertain or several Epics fit, explain the connection and ask. A dependency alone does not imply membership. With no plausible match, continue normally.
- Recover an existing Feature instead of creating another. A Feature can serve several Epics. Keep one independent top-level workspace with its own name, decisions, permissions and lifecycle. A link grants no authority.

## Link the work

For a dependency alone, record what depends on what in the affected plan or Feature progress. Link the source and note the dependent in the active source's progress. Leave membership and step ownership unchanged.

For members, keep the hierarchy in the Epic's `plan.md`. Link the step to the Feature overview and link back from the Feature overview.

Identify both ends by workspace name and outcome, not step number. Update active links when work moves. Resolve stale paths by matching active and archived overviews. Surface missing or ambiguous targets and wait on that connection rather than guessing, duplicating work or assuming completion.

In the Epic's `shared.md`, group links by member Feature. Point to the source sections for its outcome, place in the plan, decisions, constraints and dependencies, including those outside the Epic. Link directly to that group from the Feature's progress.

For either connection, record what decisions and assumptions the Feature relied on, with references to the source versions or the relevant facts when the source can change in place.

## Check shared context

Follow only this Feature's groups and direct handoffs, including pending notices in its progress. Compare the current meaning with what the Feature relied on, even when the links haven't changed. Reuse valid decisions. On a read-only return, report implications without changing the plan or links. Otherwise [assess changes and gaps](#act-on-discoveries) before proceeding. Reopen only affected decisions.

## Act on discoveries

Assess discoveries that could change other work immediately, even during Design. If a Feature needs information beyond its shared context, **before opening other branches** delegate to a fresh investigator. Give it the discovery, evidence, these rules and access to the plan. Ask it to follow only affected dependencies through to indirect and unstarted work and return relevant implications, supporting references and proposed changes. If delegation is unavailable, flag the gap and wait on affected work.

Record results in each affected active plan. Update progress, dependencies and shared references, and refine tentative steps. Link the change in each affected active Feature's progress for its next check. Record the recipients beside the change so the source can redirect notices at closure.

Discuss changes to the destination or agreed scope and adding, removing or redefining agreed Features unless the user delegated that decision. If permission no longer applies, pause affected work and ask before resuming. Keep independent work moving.

## Hand off before archiving

- **Feature:** Preserve its Epic links. Point active plans and dependent Features to its archived outcome.
- **Epic:** Give each active Feature direct links in its progress to the decisions it still needs and the Features it depends on or that depend on it. Identify unresolved dependencies in both directions.

For either closure, include referenced records and evidence behind outstanding notices in the archive agreement. Redirect each active recipient's links to the archived sources. Verify links from both sides with the original workspace unavailable before cleanup.

Closure ends the Epic's coordination role. Send later discoveries directly to affected active Features. Leave archives unchanged.
