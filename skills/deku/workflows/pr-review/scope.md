# Confirm the stack

A single PR is a stack of one. Group PRs for the same feature, including across repositories. Keep unrelated work in separate stacks. Use the user's grouping if given. Otherwise start with the supplied links, relevant issues, PR descriptions and branch dependencies. Before confirmation, inspect a diff or source only to resolve an open membership question. Do not read originals for unrelated changes. Keep grouping checks read-only.

For each stack, show its PRs, proposed review scope and why they belong together. Explain any related PR that might belong and offer to include it. Treat it as context unless the user agrees to add it. Confirm the grouping and scope with the user before reviewing, even when both seem clear. Apply the same gate to a later scope expansion.

For each confirmed stack, match the task and PR links to the PR Review overview candidates. If several candidates fit that stack, show their names and progress or outcomes and ask the user to choose for that stack only. Resume any other stack with its own single match. For a stack without a match, create one private workspace after confirmation. Never create a batch workspace or carry decisions or permissions between stacks or workflows.

In each workspace, link the user's actual confirming reply using the [Workspace rules for decision evidence](../../shared/workspace.md#what-reached-each-agent). If a reliable link cannot be recovered, record the gap. Record the PRs in scope, their dependencies and any PRs used only as context. On return to an unchanged confirmed scope, keep the existing decision and reconcile the stack instead of asking again.
