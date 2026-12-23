# Plan the change

Read the agreed Specification, the decisions and permissions recorded alongside it and any existing plan. Use what the user has already settled.

## Plan PRs for human review

Propose the fewest PRs a person can review thoroughly. For each PR, identify its repository, intended base and responsibility. Explain why its changes belong together. Group related PRs into stacks when that helps the user understand the change. Nest groups within or across repositories as needed.

Show the human review order separately from implementation, merge and deployment order. Identify code dependencies and explain which steps they constrain.

For each manual or irreversible operation, include instructions in the plan for the relevant PR: who does what, when it's safe to proceed and how to recover or what cannot be undone. Planning an operation doesn't authorize it.

## Map Internal tickets for execution

While planning, start the Internal-ticket graph in `progress.md`. Map the major assignments and their dependencies across repositories. Link each ticket to one planned PR. Several tickets can contribute to one PR.

Agents own the division of work. A fresh subagent can help assess assignment size while the user considers the PR plan.

## Before the user leaves

Show the plan. Explain how far work can proceed unattended, where the user will need to intervene or open another session, and which actions remain theirs.

Establish [plan agreement and execution permission](permission.md). Use [Asking questions](../../../methods/ask-questions.md) for missing decisions.
