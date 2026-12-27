# Deku

Deku helps you design a change and prepare verified drafts, or understand and review someone else's PRs. The standalone skill does not need the Deku MCP server.

## Install

With Node.js 22.20 or later, run from your project:

```sh
npx skills add azarakovskiy/deku-skills --skill deku --agent universal
```

In OMP, run `/skill:deku` followed by your request. To load the installed copy explicitly, run `omp --skill .agents/skills/deku` from your project.

## Use

- To deliver a change or address feedback on your PRs, say what you want to change. Deku helps you agree on the design and plan, then prepare drafts for human review with your permission. You publish and merge the PRs.
- To review a change, give Deku one or more PR links. Confirm the scope of each stack, including PRs that belong together across repositories. Deku briefs you, recommends how deep to review and helps you discuss the findings. You can review independently first. Deku submits only the feedback you explicitly authorize; you can also finish without posting.
- To return to earlier work, name the task or PRs and say whether you want a status answer, to continue or to look up a decision.

See the [interaction cases](docs/use-cases.md) for examples.

## Maintain

Keep the entry point and its references together in [`skills/deku/`](skills/deku/). Update affected [interaction cases](docs/use-cases.md) when behavior changes. Before publishing, install the candidate in an unrelated project and use OMP with only that copy to start a design, review a synthetic PR stack and resume saved work. Check that the references resolve and prior decisions survive without an MCP server.
