# Coordinate an Epic and its Features

## Discover connections

Use the overview matches at entry. Search again when Design reveals a possible connection. Compare the requested outcome with the Epic's planned work, including unstarted Features. Check the relevant decision if agreement is unclear. Asking to coordinate a draft does not accept its proposed Features.

- Link work the user assigns to an Epic or starts from it. Otherwise link automatically and mention it only for one clear match to an unstarted Feature whose inclusion and outcome the user accepted. Specification agreement comes later.
- If membership is uncertain or several Epics fit, explain the connection and ask. A dependency alone does not imply membership. With no plausible match, continue normally.
- Recover an existing Feature instead of creating another. A Feature can serve several Epics. Keep one independent top-level workspace with its own name, decisions, permissions and lifecycle. A link grants no authority.

## Link the work

Keep the hierarchy in the Epic's `plan.md`. Link the step to the Feature overview and link back from the Feature overview. Identify both ends by workspace name and outcome, not step number. Update both ends when work moves. Resolve stale paths by matching active and archived overviews. Surface missing or ambiguous targets and wait on that connection rather than guessing, duplicating work or assuming completion.

In the Epic's `shared.md`, group links by Feature. Point to the source sections for its outcome, place in the plan, decisions, constraints and dependencies. Include dependencies outside the Epic. Link directly to that group from the Feature's progress. Record what decisions and assumptions the Feature relied on in its own work, with references to the source versions or the relevant facts when the source can change in place.

## Check shared context

Follow only this Feature's groups and direct handoffs, including pending notices in its progress. Compare the current meaning with what the Feature relied on, even when the links haven't changed. Reuse valid decisions. On a read-only return, report implications without changing the plan or links. Otherwise [assess changes and gaps](#act-on-discoveries) before proceeding. Reopen only affected decisions.

## Act on discoveries

Assess discoveries that could change other work immediately, even during Design. If a Feature needs information beyond its shared context, **before opening other branches** delegate to a fresh investigator. Give it the discovery, evidence, these rules and access to the plan. Ask it to trace all dependencies, including unstarted work, and return only relevant implications, supporting references and proposed changes. If delegation is unavailable, flag the gap and wait on affected work.

Record results in each affected active plan. Update progress, dependencies and shared references, and refine tentative steps. Notify affected active Features in their progress with a link to the change for their next check. Discuss changes to the destination or agreed scope and adding, removing or redefining agreed Features unless the user delegated that decision. If permission no longer applies, pause affected work and ask before resuming. Keep independent work moving.

## Hand off before archiving

Preserve links in both directions. When a Feature closes, point active plans to its archived outcome and preserve its Epic links. When an Epic closes, give each active Feature direct links in its progress to the decisions it still needs and the Features it depends on or that depend on it. Identify unresolved dependencies in both directions. Include the referenced records in the archive agreement. Verify the links from each side with the original workspace unavailable before completing closure.

Closure ends the Epic's coordination role. Send later discoveries directly to affected active Features through their progress for the next shared-context check. Leave the archive unchanged.
