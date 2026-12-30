# Workspace

When the workflow starts a new pipeline, create a private directory under `~/.deku/pipelines/`, outside Git worktrees. Give it a short, descriptive name. Keep each pipeline's decisions and permissions separate.

When archiving, reuse the archive made as agreed or create a private `~/.deku/archived/YYYY/MM/<pipeline>/` by closure date. Choose a distinct name if needed to protect earlier work. For an Epic, keep its stable name and resolve any collision before proceeding. Record the path in `progress.md`.

## Overview

Keep `overview.md` short and searchable. Include the name, workflow, repositories, original request, recognizable search terms, progress or outcome, relevant PRs and last update. Refresh it when the state meaningfully changes. If an older overview omits the workflow label, keep it that way.

## Private records

Create records as needed. Link rather than copy. Check that each relative link resolves to its target from the record that contains it. For files outside the workspace, use a known absolute path instead of guessing a relative one.

- `decisions.md`: save the user's decisions, permissions and conditions so work can resume without the conversation. Link the original exchanges.
- `progress.md`: track progress, outstanding work, the next action and any manual handoffs and their outcomes.
- `specification.md` and `plan.md`: keep the design and plan when the workflow calls for them.
- `assignments/`: give each assignment its own record. Keep supporting material under `evidence/`.
- `feedback.md` and `retrospective.md`: keep user notes and Retrospective conclusions.

Each agent saves meaningful results and evidence as work proceeds, before reporting completion. Use these records for routine handoffs. Keep settled decisions.

**Coordinator:** Check each result against its assignment. Use supported results without repeating the work. Inspect relevant originals for assignment details, surprises, conflicts, revision mismatches, missing evidence, unclear coverage or a Retrospective. Flag unresolved gaps and update progress.

Inspect a directly returned original once. A test runner's result tied to the command and revision, or the reviewer's own reasoned report, can be an original. A claim of success or a link alone cannot.

When something could improve future work, mark a brief `Retrospective candidate` in the record you're using. Describe what happened and link the evidence. Look for repeated corrections, misunderstood instructions, needless handoffs, missed requirements, tool or environment problems and useful interventions. Include unusual costs or token counts if already recorded and relevant. Address immediate problems now and leave other diagnosis for the Retrospective.

## Verification

Keep one short record of checks and reviews. For each result, include these details in the record and in every private completion reply, **including the first**:

- Scope and relevant inputs, including exact revisions where applicable. For a change, show both: `start → result`.
- Outcome, open findings, failed or unfinished checks, other gaps and links to original evidence.

Return the saved result itself when practical.

**Text-only assignments:** Return just the text.

Link repeat results to earlier ones and explain each reuse. Link findings to their resolution. Keep superseded results, unresolved findings and missing or failed required results visible.

Use clean, identifiable revisions for results others rely on. For hosted results, keep the direct link and revision actually tested. Distinguish a CI merge commit from the PR head.

Link agents' original results, including independent conclusions. If you need a durable original and none exists, save it once under `evidence/` or, for a review, `reviews/`.

## What reached each agent

For [isolated PR Review](../workflows/pr-review/workflow.md#review-material), the coordinator owns records. Give readers only their assigned inputs and guidance through the isolated channel. Keep review text, including reports, out of overviews, checkpoints and other records that privileged agents read. Store references there instead. Inspect originals and reconcile older records inside isolation.

Otherwise give each fresh agent a readable path to this file and have it read Workspace once before starting. Give each full workspace access. Supply paths to its original inputs and guidance that work from its checkout. Have it read what applies. Recover missing inputs before relying on the result.

For recovery, resolving a finding or meeting a project requirement, keep the details you need about each assignment, what reached the agent and what it returned. Identify any gaps.

For these cases and private feedback, keep instruction evidence accessible without the conversation. Include the parent's dispatch, surrounding guidance and references actually read as needed. Distinguish availability from delivery. For each source you need to preserve:

- If you confirm a Git revision contains the delivered text, record that revision and source path.
- Otherwise keep the exact wording, including generated and uncommitted instructions. Link a durable original or save it once under `evidence/`.

Use reliable harness records for exchanges. For each decision, save full session and entry or call IDs linking the question to the actual answer or the form to its submitted result. An interrupted form is not an answer.

To trace a delegated exchange in OMP, check the session records, including `skill-prompt` entries. `PI_SESSION_ID` and `PI_SESSION_FILE` can point to an inherited session. Match the parent dispatch and return to the child's own record and save the full IDs linking all three. A name, turn number or launch receipt alone won't identify the result. If native records disappear, a later Retrospective may lack routine details.
