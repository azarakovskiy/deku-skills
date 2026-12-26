# Reopen only affected decisions

## Trace the impact

Trace the impact through the Internal-ticket graph, including work in progress. Keep independent work and checks running. Record what continued, what waited and why, with the evidence. Update the graph and affected assignments as decisions settle.

## The design still holds

Judge a PR split adjustment by its effect on review and delivery, not diff size. Adjust it yourself if it preserves agreed scope, review expectations, delivery strategy, explicit constraints and execution permission. Update the plan and explain the adjustment.

For a significant change, check [delegation and execution permission](../plan/permission.md). Proceed independently only if both cover the revised plan. Otherwise pause affected work, [agree on the revised plan](../plan/step.md) with the user and renew affected permission. Leave an unchanged Specification alone.

## The design changes

If a discovery changes intended behavior, architecture, scope or a material assumption, [trace the impact](#trace-the-impact) and pause only the work that depends on it. Investigate the original evidence. [Explain the finding and ask for a decision](#explain-the-finding).

[Revise the Specification and obtain agreement](../design/step.md#maintain-the-specification). Show any affected [PR plan](../plan/step.md) alongside it. Resume dependent work only after the user agrees to the revised design and any changed plan and [explicitly authorizes execution](../plan/permission.md) for that work. One reply can cover all three decisions.

## Explain the finding

Explain which assumption failed, what you found, what remains unknown and the consequences. Say what remains approved. For a failed check, show the concrete case and compare expected and actual behavior. Distinguish a synthetic test from the original problem.

Ask the user for a decision, not to reconstruct the incident. Follow [Asking questions](../../../methods/ask-questions.md).
