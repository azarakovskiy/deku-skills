# Independent review

Before dispatch, check exact revisions and original sources for each selected axis, including inputs from other PRs. Name unavailable pins or originals and mark the affected coverage as missing within scope, not excluded. Assign one fresh stack reviewer per selected axis with work ready, independent of the authors and other reviewers. Send only work with exact inputs; hold the axis if none is ready. Never infer a pin.

Give each reviewer the confirmed scope and limits, assigned coverage and gaps, each required exact head, target branch and target revision, the stack combination, readable original evidence and the [workspace rules](../../../shared/workspace.md). Supply [Review the integrated change](../../../methods/review.md) and only the assigned axis method and its inputs:

- [Correctness](../../../methods/review-correctness.md): the pinned change, related changes and evidence of affected behavior across the stack.
- [Specification](../../../methods/review-specification.md): available authoritative requirements, such as a Specification, ticket, design document or PR description. Identify gaps or uncertainty in their authority.
- [Standards](../../../methods/review-standards.md): applicable standards and original repository guidance for each PR.

Keep the user's questions and other reviewers' findings out unless needed as inputs. On renewal, include the prior report, original evidence and changed inputs. To investigate beyond the assignment, reviewers must first ask the coordinator to get the user's agreement.

Give each reviewer this execution scope:

> Review read-only. Inspect code, tests and existing CI evidence. Do not execute PR code without the user's permission. Flag checks that would materially improve confidence.

Give each reviewer this delegation rule:

> Will the investigation leave you room to reason about the whole stack? If not, delegate focused questions. Ask for concise conclusions, evidence and gaps. You still own the conclusion across the stack.

Have reviewers give focused delegates their question and limits, exact relevant pins and stack combination, applicable axis guidance, readable original evidence, known gaps and the same execution scope. On renewal, include relevant prior evidence and renewal limits. For proposed checks, follow the [execution gate](../workflow.md#execution-permission). Pass only permission that covers the delegate and check.

Save original reports and evidence privately. Account for each selected axis on the pinned stack. Distinguish completed reviews, including those without findings, from partial, unfinished or unavailable work and agreed exclusions. Record what remains unverified. Explain gaps and consequences without revealing gated findings. Update the [private handoff](step.md#handoff-for-discussion).
