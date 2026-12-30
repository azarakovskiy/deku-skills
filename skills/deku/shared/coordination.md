# Coordinate an Epic and its Features

## Discover connections

**Status only:** Check existing context and report matches, gaps and effects. Defer decisions and link or plan changes until continuation.

Follow established connections by workspace name and outcome, not step number. Resolve moved targets against active and archived overviews. Update active links. Flag missing or ambiguous targets and wait on that connection rather than duplicate work or assume completion.

For new connections, reuse entry matches. Repeat the [overview search](../SKILL.md#find-or-start-a-pipeline) for new Design findings or steps not covered. Compare outcomes, including unstarted work.

- Membership is clear when the user assigns a Feature to an Epic or starts it there. Otherwise automatically link and mention only one unambiguous, unstarted match whose inclusion and outcome the user accepted. Coordinating a draft leaves proposals tentative.
- For uncertain membership or competing Epics, explain and ask. With no plausible match, continue normally.

If starting a Feature reveals an existing one, [resume it](../workflows/feature/recovery.md) instead. Keep one independent top-level Feature workspace across Epics. Exclude Epic names from its folder name. Links grant no authority.

On continuation, apply confirmed connections. For a new Feature, link after workspace creation and before Design.

- **Member:** Link the Epic's `plan.md` step and Feature overview both ways. Link Feature progress to its group in the Epic's `shared.md`. Group source references by Feature for its outcome, place in the plan, decisions, constraints and dependencies, including external ones.
- **Dependency alone:** Keep membership and step ownership unchanged. Link the source from the dependent plan or Feature progress, explaining the dependency. Name the dependent in the active source's progress.

In Feature, [check shared context](#check-shared-context) for both established and new connections before proceeding.

## Check shared context

Follow only this Feature's groups, direct dependencies, handoffs and notices in its progress. Compare current decisions and assumptions with those relied on, even behind unchanged links. For status, report implications only. Otherwise [assess changes and gaps](#act-on-discoveries) before proceeding. Reopen only affected decisions. Cite versions relied on in Feature progress, or the relevant facts for mutable sources.

## Act on discoveries

Beyond a Feature's shared context, [arrange a fresh agent](workspace.md#who-can-take-an-assignment) before opening other branches. Give them the discovery, evidence, these rules and plan access. Ask them to trace affected dependencies through indirect and unstarted work and return only relevant implications, references and proposed changes. Wait for the result on affected work.

Record results in each affected active plan. Update progress, dependencies and shared references and refine tentative steps. Link the change in each affected active Feature's progress for its next check. List recipients beside the change for redirection at closure.

Unless explicitly delegated, discuss changes to the destination or agreed scope and adding, removing or redefining agreed Features with the user. If permission no longer applies, pause affected work and ask before resuming. Keep independent work moving.

## Hand off before archiving

- **Feature:** Preserve Epic links. Point active plans and dependent Features to its archived outcome.
- **Epic:** In each active Feature's progress, link directly to needed decisions, prerequisites and dependent Features. Identify unresolved dependencies both ways. Send later discoveries directly to affected active Features.

Include referenced records and evidence behind outstanding notices in the archive agreement. Redirect each active recipient's links to archived sources. Verify both directions without the original workspace before cleanup. Leave archives unchanged.
