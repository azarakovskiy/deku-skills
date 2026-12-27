# Independent review

After the smoke conclusions, start the selected reviews alongside the user's exploration. Use Briefing's selected axes and agreed scope and exclusions. On renewal, assign only affected work in those axes and keep unaffected results.

Before dispatch, check each assignment's required exact revisions and original sources, including inputs from other PRs. Name each unavailable pin or original and mark the affected coverage as missing within scope, not excluded. Assign one fresh stack reviewer per selected axis with work ready, independent of the authors and the other reviewers. Send only work with its exact required inputs; hold the axis if none is ready. Do not infer a pin or count partial work as complete stack coverage.

Give each reviewer the confirmed scope and limits, assigned coverage and gaps, each required exact head and target branch and revision, the stack combination under review, readable originals for the relevant evidence and the [workspace rules](../../shared/workspace.md). Send [Review the integrated change](../../methods/review.md) and only the applicable axis method and its inputs:

- [Correctness](../../methods/review-correctness.md): the pinned change, related changes and evidence about affected behavior across the stack.
- [Specification](../../methods/review-specification.md): available authoritative requirements, such as a specification, ticket, design document or PR description. Identify missing or uncertain authority instead of inventing requirements.
- [Standards](../../methods/review-standards.md): applicable standards and original repository guidance for each PR.

Keep the user's questions and other reviewers' findings out of independent assignments unless needed as review inputs. On renewal, add the prior report, its original evidence and the changed inputs. Tell reviewers to widen the investigation only within the confirmed assignment, to ask the coordinator to seek user agreement for any further scope before investigating it, and to report consequential risks noticed outside the assignment.

Give each reviewer this execution scope:

> Review read-only. Inspect code, tests and existing CI evidence. Do not execute PR code without the user's permission. Flag checks that would materially improve confidence.

Give each reviewer this delegation rule:

> Will the investigation leave you room to reason about the whole stack? If not, delegate focused questions. Ask for concise conclusions, evidence and gaps. You still own the conclusion across the stack.

Have reviewers give every focused delegate the question and its limits, the exact relevant stack pins and combination, the applicable axis guidance and readable original evidence. They pass known gaps and the same execution scope, plus relevant prior evidence and renewal limits on renewal. The coordinator explains proposed checks to the user and obtains permission before anyone executes PR code. Pass only the permission that covers that delegate and check. Record what remains unverified.

Save original reports and evidence privately. Account for each selected axis on the pinned stack. Distinguish a complete result, including one with no findings, from unfinished or unavailable work and agreed exclusions. Explain coverage gaps and their consequences without revealing gated findings. Pass the results and coverage to the [private handoff](review.md#handoff-for-discussion).
