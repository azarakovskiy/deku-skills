# Deku

Deku helps you design changes and prepare them for review. The standalone skill does not need the Deku MCP server.

## Install

With Node.js 22.20 or later, run from your project:

```sh
npx skills add azarakovskiy/deku-skills --skill deku --agent universal
```

In OMP, run `/skill:deku` followed by your request. To load the installed copy explicitly, run `omp --skill .agents/skills/deku` from your project.

## Maintain

Keep the entry point and its references together in [`skills/deku/`](skills/deku/). Update affected [interaction cases](docs/use-cases.md) when behavior changes. Before publishing, install the candidate in an unrelated project and use OMP with only that copy to start a design and resume a synthetic pipeline. Check that the references resolve and prior decisions survive without an MCP server.

Let editors wrap Markdown prose. Do not hard-wrap it at 80 characters.
