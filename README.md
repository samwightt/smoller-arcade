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

## Multiplayer and deployment

`packages/server` holds `Room`, a [PartyServer](https://github.com/cloudflare/partykit) Durable Object. The Worker in `apps/website/worker` exports it and serves rooms at `/parties/room/:name`, next to the web app. `vp run dev` runs all of it locally. Messages are defined with Effect Schema in `packages/server/src/protocol.ts`, and `packages/typed-party` uses them to type and check both ends of the connection. Cloudflare settings are in `apps/website/cloudflare.config.ts`.

```bash
vp -C apps/website exec cf auth login   # once
vp run website#deploy
```
