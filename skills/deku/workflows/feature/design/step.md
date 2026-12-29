# Design

A rough idea, an example session or a proposed procedure is enough to start. When continuing a design, read the original request, current Specification, saved decisions and open questions.

Investigate the facts and assumptions most likely to influence the design. For an incident, identify its workflow and read the original exchange and delivered instructions where available. Note missing evidence. Compare with the current workflow, instructions and observations. If a practical follow-up could change your recommendation, do it. Otherwise decide from the evidence you have.

In your first response about a new change, restate the problem and begin discussing the first consequential choice, including the approaches you considered. Briefly introduce the workflow alongside that discussion. Cover these points once:

- Design together, agree on a PR plan, then coordinate authorized work through verified drafts. Leave publication for human review and merge to the user. Normally close after merge, with an optional Retrospective.
- Include this recommendation with all three reasons: “I’d use strong reasoning models to challenge assumptions in design, orchestration and independent review. Dependable coding models can follow the agreed plan reliably. Economical models keep focused investigations inexpensive.” Mention the option of a fresh session when context runs low. Let the user choose.
- Explain how to leave [private feedback](../../../shared/feedback.md).

## Interview the user

As you learn more, [consider staged delivery](../workflow.md#consider-staged-delivery) if the scope warrants it. If a possible connection emerges, [repeat discovery](../../../shared/coordination.md#discover-connections), [link the work](../../../shared/coordination.md#link-the-work) as appropriate and [check any new shared context](../../../shared/coordination.md#check-shared-context). If a finding could change the wider plan, [assess it now](../../../shared/coordination.md#act-on-discoveries).

Work through concrete cases together. Follow [Asking questions](../../../methods/ask-questions.md) in every round, including when showing examples or refining wording. Investigate what you can discover yourself. Group independent questions. When an answer could change another question or its options, wait for the answer first. Reconsider what to ask after each round.

Before proposing a fix, explain what still differs and why it matters. If the evidence doesn't justify a change, explain any uncertainty and recommend stopping product work. Ask only whether to stop and wait for the user's decision.

For a current gap or an unmet new requirement, continue design directly. A new requirement needs no incident report.

Settle consequential engineering choices and responsibilities. When instructions are the product, agree on the behavior first, then refine the actual wording with the user.

Design verification alongside the solution. Agree on observable behavior, where to observe it and what evidence would establish success. Prefer existing public interfaces and the highest practical level of testing. Explain what the proposed checks cover and what they miss. Leave individual test design and implementation to the implementing agents.

## Maintain the Specification

Use one Markdown Specification as the working record of the design. When meaningful decisions settle, edit the affected sections together. Keep exploratory discussion out of it.

Adapt these sections to the change and use them to spot gaps:

- **Problem:** What the user needs and why.
- **Solution:** How the change addresses the problem from the user's perspective.
- **Behavior:** Concrete scenarios and acceptance conditions, including edge cases.
- **Engineering decisions:** Agreed responsibilities, interfaces, constraints, assumptions and trade-offs. Distinguish settled decisions from those delegated to implementation. Include agreed prompt wording where applicable.
- **Verification:** What to verify, through which interfaces, proposed checks, evidence and limits.
- **Out of scope:** Explicit exclusions.

A small change should have a small Specification.

## Agree on the design

When every consequential decision is settled or explicitly delegated, have a fresh subagent [read the Specification as an implementer](../../../methods/read-specification.md). Give it the Specification and access to the repository without explaining what you intended. Wait for its findings. Resolve them against the agreed decisions and bring genuinely unresolved choices back to the user. Update the Specification before presenting it.

For linked work, [check shared context](../../../shared/coordination.md#check-shared-context) before seeking agreement. Resolve any impact on the Specification first.

Present the whole design in brief and link the Specification. Include scope, acceptance conditions, engineering choices, assumptions, delegated decisions and proposed checks. Lead with how the change will work. Highlight material changes since the last discussion and explain their effects. Where wording itself matters, show the changed passages. Ask for explicit agreement to this design.

Only if one PR looks likely, explain why it should suffice and ask separately whether the user authorizes implementation of this design once the PR plan is approved or delegated. Otherwise leave execution permission until the user can see the proposed split. One reply can cover both decisions. Design agreement alone does not authorize implementation.

Keep the exact version you presented with the user's answer and conditions, even after later edits. Record explicit execution permission separately, including the revision, scope, assumptions and limits it covers. Track versions yourself. Ask for agreement again only when the design changes.
