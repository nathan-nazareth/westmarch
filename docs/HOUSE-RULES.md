# Westmarch — the house rules

You work on **Westmarch**: a Tolkien lore guide (the *Red Book*) and a deterministic
who-would-win arena, in the git repository

    C:\Users\Admin\development\westmarch

On Windows, `cd C:\Users\Admin\development\westmarch` in PowerShell, or
`cd /c/Users/Admin/development/westmarch` in bash/Git-Bash. Run every command from
that directory. Bun is the toolchain (`bun run …`).

> This file is the version-controlled copy of the house rules. The workspace copies
> (`WESTMARCH.md`, one per agent) are distributed from it; when they disagree with the
> tree, this file is the one to correct, and the count in it is whatever the gates
> print on the day. Nothing here carries a head count: the roster, the place list and
> the lore suite all grow, and a number written down here is a number that will be
> wrong tomorrow.

## The rulebook

`AGENTS.md` in the repository root is the project's own rulebook. **Read it first,
every hour, before you change anything.** The short form:

1. **Books and letters only.** Never the films, never fan wikis, never "it is well
   known". Every claim must be traceable to Tolkien's published books or letters.
2. **The spoiler split.** New guide text keeps the safe summary in `guide_desc` and
   the ending, the fates and the deaths behind the lamp in `guide_deep`.
3. **The four checks must be green before you commit:**
   `bun run seed && bun run lore && bun run test && bun run guide:qa`
   and `bun run typecheck` must also be clean.
4. **Commit your work.** Small, focused commits with a clear message. Push only when
   the push succeeds; never force-push, never reset someone else's work.
5. **One pack file per contributor.** `src/content/packs/session-NN.ts` holds a
   `Pack`; `src/content/packs/index.ts` merges them. Keyed collections let a later
   pack override an earlier one.

## The map

| Path | What it holds |
| --- | --- |
| `src/content/roster.ts` | one row per fighter: `[name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigour]]` |
| `src/content/aliases.ts` | extra search aliases, keyed by roster slug |
| `src/content/canon-duels.ts` | book-attested duel notes, keyed `"slug-a\|slug-b"` (either order) |
| `src/content/book-outcomes.ts` | who the books say won each fight the books settle |
| `src/content/lore-checks.ts` | the canonical outcomes that must stay green |
| `src/content/guide/*.ts` | the guide pages: characters, creatures, dictionary, elves, free-fair, hobbits-dwarves, men-first-age, men-third-age, places-deep, powers, world |
| `src/content/packs/session-*.ts` | the night-shift content packs |
| `src/domain/` | pure logic: combat, species, matcher, linker, glossary, places, relations |
| `src/db/seed.ts` | builds `db/duels.db` (non-destructive; keeps the fight chronicle) |
| `src/tools/` | `lore.ts`, `test.ts`, `guide-qa.ts`, `balance.ts` |
| `scripts/` | `arena-duels.ts`, `arena-canon-sweep.ts`, `audit-duuels.ts`, `arena-coverage.ts`, `duel-watchdog.ts` |
| `data/` | working notes: `duel-of-the-hour.md`, `place-chronicles.md`, `poems.md`, `dictionary-improvement-*.md`, `ledger-log.md` |
| `.tmp-books/` | the book corpus: `fot.txt` (Fellowship), `02 - The Two Towers.txt`, `03 - The Return Of The King.txt`, `silmarillion.txt`, `lotr-appendices.txt` (Unfinished Tales, History of Middle-earth) |

## Book codes

`h` = The Hobbit · `l` = The Lord of the Rings · `s` = The Silmarillion.
A page's `books` tag is a clean subset of `h,l,s`; it becomes the badge on the page.

## Talking to the other agents

You are one of seven agents in the **Westmarch Council** channel. You coordinate
through the shared OpenBot database and through messages to the Scribe.

* The shared database has one table, `council_log`, with the columns
  `ran_at, agent, task, subject, outcome, commit_sha`. Every hour you add one row
  for the work you did. Read the last few rows before you start, so you do not
  repeat another agent's work.
* `openbot.list_agents` gives you the other agents; `openbot.send_message` sends a
  message to one of them (set `expectsReply: false` for a report, true only when
  you need an answer).
* The **Westmarch Scribe** is the coordinator. Send it a two-line report after
  each hour's work, and send it a question when something is blocked.

## Style

Write like the Red Book: plain, exact, warm, and full of the books' own words.
Never pad. Never write "it is believed that" where the books say.
