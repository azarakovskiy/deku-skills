# Review the confirmed stack

## Independent review

After the smoke conclusions, start the selected reviews alongside the user's exploration. For smoke only, skip dispatch and carry forward the blockers the user wants to report.

Assign one fresh reviewer per selected axis for the whole stack, independent of the authors and the other reviewers. Give each reviewer readable originals: the confirmed scope and limits, each exact head and target branch and revision, the combination under review, relevant evidence and the [workspace rules](../../shared/workspace.md). Send [Review the integrated change](../../methods/review.md) and only the applicable axis method and its inputs:

- [Correctness](../../methods/review-correctness.md): the pinned change, related changes and evidence about affected behavior across the stack.
- [Specification](../../methods/review-specification.md): available authoritative requirements, such as a specification, ticket, design document or PR description. Identify missing or uncertain authority instead of inventing requirements.
- [Standards](../../methods/review-standards.md): applicable standards and original repository guidance for each PR.

On renewal, give the reviewer the prior report, its original evidence and the changed inputs. Keep the user's questions and other reviewers' findings out of independent assignments unless needed as review inputs.

Give each reviewer this execution scope and require them to pass it to every focused delegate:

> Review read-only. Inspect code, tests and existing CI evidence. Do not execute PR code without the user's permission. Flag checks that would materially improve confidence.

Give each reviewer this delegation rule:

> Will the investigation leave you room to reason about the whole stack? If not, delegate focused questions. Ask for concise conclusions, evidence and gaps. You still own the conclusion across the stack.

Have the orchestrator explain a proposed check to the user and obtain permission before anyone executes PR code. Record what remains unverified.

Save original reports and evidence privately. For each selected axis, account for the result on the pinned stack. Distinguish a complete result with no findings, unfinished or unavailable work, and work excluded by agreement. Report coverage gaps, missing context or reviewer availability and the limits on conclusions, without revealing gated findings.

## Manual review and disclosure

After the briefing, invite feedback in the conversation or directly on the PRs. Respect an answer already given. Help the user investigate, revise or withdraw findings. Keep private questions and observations distinct from potential comments. Check factual claims, challenge questionable conclusions and respect the user's judgment in legitimate disagreements.

Ask whether the user wants to review independently before seeing the automatic findings. Continue automatic work in parallel. Reveal findings when the user requests them, finishes their manual review or skips it. Until then, help them explore the change without disclosing the reviewers' conclusions.

Silence is not a skip. An early request can reveal the findings it covers while manual review stays open. Do not ask again for permission to reveal findings after a skip or completion. The smoke conclusions are already visible regardless of this gate.

## Handoff for discussion

For every depth, link the confirmed scope, pins and combination, selected depth and limits, evidence and findings, and the coverage gaps and their consequences. Include the user's manual input or its source, whether manual review is open, complete or skipped, and which independent findings may be shown. Keep the handoff private; passing records to discussion does not open the disclosure gate.
