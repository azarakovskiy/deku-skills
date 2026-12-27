# Confirm each stack

Use the user's groups. Otherwise group PRs by feature, even across repositories. One PR is a stack of one.

Until confirmation, read only what establishes scope. Start with links, issues, PR descriptions and branch dependencies. Read relevant diffs or source only if membership remains unclear.

For a possible addition or a choice between groupings, read [Asking questions](../../../methods/ask-questions.md). Show each stack's PRs, why they belong together and what to review. Explain possible additions and offer to include them. Keep them as context until the user agrees.

Confirm grouping and scope before review, even when clear. Confirm later changes too.

Each confirmed stack is a separate task. Until its pipeline is selected, use only PR Review overviews matching the task and PR links. Create one private workspace per unmatched stack.

In each workspace, record the PRs in scope, dependencies and context-only PRs. Link the confirming reply or say why it's missing.

For each newly matched pipeline, [reconcile the stack](../recovery.md#reconcile-the-stack) and [resume](../recovery.md#continue-on-request) with its own decisions and permissions.
