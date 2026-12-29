# Coordinate the work

Keep the [Internal-ticket graph](../plan/step.md#map-internal-tickets-for-execution) current. Track each ticket's PR and dependencies. Record assignment progress separately from confirmed integration.

Choose working branches to suit the delivery plan. Keep changes separable along agreed review boundaries even if you integrate them before constructing PR branches. If the PR split needs to change or a discovery challenges the design, [reopen only affected decisions](changes.md).

If the next assignment would strain your context, include the current graph in the [session handoff](../../../shared/handoff.md). If the user stays, use focused delegation and keep coordinating.

## Dispatch ready work

Before each dispatch, including corrections, [check shared context](../../../shared/coordination.md#check-shared-context) for linked work. Refine the ticket against the current integrated work. Split, combine or resize tickets within agreed PR boundaries. Leave the agent room to investigate, implement, check, review and correct the work.

Check [plan agreement and execution permission](../plan/permission.md). Release dependent work only when all prerequisites are present and verified together on the actual integrated revisions. Give those revisions to the worker.

Run independent assignments in parallel. Isolate their edits, builds and checks. [Prepare each assignment](assignments.md) and give it to a native subagent with [Implement the assignment](../../../methods/implement.md). Handle the handoff yourself.

## Act on results

For each returned change and each PR branch construction, [confirm integration](integration.md). Dispatch newly ready work as its dependencies clear.

If an agent, input or result is unavailable, identify the gap and what it prevents. Keep independent work moving, including checks.
