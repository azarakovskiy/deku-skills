# Deku

Deku helps you design a change and prepare verified drafts, or understand and review someone else's PRs. The standalone skill does not need the Deku MCP server.

## Install

With Node.js 22.20 or later, run from your project:

```sh
npx skills add azarakovskiy/deku-skills --skill deku --agent universal
```

In OMP, run `/skill:deku` followed by your request. To load the installed copy explicitly, run `omp --skill .agents/skills/deku` from your project.

## Use

- To work on a change, say what you want to change. Agree on the design and plan, then give Deku permission to prepare drafts for human review. You publish and merge the PRs.
- To review a change, PR links alone are enough. Confirm which PRs belong together, even across repositories. Deku explains the change and recommends how deep to review. You can review independently before discussing findings. Deku submits only the feedback you explicitly authorize. You can also finish without posting.
- To return to earlier work, name the task or PRs and say whether you want a status answer, to continue or to look up a decision.

See the [interaction cases](docs/use-cases.md) for examples.

## Maintain

Keep the entry point and its references together in [`skills/deku/`](skills/deku/). Update affected [interaction cases](docs/use-cases.md) when behavior changes. Before publishing, install the candidate in an unrelated project and use OMP with only that copy to start a design, review a synthetic PR stack and resume saved work. Check that the references resolve and prior decisions survive without an MCP server.
