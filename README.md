# Deku

To install with Node.js 22.20 or later, run from your project:

```sh
npx skills add azarakovskiy/deku-skills --skill deku --agent universal
```

Ask your agent to use Deku and describe the task. It needs the bundled files and private storage for ongoing work. Session logs and built-in subagents are optional. Some steps need an independent participant. See [Capabilities](skills/deku/SKILL.md#capabilities).

Live PR reviews require [isolated readers](skills/deku/workflows/pr-review/isolation.md). The bundled GitHub runner uses Node and a private local inference socket. Run `node --test tests/review.test.mjs` on Unix to check the boundary with simulated inputs.
