# Independent review

Before dispatch, check exact revisions and readable originals for each selected axis, including dependencies across PRs. Send only work with those inputs. Name missing inputs and count the affected work as a gap within scope. Hold the whole axis if nothing is ready.

Assign one fresh reviewer per ready axis across the stack, independent of the authors and other reviewers. Give each [Review the integrated change](../../../methods/review.md) and this rule:

> Will the investigation leave you room to reason about the whole stack? If not, delegate focused questions. Ask for concise conclusions, evidence and gaps. You still own the conclusion across the stack.

## What to send

Give each reviewer these inputs. Have them supply the same for each focused delegate's question:

- Confirmed scope, assigned question, limits and known gaps.
- Exact head, target branch and target revision for each required PR, the stack combination and readable original evidence.
- For renewed work, the prior report, relevant evidence, changed inputs and limits on what to revisit.
- User questions or other reviewers' findings only when necessary.

Give both reviewers and focused delegates only the applicable axis method and inputs:

- [Correctness](../../../methods/review-correctness.md): the pinned change, related changes and evidence of affected behavior across the stack.
- [Specification](../../../methods/review-specification.md): authoritative sources such as a Specification, ticket, design or PR description. Flag gaps or uncertain authority.
- [Standards](../../../methods/review-standards.md): each PR's applicable standards and original repository guidance.

Give reviewers and their delegates these limits. Pass on [execution permission](../workflow.md#execution-permission) only if it covers that agent and check.

> Inspect code, tests and existing CI results read-only. Flag checks that would materially improve confidence. Run PR code only with the user's permission. Get the user's agreement through the coordinator before expanding your assignment.

## Results

Link original reports and evidence in the [private handoff](step.md#handoff-for-discussion). For each selected axis on this stack, distinguish completed reviews, including those with no findings, from partial, unfinished or unavailable work and agreed exclusions. Record what remains unverified. Explain gaps and their consequences while keeping withheld findings private.
