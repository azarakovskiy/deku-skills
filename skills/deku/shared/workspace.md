# Workspace

## Overview

Keep `overview.md` short and searchable. Include a descriptive name, workflow, repositories, original request, useful search terms, current progress or final outcome, relevant PRs and last update. Use terms someone looking for this work later would recognize. Refresh it when the state meaningfully changes. These overviews are the index. A missing workflow label on a legacy overview does not by itself require a rewrite.

## Private records

Create records as needed. When the workflow calls for a design or plan, use `specification.md` or `plan.md`, respectively. Keep decisions and permissions in `decisions.md`, and progress, outstanding work and the next action in `progress.md`. Use `feedback.md` and `retrospective.md` for feedback and conclusions. Give assignments their own records under `assignments/`. Keep supporting material under `evidence/`. Link rather than copy.

Save the user's decisions, permissions and conditions so you can pick up the work without the conversation. Link to the original exchanges rather than copying transcripts.

Each agent saves meaningful results and evidence as work proceeds, before reporting completion. The orchestrator checks them and maintains overall progress. Use the agreed records for ordinary handoffs. Consult originals for a specific assignment, a contradiction, missing evidence or a Retrospective. Leave settled decisions alone.

When something could improve future work, leave a brief **Retrospective candidate** in your private record. Describe what happened and link the evidence. Look for repeated corrections, misunderstood instructions, unnecessary handoffs, missed requirements, unreliable tools, environment problems and useful interventions. Address problems that need attention now. Leave other diagnosis for the Retrospective.

Record any manual handoffs and what actually happened.

## Verification

Keep one short record of the checks and reviews. For each, say exactly which revisions and inputs it covered, what you found and what's still open. Link to the original evidence. When you repeat a check or review, link the new result to the old one. When you reuse a result, say why it still applies.

Use clean, identifiable Candidate revisions for results others rely on. For hosted results, keep the direct link and revision actually tested. Distinguish a CI merge commit from the PR head. Link findings to their disposition and keep missing or failed required results visible.

Link agents' original results, including independent conclusions. If there is no durable original where one is needed, save it once under `evidence/` or, for a review, under `reviews/`.

## What reached each agent

Give every agent access to the full workspace and readable paths to its original inputs, applicable guidance and this file. Have each agent read what applies to its work. A parent's read does not supply a fresh agent. Recover missing inputs before relying on them.

If you need to recover work, resolve a finding or meet a project requirement, keep the details you need about what you asked each agent to do, what reached it and what it returned. If you can't recover something, say what's missing.

For these cases and [private feedback](feedback.md), keep the instruction evidence accessible without the conversation. Include the parent's dispatch, surrounding guidance and references actually read as needed. Distinguish availability from delivery. For each delivered source you need to preserve:

- If you confirm a Git revision contains the delivered text, record that revision and source path.
- Otherwise preserve the wording, including generated and uncommitted instructions. Link to a durable original or save it once under `evidence/`.

For the exchanges themselves, use reliable harness records rather than mirroring conversations. When saving a decision, include full session and entry or call IDs linking the question to the actual answer or the form to its submitted result. An interrupted form is not an answer.

When you need to trace a delegated exchange in OMP, locate it in the session records, including `skill-prompt` entries. `PI_SESSION_ID` and `PI_SESSION_FILE` can point to an inherited session. Match the parent dispatch and return to the child's own record and save the full IDs linking all three. A name, turn number or launch receipt alone won't identify the result. Routine details may be unavailable to a later Retrospective if native records disappear.
