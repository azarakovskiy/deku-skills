# Independent review

Before dispatch, check exact revisions and readable originals for each selected axis, including dependencies across PRs. Send only work with those inputs. Name missing inputs and count the affected work as a gap within scope. Hold the whole axis if nothing is ready.

[Arrange one fresh reviewer](../../../shared/workspace.md#who-can-take-an-assignment) per ready axis across the stack, independent of the authors and other reviewers. Give each [Review the integrated change](../../../methods/review.md) and this rule:

> If a focused question needs another reviewer, flag the gap in your report. The coordinator can assign a separate reader within the agreed limits. You still own the conclusion across the stack.

## What to send

Keep findings and evidence inside isolation. Give the user a private view only as [disclosure](step.md#manual-review-and-disclosure) allows. If a separate session would expose held findings, defer that assignment and explain the gap.

For each reviewer and focused delegate, have the [isolated runner](../isolation.md) supply these inputs in order:

- [Review material](../workflow.md#review-material) from the trusted installation.
- Confirmed scope, assigned question, limits and known gaps.
- Exact head, target branch and target revision for each required PR, the stack combination and readable original evidence.
- For renewed work, relevant evidence, changed inputs, limits on what to revisit and the prior report when [comparison is supported](../recovery.md#renew-affected-review).
- User questions or other reviewers' findings only when necessary.

Give both reviewers and focused delegates only the applicable axis method and inputs:

- [Correctness](../../../methods/review-correctness.md): the pinned change, related changes and evidence of affected behavior across the stack.
- [Specification](../../../methods/review-specification.md): sources authoritative for product requirements, such as a Specification, ticket, design or PR description. Flag gaps or uncertain authority.
- [Standards](../../../methods/review-standards.md): each PR's established standards and original repository guidance, with proposed edits identified separately.

Give reviewers and their delegates these limits. Keep [execution permission](../workflow.md#execution-permission) separate.

> Inspect the supplied code, tests and CI results. Flag checks that would materially improve confidence and any missing evidence. Stay within the assignment. Only the user can agree to expand it through the coordinator.

## Results

Link original reports and evidence in the [private handoff](step.md#handoff-for-discussion). For each selected axis on this stack, distinguish completed reviews, including those with no findings, from partial, unfinished or unavailable work and agreed exclusions. Record what remains unverified. Explain gaps and their consequences under the [disclosure rule](step.md#manual-review-and-disclosure).
