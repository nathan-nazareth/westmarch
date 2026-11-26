# AGENTS.md

## Overview

This file provides guidance for coding agents working on the Westmarch project. It covers the architecture, workflows, and rules to follow when making changes.

## Architecture

### Source layout (`src/`)

| Folder | Holds |
|---|---|
| `src/content/` | The canon: roster, aliases, guide text, canon duels, lore checks. Pure data — no logic. |
| `src/domain/` | Pure domain logic: combat, species, matcher, linker, glossary, places, relations. No I/O. |
| `src/db/` | Database handle (`index.ts`), seeding (`seed.ts`) and the bounded fight chronicle (`chronicle.ts`). Bun-only (`bun:sqlite`). |
| `src/tools/` | CLI tools run by `bun run …`: lore, test, guide-qa, balance. |
| `src/api/` | The HTTP layer: `router.ts` (every route, once), `platform.ts` (the seam), `portrait.ts` (SVG placeholder). |

### Server

- **Local Development**: Bun server (`server.ts`) — a thin adapter over `src/api/router.ts`.
- **Production**: Cloudflare Worker (`worker/index.ts`) — the other thin adapter over the same router; read-only DB, client-side duel history via localStorage. The pages, styles and portraits are served by the Workers asset pipeline (`public/`), not the Worker.
- **One implementation, two adapters**: all route logic lives in `src/api/router.ts`. The two servers differ only in database driver, writability, portrait delivery and where `data/` lives — all expressed through the `Platform` interface in `src/api/platform.ts`. Never duplicate a route in an adapter.
- **The Worker has no filesystem**: `db/duels.db` is bundled into the script and opened through SQLite compiled to WebAssembly (sql.js, compiled at build time — a Worker may not compile WebAssembly at runtime); the `data/` directory is bundled as `public/data/index.json` by `scripts/prepare-cloudflare.mjs` and read through the assets binding.

### Database

- **Schema**: `characters`, `fights`, `places`, `relations`, `articles`, `dictionary`, `requests`.
- **Combat Model**: 5 weighted stats → raw score → × age effect → effective power (⚡). Deterministic winner, generated explanation. Three vigour curves (Immortal/Tough/Mortal) in `src/domain/species.ts`.

### Roster

- **Data**: one row per fighter - `[name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigour]]` - in `src/content/roster.ts` (the count is printed by `bun run seed`).
- **Two forms**: Melkor exists as `melkor-prime` (peak) and `morgoth-diminished` (late First Age); Ungoliant as `ungoliant-hungry` (bloated with the Two Trees' light) and `ungoliant-unlight` (her shadow-weaver form). Their standings are fixed by `valar_rankings.md`.
- **Canon Duels**: `src/content/canon-duels.ts` — book-attested duel notes surfaced under arena verdicts (`canonNote(a, b)`, order-independent). Books only.
- **Place Join**: `src/domain/places.ts` — faction ↔ place matching for place-page "In the arena" casts and character homeland links.
- **Portrait matching**: `src/portrait.js` — the single canonical rule for which image belongs to whom (slug, name or any alias; case/accent/space insensitive). Used by the servers, the manifest generator and the build script. Plain JS so every runtime can import it.

### Lore Regression Suite

- **Suite**: the canonical outcomes in `src/content/lore-checks.ts` must stay green (the run prints how many it holds); `src/tools/guide-qa.ts` scans every guide page, and `src/tools/test.ts` runs the unit tests.
- **Book outcomes**: `src/content/book-outcomes.ts` records who the books say won each fight the books settle, so the arena can be checked against Tolkien rather than against our own opinions.
- **Pairing keys are order-independent**: every lookup (`bookOutcome()`, `canonNote()`) normalises "a|b" to sorted order, so the order a key is written in never matters. The unit tests assert every pairing resolves both ways round - a key that only resolves one way is one the oracle silently never checks.

### Frontend

- **Guide SPA**: ES modules under `public/js/guide/` (`core`, `home`, `pages`, `glossary`, `verse`, `dictionary`, `request`, `main`). Entry point `main.js`.
- **Arena SPA**: ES modules under `public/js/arena/` (`core`, `search`, `roster`, `prefill`, `picker`, `tape`, `fight`, `history`, `main`). Entry point `main.js`.
- **Night-shift board**: `public/nightshift.html` + `public/nightshift.js` — the live board for a parallel shift, at `/nightshift`.
- **Styling**: `public/theme.css` holds the shared foundations (reset, type stacks, radius scale); `guide.css` and `style.css` hold each page's own palette.
- **Portraits**: a generated SVG monogram when no image is dropped in `images/`.
- **No inline handlers**: the Content-Security-Policy is strict (`script-src 'self'`), so no `onclick=` attributes and no `style=` attributes. Use delegated listeners (see `public/js/guide/main.js`) and CSS classes.

### Content packs

- **One file per contributor**: `src/content/packs/session-NN.ts` holds a `Pack` (see `src/content/packs/types.ts`). `src/content/packs/index.ts` merges them into the collections the app reads, so ten sessions can add content in parallel without ever touching the same file.
- **Fields**: `places`, `placeRegions`, `placeDeep`, `placeAliases`, `characters`, `dictionary`, `articles`, `roster`, `aliases`, `females`, `relations`, `groups`, `canonDuels`, `loreChecks`.
- **Merge order**: keyed collections let a later pack override an earlier one — that is how a session deepens an existing character's page rather than duplicating it.
- The seed's fail-fast checks reject anything that does not resolve (a relation naming a fighter who does not exist, a place with no region, a canon duel naming an unknown slug).

## Workflows

### Adding a Fighter

1. Add the fighter to `src/content/roster.ts`.
2. Run `bun run seed` to update the database.
3. Add a portrait image to `images/` named after the fighter.
4. Run `bun run lore` to ensure the fighter fits canon.

### Changing Stats

1. Update the stats in `src/content/roster.ts`.
2. Run `bun run seed` to update the database.
3. Run `bun run lore` to ensure the changes fit canon.

### Running the Lore Suite

1. Run `bun run lore` to check the canonical outcomes.
2. Ensure all outcomes are green.

### Adding a Canon Duel Note

1. Add the note to `src/content/canon-duels.ts` (key `"slug-a|slug-b"` in any order). Source the wording from the books only; cite `src: h | l | s`. If the book's outcome contradicts the power order, keep the note but do NOT add a `lore-checks.ts` check — the note carries the nuance.
2. Run `bun run test` (key/slug integrity is checked). No reseed needed — the map ships via the API handlers, not the database.

### Recording a Book-Attested Outcome

`src/content/book-outcomes.ts` records who the books say won each fight the books settle. It is the oracle the duel audit uses.

1. Add the pairing with `winner`, `how` (the books' own words, paraphrased conservatively), `src` and `kind`.
2. `kind: "winner"` — the arena should agree with the book.
3. `kind: "override"` — the chronicle deliberately scores the other side stronger (a Maia above the hound that held him). A `canon-duels.ts` note must exist for the pairing; the audit rejects a silent contradiction.
4. `bun run test` enforces: every pairing resolves to a roster slug, no arena verdict contradicts the books without a note, and every contradiction is marked `override`.

### Auditing a Duel Run

1. `bun run arena 45 data/arena-duels-run.jsonl` - drives the live arena with random matchups for 45 minutes and tapes every verdict as JSONL.
2. `bun run arena:sweep data/arena-duels-run.jsonl` - fights every pairing the books settle (plus every canon-duel note and every strict lore check) in both orders, so a rare matchup can never go unexercised. Run it against the same tape as the random run; the audit then reads both.
3. `bun run audit data/arena-duels-run.jsonl` - re-resolves every verdict and checks it against the lore suite, the transitive canon, the book outcomes, and four engine invariants (reproducibility, order-independence, power arithmetic, and that the generated explanation names the winner and quotes both powers). Exit code is non-zero on any fault.
4. `bun run coverage data/arena-duels-run.jsonl` - checks the tape itself: every pairing the books settle must have been run, and every book outcome and canon-duel note must be reachable from either fighter's side (an unreachable key is one the oracle silently never judges).
5. `bun run watchdog 0.75` - the balance harness: one sweep a minute, each sweep seeded differently so successive sweeps explore new pairings.

All five tools open `db/duels.db` read-only with a `busy_timeout`, so they can be run while the arena server is up and writing fight rows.

### The Chronicle

`db/duels.db` is committed to the repository and bundled into the Cloudflare
Worker, so the `fights` table cannot be allowed to grow without bound: an hour
of arena dueling writes ~110,000 rows. The chronicle is therefore bounded, and
keeps two numbers apart (`src/domain/chronicle.ts`):

- **the rows kept** — the newest `FIGHT_CAP` (4,096) fights, trimmed in
  batches of `FIGHT_SLACK` (4,096) so the duel path stays cheap;
- **the duels judged** — `MAX(id)`, because ids come from `AUTOINCREMENT` and
  are never reused, so the highest id counts every duel ever fought even after
  the old rows are gone. This is what `/api/stats` reports.

`bun run seed` is **non-destructive**: it upserts the roster keyed by slug, so
every fighter keeps their row id and the chronicle stays attached to the right
names. It rebuilds the content tables (places, relations, articles, the
book half of the dictionary) in place, and keeps a reader's own dictionary
entries. It used to `DROP` every table, which wiped the chronicle, reassigned
`characters.id` and made a live dev server answer 500 with
`no such table: characters` until it was restarted.

### Running All Checks

1. `bun run seed && bun run lore && bun run test && bun run guide:qa` — all four must be green before finishing any change.
2. `bun run typecheck` — the TypeScript compiler must be clean.
3. `bun run smoke` — drives the real app in headless Chrome (needs the server running: `bun start` in another shell). Checks every guide page, the spoiler gate, search, a full duel, every portrait, and the night-shift board.
4. For guide-content edits, also run `bun run guide:qa` (checks the auto-linker, book tags and contents-page regions across every Red Book page).

### Running a Parallel Night Shift

Ten sessions can add content at once without colliding, because each owns one
pack file. See **`docs/NIGHT-SHIFT.md`** for the full runbook and the ten
prompts.

```bash
bun run shift:start 8    # set the shift window and create the ten status files
bun start                # serve the app
# open http://localhost:3000/nightshift — the live board and countdown
```

Each session writes `data/nightshift/session-NN.json`; the board reads those
files, so progress is visible without any polling. A session is "done" only
when it says so and its checks pass — the board never assumes.

### Deploying to Cloudflare

1. Run `bun run seed` to update the database (it is committed, and the Worker bundles it). The seed is non-destructive — it keeps the fight chronicle and every fighter's row id.
2. Run `npm run prepare:cf` to mirror the portraits and bundle the `data/` directory.
3. Run `npm run deploy` (prepare + `npx wrangler deploy`) to deploy the Worker.
4. Run `node scripts/smoke-test.mjs https://<your-worker-host>` against the live site.

`wrangler.jsonc` carries a `build` command (`node scripts/prepare-cloudflare.mjs`), so wrangler prepares the assets before every deploy — the Cloudflare project's **deploy command** can simply be `npx wrangler deploy`. Set the reader-request secrets (`FORMSPREE_ENDPOINT` or `RESEND_API_KEY` + `REQUEST_EMAIL`) as Worker secrets or vars.

## Rules

1. **Commit and Push**: Always commit and push after making changes.
2. **Verify on Cloudflare**: Verify the build passes (`npx wrangler deploy --dry-run`) before pushing.
3. **Canon Source**: Never add things based on biases or movies, only books and letters.
4. **Images**: Always commit and push after adding images to `images/`. (`public/images/` is a build artifact — do not commit it; `scripts/prepare-cloudflare.mjs` mirrors it at build time.)
5. **Lore Suite**: Run `bun run lore` before finishing any character edit.
6. **Guide Content**: new guide text must respect the spoiler split — safe summary in `guide_desc`, endings and fates in `guide_deep`.
7. **One route, one place**: never re-implement a route in `server.ts` or `api/[...path].ts` — change `src/api/router.ts`.
8. **Scratch files**: never leave a scratch script in the root of the tree — the routines commit from the root. Put one-off scripts in `scripts/` and delete them when done. Root-level `tmp-*` is ignored by `.gitignore` as a backstop.
9. **Never commit another actor's work**: `scripts/cron-commit.sh` stages with `git add -u` plus an explicit `CRON_COMMIT_PATHS` allowlist. Never use `git add -A` in the shared worktree — it commits whatever another session left dirty.

## Additional Information

- **Guide Content**: Make the Red Book content simple, mention related people with clickable words, and structure it well.
- **Guide Schema**: a guide entry is exactly `[bookTag, desc, deep]` — `seed.ts` reads `guide[1]` (safe summary) and `guide[2]` (spoiler-gated ending) and ignores anything past the third element. An entry with a 4th element silently loses its deep text from the page. `scripts/repair-guide.js` folds such entries back into three elements; it is idempotent, so it is safe to re-run.
- **Line endings**: `.gitattributes` keeps `data/*.md` and all source files LF. The verse parsers split on `\n\n`, so CRLF would break them.
- **Wrangler CLI**: `wrangler` is a dev dependency; run `npm run deploy` to verify the build passes.

## Conclusion

This file provides a comprehensive guide for coding agents working on the Westmarch project. Follow the workflows and rules to ensure the project remains consistent and canon-aligned.
