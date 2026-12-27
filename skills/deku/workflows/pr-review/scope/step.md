# Confirm the stack

Use the user's grouping if given. Otherwise group PRs for the same feature, including across repositories; keep unrelated changes separate. A single PR is a stack of one. Start from links, issues, PR descriptions and branch dependencies. Before confirmation, inspect a diff or source only to resolve membership, read-only and without opening originals for unrelated changes.

Show each stack's PRs, why they belong together and the proposed scope. Explain related PRs that might belong and offer to add them; use them only as context until the user agrees. Confirm grouping and scope before review, even when clear. Confirm any later expansion too.

Match each confirmed stack by task and PR links to its PR Review overview. Resolve competing matches for that stack only. Resume each unambiguous match. Create one private workspace per unmatched stack, not a batch workspace. Keep decisions and permissions separate.

Record the in-scope PRs, dependencies and context-only PRs. [Link the confirming reply](../../../shared/workspace.md#what-reached-each-agent) or record why the link is missing. On return, [reconcile the stack](../recovery.md#reconcile-the-stack) and keep an unchanged scope decision.
