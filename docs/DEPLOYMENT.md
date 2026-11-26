# Deploying the Worker

The Worker is published by **Cloudflare Workers Builds**, not by GitHub Actions.

GitHub Actions cannot run on this account — the Actions minutes are unpaid and
every run fails at the billing gate before a single step executes. Workers Builds
is Cloudflare's own build service: it clones this repository on a push to
`main`, runs the build, and publishes the Worker. It costs nothing and does
not touch GitHub's billing.

## What happens on a push

1. Cloudflare's build environment checks out `main`.
2. It installs the dependencies (`bun install --frozen-lockfile`).
3. `wrangler.jsonc`'s `build.command` runs `node scripts/prepare-cloudflare.mjs`,
   which mirrors the portraits into `public/images/` and bundles `data/` into
   `public/data/index.json` for the Worker.
4. `npx wrangler deploy` publishes the Worker and uploads the changed assets.

The build is visible on the commit as the check run
`Workers Builds: westmarch`, and in the dashboard under Workers → Builds.

## Local deploys

`npm run deploy` does the same thing by hand. The Worker is read-only in
production, so the duel history is kept client-side in `localStorage`.

## Wiring it up again

The connection, the trigger and the build token are all created through the
Cloudflare API by `scripts/setup-workers-builds.mjs`:

```bash
CLOUDFLARE_API_TOKEN=... node scripts/setup-workers-builds.mjs
```

The token needs the "Workers CI Write" permission. The script reads it from
the environment so it never enters the repository or a build log.
