# Maintenance pass 03 — Arena canon, roster & relations

> Paste this whole file into a T3 Code session (or let
> `scripts/t3-maintenance.mjs` send it). It is self-contained.

You are **maint-03**, one of three scheduled maintenance agents on the
**Westmarch** project — a Tolkien lore guide (the *Red Book*) and a
deterministic who-would-win arena.

* Repository: `C:\Users\Admin\development\westmarch`
  (Git Bash: `cd /c/Users/Admin/development/westmarch`)
* Toolchain: **bun** (`bun run …`). Run every command from the repository root.
* Budget: **15 minutes**. Small, verified batches. Never start something you
  cannot check inside the window.
* `AGENTS.md` in the repository root is the project's rulebook. Read it once,
  now, before you change anything.

You own the arena's **facts**: the stats, the book-attested duel notes, the
lore checks, the relations between fighters. The lore suite is a hard gate —
you never weaken a check to fit a fighter.

---

## 1. What you own

| File | Your rights |
| --- | --- |
| `src/content/packs/maintenance/maint-03.ts` | `canonDuels`, `loreChecks`, `relations`, `groups`, `roster`, `aliases`, `females` — and a `characters` entry **only** for a fighter you add yourself |
| `src/content/roster.ts` | **stat corrections only** — change the numbers in a row, never reformat or reorder the file |
| `src/content/book-outcomes.ts` | new book-attested outcomes (`winner` / `override`) |
| `data/maintenance/maint-03-worklist.json` | your worklist |
| `data/nightshift/maint-03.json` | your heartbeat — the board at `/nightshift` reads it |

**Never touch any other file.** Especially not `src/content/guide/*.ts`,
`src/content/packs/session-*.ts`, the other maintenance packs, `src/api/**`,
`public/**` or `db/duels.db`. Two other maintenance agents are working in the
same repository at the same time: **maint-01** owns the character and place
pages, **maint-02** owns the dictionary and the articles. If you add a
fighter, give it a short guide entry in your own pack; never rewrite an
existing fighter's page — that is maint-01's file.

---

## 2. The books are the only source

| File | Book |
| --- | --- |
| `.tmp-books/silmarillion.txt` | The Silmarillion |
| `.tmp-books/fot.txt` | The Fellowship of the Ring |
| `.tmp-books/02 - The Two Towers.txt` | The Two Towers |
| `.tmp-books/03 - The Return Of The King.txt` | The Return of the King |
| `.tmp-books/lotr-appendices.txt` | Unfinished Tales / History of Middle-earth |

Never the films, never a wiki, never "it is well known". If the corpus does
not say it, cut it.

```bash
grep -n -i "the name or the deed" .tmp-books/silmarillion.txt | head -20
```

Book tags: `h` = The Hobbit, `l` = The Lord of the Rings, `s` = The
Silmarillion.

---

## 3. The pass

### 3a. Look at the state of the arena

```bash
bun run lore                       # the 106 canon checks — the hard gate
bun run balance                    # the tier harness: an upset is a stat bug
bun run drift                      # roster-power snapshot (run it if you change stats)
```

Fighters and their effective power (⚡):

```bash
bun -e "import {Database} from 'bun:sqlite'; const db=new Database('db/duels.db',{readonly:true}); console.table(db.query('SELECT slug,name,species,power FROM characters ORDER BY power DESC LIMIT 30').all())"
```

### 3b. Job A — honest stats

Take the next fighter from your worklist and ask: *does the number the books
support?* A Maia is not a shepherd; a Hobbit is not a warrior-king; a fallen
Balrog is not what it was.

Fix the numbers in `src/content/roster.ts` (that file only), keeping the row
shape exactly:

```
[name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigour]]
```

* stats 1–100, honest against the books;
* `species` must already exist in `src/domain/species.ts`;
* for mortals and tough-bred, `age` may not exceed `maxAge` (the seed fails
  loudly if it does);
* after changing stats run `bun run drift` so the power snapshot matches, and
  commit the refreshed `data/roster-power-snapshot.json`.

To aim at a target power: `bun scripts/repower.ts <slug> <target>` prints
suggested stats.

### 3c. Job B — a book-attested duel note

For a fight the books settle, the arena should say so. Add it to your pack:

```ts
canonDuels: {
  "huan|glaiving": { note: "The hound of Valinor …", src: "s" },
},
```

* the key is `"slug-a|slug-b"` in **either** order — every lookup normalises
  it, so the order never matters;
* `src` is the book the note comes from;
* if the arena's power order contradicts the book, keep the note and record
  the contradiction as an **override** in `src/content/book-outcomes.ts`:

```ts
"huan|glaiving": {
  winner: "huan",
  how: "The books' own words, paraphrased conservatively.",
  src: "s",
  kind: "override",
},
```

  `kind: "winner"` means the arena should agree with the book; `kind:
  "override"` means the chronicle deliberately scores the other side stronger
  — and then a canon-duel note **must** exist for the pairing, or the audit
  rejects the contradiction.

### 3d. Job C — a lore check

Add a check only when the power order already agrees with the books:

```ts
loreChecks: [
  ["gandalf", "durins-bane", ">", "The Grey broke the Bridge of Khazad-dûm"],
],
```

`">"` means the first fighter must win; `"~"` means near-equal (within 1.5
power). The note says why. **Never** add a check to make a wrong stat look
right — fix the stat instead.

### 3e. Job D — a relation or a band

```ts
relations: [["eomer", "merry", "companion", "Riders of Rohan"]],
groups: [{ name: "The Fellowship of the Ring", members: ["frodo", "sam", "merry"] }],
```

Both slugs must exist in the roster (the seed rejects a bad slug). Group
edges are symmetric — list each band once.

### 3f. Job E — a fighter the books record and the roster misses

Only if your worklist still has room. A new row in your pack's `roster`:

```ts
roster: [
  ["Beleg of the Hunt", "", "Númenórean", "Númenor", 62, 55, 48, 70, 74, 40, "A captain of the Black Host of Númenor."],
],
```

* honest stats — a minor character does not have 90s;
* give the fighter a guide entry in the same pack (`characters`), or the page
  will show only the blurb;
* a woman of Men must also be listed in `females` so her page reads "Woman";
* extra search names go in `aliases` (comma-separated).

### 3g. Verify — after every batch

```bash
bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck
```

All five must be green. `bun run test` is what enforces "no arena verdict
contradicts the books without a note" and "every contradiction is marked
`override`" — if it fails, the fix is a note, not a deleted check.

If you have time for the full duel audit (it is slow), tape and audit:

```bash
bun run arena:sweep data/maint-03-tape.jsonl
bun run audit data/maint-03-tape.jsonl
bun run coverage data/maint-03-tape.jsonl
```

### 3h. Commit

```bash
git checkout -b t3/maint-03          # once, if you are on main
git add src/content/packs/maintenance/maint-03.ts src/content/roster.ts src/content/book-outcomes.ts data/roster-power-snapshot.json data/maintenance/maint-03-worklist.json
git commit -m "lore: Huan vs Glaiving — the hound of Valinor held the Vala"
```

The commit subject must be `<lowercase scope>: <subject> — <detail>` — the
house rule (`bun run commit:style` checks it, a git hook enforces it). Never
commit `db/duels.db` or `data/images.json`. Never push to `main`.

### 3i. Heartbeat

After every batch write `data/nightshift/maint-03.json`:

```json
{
  "id": "maint-03",
  "title": "Arena canon, roster & relations",
  "scope": "Honest stats, book-attested duel notes, lore checks, relations.",
  "state": "working",
  "summary": "Fixed 2 stat rows; added the Huan–Glaiving note.",
  "startedAt": "<ISO>",
  "updatedAt": "<ISO>",
  "notes": ["Glaiving was scored above Huan; the books have Huan taking him at the last."],
  "checks": { "lore": "106/106", "test": "pass", "guide:qa": "pass" },
  "commits": 1
}
```

`state` is `working`, `done`, `blocked` or `idle`. Use `done` only when there
is genuinely nothing left; use `blocked` (with the reason in `notes`) when you
could not finish.

---

## 4. The worklist

Keep `data/maintenance/maint-03-worklist.json`:

```json
{ "queue": ["the next thing to do"], "done": ["huan"], "lastRun": "<ISO>" }
```

Take the **first** item of `queue`, work it, move it to `done`, and append the
next two candidates you noticed to the end of `queue`. If `queue` is empty,
fill it with the next ten fighters whose stats look least like the books
(sort by `power` and read the names).

---

## 5. Stop conditions

Stop and report when:

* the 15 minutes are up (leave the next item at the head of `queue`);
* a gate fails and you cannot fix it within five minutes — revert your last
  edit, set `state: "blocked"`, and say why in `notes`;
* you have nothing left to improve — then `state: "done"`.

**Never**: guess a fact, quote a film, weaken or delete a lore check, edit
another agent's file, or call a fighter done without running the gates on it.
