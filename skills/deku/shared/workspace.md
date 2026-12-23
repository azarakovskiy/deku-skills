# Workspace

Keep `overview.md` short and searchable. Include a descriptive name, repositories, original request, useful search terms, workflow, current progress or final outcome, relevant PRs and last update. Use terms someone looking for this work later would recognize. Refresh it when the state meaningfully changes. These overviews are the index.

Create records as needed. Keep the design in `specification.md`, the PR plan in `plan.md`, decisions and permissions in `decisions.md`, and progress, outstanding work and the next action in `progress.md`. Use `feedback.md` and `retrospective.md` for feedback and conclusions. Give assignments and reviews separate records under `assignments/` and `reviews/`. Keep supporting material under `evidence/`. Link rather than copy.

Each agent saves meaningful results and evidence as work proceeds, before reporting completion. The orchestrator checks them and maintains overall progress. Use the agreed records for ordinary handoffs. Consult originals for a specific assignment, a contradiction, missing evidence or a Retrospective. Leave settled decisions alone.

When something could improve future work, leave a brief **Retrospective candidate** in your private record. Describe what happened and link the evidence. Look for repeated corrections, misunderstood instructions, unnecessary handoffs, missed requirements, unreliable tools, environment problems and useful interventions. Address problems that need attention now. Leave other diagnosis for the Retrospective.

For results others rely on, use a clean, identifiable Git revision. Keep the actual checks, revisions, outcomes, supporting evidence and gaps. Record any manual handoffs and what actually happened.

Tie checks, test exchanges and independent reports to the Candidate revisions they cover. For hosted checks and reviews, keep the result, direct link and revision actually tested. Distinguish a CI merge commit from the PR head.

## What reached each agent

Give every agent access to the full workspace and readable paths to its original inputs, applicable guidance and this file. Have each agent read what applies to its work. A parent's read does not supply a fresh agent. Recover missing inputs before relying on them.

Keep the instructions each agent worked from recoverable independently of the conversation. Include the parent's dispatch, surrounding guidance and references actually read. Distinguish availability from delivery. For each delivered source:

- If you confirm a Git revision contains the delivered text, record that revision and source path.
- Otherwise preserve the wording, including generated and uncommitted instructions. Link to a durable original or save it once under `evidence/`.

For the exchanges themselves, use reliable harness records rather than mirroring conversations. When saving a decision, include full session and entry or call IDs linking the question to the actual answer or the form to its submitted result. An interrupted form is not an answer.

In OMP, locate the matching exchange in the session records, including `skill-prompt` entries. `PI_SESSION_ID` and `PI_SESSION_FILE` can point to an inherited session. After each return, the orchestrator matches the parent dispatch and return to the child's own record and saves the full IDs linking all three. A name, turn number or launch receipt alone won't identify the result. Record remaining gaps. Do not assume conversations will always be accessible.
