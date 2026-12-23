# smoller-arcade

A [Vite+](https://viteplus.dev) monorepo, with apps in `apps/` and shared packages in `packages/`. The web app in `apps/website` is built with [Effect](https://effect.website) and Effect UI (`effect/ui`).

## Setup

[Install the `vp` CLI](https://viteplus.dev/guide/). It downloads the Node.js and pnpm versions pinned in `package.json`.

```bash
vp install
vp run dev
```

Run `vp run ready` to format-check, lint, type-check, test and build everything.

`vp install` also sets up a pre-commit hook that formats, lints and type-checks staged files. To skip it once, use `git commit --no-verify`. GitHub Actions runs the same checks and the tests on every push.
