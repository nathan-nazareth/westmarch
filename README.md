# Westmarch

[![CI](https://github.com/nathan-nazareth/westmarch/actions/workflows/ci.yml/badge.svg)](https://github.com/nathan-nazareth/westmarch/actions/workflows/ci.yml)

Enter two Middle-earth fighters, click **Resolve**, and see who prevails — a
fair, deterministic verdict every time. Every warrior of the roster (The
Silmarillion, The Hobbit, the LOTR trilogy) lives in a SQLite database with
combat stats and species-aware aging. The roster's size is printed by
`bun run seed`.

## Quick start

Requires [Bun](https://bun.sh) (no other dependencies):

```bash
bun run seed   # build the database from the roster (db/duels.db)
bun start      # serve the app at http://localhost:3000
```

(`bun start` also auto-seeds an empty database, so the seed step is optional.)

The reader-request form needs somewhere to send its letters. Copy
`.env.example` to `.env` and fill in one of the two providers; without it
the site still works, and the reader gets a ready-written letter to send by
hand instead.

### Checks

```bash
bun run verify      # seed + unit tests + guide QA + css lint
bun run typecheck   # tsc --noEmit
bun run smoke       # drives the real app in headless Chrome (start the server first)
```

`bun run smoke` opens every guide page, flips the spoiler gate, searches,
resolves a duel, and checks every portrait — reporting any console error or
failed request. Point it at a deployed site with
`node scripts/smoke-test.mjs https://<your-worker-host>`.

## Adding pictures

Drop an image into `images/` named after the fighter — matching is forgiving
(case, spaces, apostrophes, accents all ignored):

```
images/gandalf.jpg
images/Durins Bane.png
images/Éowyn.webp
```

Supported: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.svg`. Background-removed
PNGs look best. No restart needed — the portrait updates on the next page
refresh. If no picture exists yet, the app renders a generated monogram
placeholder. Any fighter's slug shows in the URL of their portrait
(`/api/portrait/<slug>`).

## Legal

Westmarch is an **unofficial, non-commercial fan project**. It is not
affiliated with, endorsed by, or connected to the Tolkien Estate, Middle-earth
Enterprises, or any rights holder. All original artwork belongs to the site
author. Only use artwork you created, own, or have permission to use.

## How the winner is decided

Each fighter's **effective power** is computed from six stats stored in SQLite:

| Stat | Weight |
|---|---|
| Weapon skill | 24% |
| Physical strength | 21% |
| Experience | 20% |
| Mental strength | 19% |
| Agility | 16% |

No single stat decides a duel — the weights are shown on every stat bar in
the UI. **Outcomes are deterministic**: the higher effective power always
wins, so any matchup resolves the same way every time (ties break by raw
talent, then strength, then name). The winner also gets a generated
explanation of *why* they won, comparing the two fighters' actual numbers.

…then multiplied by an **age factor** based on their species' lifespan rules:

- **Immortals** (Elves, Maiar, Valar, Ents, Dragons…) — power only *grows*
  with age, never declines. Young elves are weaker; Círdan is terrifying.
- **Tough-bred** (Dwarves — total lifespan 700 and they usually die fighting,
  so old age barely slows them; also trolls, orcs, eagles) — rise to a long
  plateau and barely fade at the very end.
- **Mortals** (Men, Hobbits) — peak around 30% of their expected lifespan,
  then decline. Númenóreans simply have far longer lifespans (500) than
  common Men (90), so their peak lasts decades longer.

Click **Resolve**, and the fighter with the higher effective power wins — every
time, no luck involved. Each matchup is recorded and shown in "Recent
Matchups".

## The Red Book (the guide)

`/guide` is an in-world reading room: a plain, correct guide to the people and
places of the books, for newcomers and Tolkien experts alike.

- **Every fighter and every place the books name**, each with a safe description, an optional
  ending behind the spoiler lamp (🕯️ off by default), and book tags showing
  where you meet them (The Hobbit / The Lord of the Rings / The Silmarillion).
- **Related people are clickable** — descriptions auto-link every name, and
  each page groups family, companions and foes at the foot.
- **The contents page** lists everything: people by kind, places by region,
  plus short articles (where to start, the Three Ages, how to say the names).
- Names are written plainly; epithet aliases never mislink, and a page never
  links to itself. Run `bun run guide:qa` after editing any guide text.

## How the code is laid out

```
src/content/   the canon — roster, aliases, guide text, canon duels
src/domain/    pure logic — combat, matcher, linker, glossary, places
src/db/        database handle and seeding
src/tools/     command-line checks — test, guide-qa, check, css-lint, css-fix
src/api/       the HTTP layer: one router, three adapters (Bun, Cloudflare, tests)
public/js/     the two front ends, as ES modules (guide/ and arena/)
public/theme.css  shared foundations: reset, type stacks, radius scale
```

Every server — the local Bun one, the Cloudflare Worker — is a thin adapter
over the same router in `src/api/router.ts`, so a route is written once.

## Deployment (Cloudflare Workers)

The site lives on Cloudflare: the pages, styles and portraits are served from
the Workers asset pipeline, and `/api/*` runs in a Worker.

```bash
bun run seed       # the database is committed, but reseed after roster changes
npm run prepare:cf # mirror images/ → public/images/, refresh the portrait
                   # manifest, render the share cards, bundle data/ for the Worker
npm run deploy     # prepare, then wrangler deploy
npm run dev:cf     # run the Worker locally against workerd
bun run parity     # compare the deployed site against the repo
bun run deploy:prod # deploy the Worker and record the live host
```

`bun run deploy:prod` is the one to use for production. It deploys the Worker
under a Cloudflare *temporary* account, writes the resulting hostname and the
account's expiry to `.westmarch-prod-host` (untracked), and is a no-op when
production already answers and the account is still valid. That account's
token expires about an hour after it is created, and when it does the
`workers.dev` hostname stops resolving — so production needs a fresh account
roughly hourly. `bun run deploy:prod --force` redeploys regardless.

The Worker has no filesystem, so everything it serves is bundled into its
script: `db/duels.db` (opened through SQLite compiled to WebAssembly) and the
`data/` directory (the verse pages and the night-shift board) are packaged at
build time by `scripts/prepare-cloudflare.mjs`. The deployment is read-only, so
duel history lives in the visitor's browser — as it did before.

`wrangler.jsonc` holds the Worker configuration: the asset directory, the
`/api/*` routing, the module rules that read the database and the SQLite
WebAssembly binary as bytes, and the `build` command that prepares the assets
before every deploy. `public/_headers` carries the security headers for the
static pages and `public/_redirects` maps `/`, `/guide/…`, `/arena` and
`/nightshift` onto their pages.

Because wrangler runs the preparation itself, the Cloudflare project's
**deploy command** can simply be `npx wrangler deploy` (or `npm run deploy`,
which prepares first and then deploys).

To check a deployment against the repo — roster count, places, articles and
the verse pages — run the parity script against its host:

```bash
bun run scripts/production-parity.ts https://<your-worker-host>
# or: WESTMATCH_PROD_BASE=https://<your-worker-host> bun run scripts/production-parity.ts
```

The script reads the live host from `.westmarch-prod-host` (first line) when
neither the argument nor `WESTMATCH_PROD_BASE` is given, so a plain
`bun run scripts/production-parity.ts` checks whatever is deployed now. That
file is untracked on purpose: the temporary Cloudflare account it names
expires about an hour after it is created, and every redeploy under a fresh
account gets a new `workers.dev` hostname.

### Adding content in parallel

Ten sessions can add content at once without colliding: each owns one file in
`src/content/packs/`, and `src/content/packs/index.ts` merges them into the
collections the app reads.

```bash
bun run shift:start 8   # start an 8-hour shift: sets the window, creates the ten status files
bun start               # serve the app
```

Open **http://localhost:3000/nightshift** — the live board shows the
countdown and each session's progress. The runbook with the ten prompts is in
[`docs/NIGHT-SHIFT.md`](docs/NIGHT-SHIFT.md).

## API

| Route | Description |
|---|---|
| `GET /api/search?q=gan` | Search fighters by name or alias (diacritic-insensitive) |
| `GET /api/character/:slug` | Full stat block for one fighter |
| `GET /api/portrait/:slug` | Real picture from `images/` or generated placeholder |
| `POST /api/fight {a, b}` | Resolve a matchup and record the result |
| `GET /api/fights` | Last 8 matchups |
| `GET /api/stats` | Roster & matchup counts |
| `GET /api/guide/index` | Every person, place and article — builds the contents page |
| `GET /api/guide/character/:slug` | Guide entry: description, endings, relations, book tags |
| `GET /api/guide/place/:slug` | Guide entry for a place (with its contents-page region) |
| `GET /api/guide/article/:slug` | Long-form guide article (reading order, pronunciation…) |
| `GET /api/guide/search?q=gor` | People *and* places for the guide's search box |

## Notes

- Ages are best canon estimates where the books give them and reasonable
  approximations elsewhere.
- Run `bun run test` for the unit suite (matcher, combat, linker, place join,
  canon-duel integrity - the canon contract, which prints how many canonical
  outcomes it holds),
  and `bun run guide:qa` scans the guide content itself.
- When the books record an actual duel between the two picks, the verdict
  quotes it - tagged with the book it comes from.
- Reset the database any time with `bun run seed`.
- The site is served with a strict Content-Security-Policy (`script-src 'self'`,
  no inline scripts or styles), plus HSTS, `nosniff`, `X-Frame-Options: DENY`
  and a restrictive Permissions-Policy.
