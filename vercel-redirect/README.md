# Vercel redirect shim

`westmarch.vercel.app` is the project's **old** address. The app now lives on
Cloudflare Workers at <https://westmarch.n8-nazareth.workers.dev>, so this
folder turns the old Vercel domain into a permanent (308) redirect to the new
home.

## How it is wired

- The Vercel project `westmarch` (team `n8nazareth-6356s-projects`) has its
  **Root Directory** set to `vercel-redirect`. Every Git-connected deployment
  therefore builds *this folder only* — a few static files, no server build.
- `vercel.json` here holds the catch-all redirect:

  ```json
  { "source": "/(.*)", "destination": "https://westmarch.n8-nazareth.workers.dev/$1", "permanent": true }
  ```

  `$1` keeps the path (`/guide/appendices` → `/guide/appendices`), and Vercel
  keeps the query string, so old links and bookmarks still land on the right
  page.
- `index.html` is a belt-and-braces fallback: if the redirect rule is ever
  bypassed, the page meta-refreshes to the Worker.
- The repo root also carries a `vercel.json` with the same rule. That one is a
  **safety net**: if the project's Root Directory is ever cleared, a build of
  the repo root still redirects instead of serving the app's `server.ts`
  (a Bun server, which cannot run on Vercel's Node runtime and answers 500 on
  every route).

## Changing the destination

Edit the `destination` in **both** `vercel-redirect/vercel.json` and the repo
root `vercel.json`, then push. The Git integration redeploys, and the new
address takes over the `westmarch.vercel.app` alias.

## Deploying by hand

```bash
cd vercel-redirect
vercel link --yes --project westmarch   # once
vercel deploy --prod                     # takes the westmarch.vercel.app alias
```

## Why this folder exists at all

The Vercel deployment was retired in commit `e4f56d1` ("Move the deployment
from Vercel to Cloudflare Workers"), but the **project** stayed connected to
GitHub — so every push to `main` still produced a deployment. Vercel's
zero-config detected the repo's `server.ts` as a Node entrypoint, built it as a
serverless function, and that function (which imports `bun:sqlite`) answered
500 on every route. Worse, each new deployment took the
`westmarch.vercel.app` alias away from whatever was working.

Pointing the project at this folder makes every future deploy a static
redirect: fast, deterministic, and impossible for a repo build error to break.
