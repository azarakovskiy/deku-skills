# Deku

With Node.js 22.20 or later, run from your project:

```sh
npx skills add azarakovskiy/deku-skills --skill deku --agent universal
```

Live PR reviews require [isolated readers](skills/deku/workflows/pr-review/isolation.md). The bundled GitHub runner uses Node and a private local inference socket. Run `node --test tests/review.test.mjs` on Unix to check the boundary with simulated inputs.
