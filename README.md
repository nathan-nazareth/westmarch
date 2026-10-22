# ⚔️ Middle-earth Duels

Type in two fighters, hit **FIGHT**, and watch one of them vanish in smoke.
200 Middle-earth warriors (LOTR / The Hobbit / The Silmarillion) live in a
SQLite database with combat stats and species-aware aging.

## Quick start

Requires [Bun](https://bun.sh) (no other dependencies):

```bash
bun run seed   # build the database from the 200-warrior roster (db/duels.db)
bun start      # serve the app at http://localhost:3000
```

(`bun start` also auto-seeds an empty database, so the seed step is optional.)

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

Middle-earth Duels is an **unofficial, non-commercial fan project**. It is not
affiliated with, endorsed by, or connected to the Tolkien Estate, Middle-earth
Enterprises, or any rights holder. Only use artwork you created, own, or have
permission to use.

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

When you click FIGHT, the fighter with the higher effective power wins —
every time, no luck involved. Every duel is recorded in the `fights` table
and shown in "Recent Duels".

## API

| Route | Description |
|---|---|
| `GET /api/search?q=gan` | Search fighters by name or alias (diacritic-insensitive) |
| `GET /api/character/:slug` | Full stat block for one fighter |
| `GET /api/portrait/:slug` | Real picture from `images/` or generated placeholder |
| `POST /api/fight {a, b}` | Resolve a duel and record it |
| `GET /api/fights` | Last 8 duels |
| `GET /api/stats` | Roster & duel counts |

## Notes

- Ages are best canon estimates where the books give them and reasonable
  approximations elsewhere.
- Reset the database any time with `bun run seed`.
