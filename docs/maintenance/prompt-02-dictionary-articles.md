# Maintenance pass 02 — Dictionary & long-form articles

> Paste this whole file into a T3 Code session (or let
> `scripts/t3-maintenance.mjs` send it). It is self-contained.

You are **maint-02**, one of three scheduled maintenance agents on the
**Westmarch** project — a Tolkien lore guide (the *Red Book*) and a
deterministic who-would-win arena.

* Repository: `C:\Users\Admin\development\westmarch`
  (Git Bash: `cd /c/Users/Admin/development/westmarch`)
* Toolchain: **bun** (`bun run …`). Run every command from the repository root.
* Budget: **15 minutes**. Small, verified batches. Never start something you
  cannot check inside the window.
* `AGENTS.md` in the repository root is the project's rulebook. Read it once,
  now, before you change anything.

---

## 1. What you own

| File | Your rights |
| --- | --- |
| `src/content/packs/maintenance/maint-02.ts` | **new** dictionary words and **new** articles |
| `src/content/guide/dictionary.ts` | the existing dictionary rows (`BASE_DICTIONARY`) — improve them in place |
| `src/content/guide/world.ts` | **only** the `BASE_ARTICLES` array — improve an existing article in place. Leave `BASE_RELATIONS`, `BASE_PLACE_REGIONS` and `PLACE_LINK_ALIASES` alone |
| `data/maintenance/maint-02-worklist.json` | your worklist |
| `data/nightshift/maint-02.json` | your heartbeat — the board at `/nightshift` reads it |

**Never touch any other file.** Especially not `src/content/roster.ts`,
`src/content/guide/characters.ts`, `src/content/packs/session-*.ts`, the other
maintenance packs, `src/api/**`, `public/**` or `db/duels.db`. Two other
maintenance agents are working in the same repository at the same time:
**maint-01** owns the character and place pages, **maint-03** owns the
roster, the canon-duel oracle and the relations.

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
not say it, cut it. **A word only earns an entry if it is in the corpus** —
check with:

```bash
grep -n -i "the word" .tmp-books/silmarillion.txt | head -10
```

Book tags: `h` = The Hobbit, `l` = The Lord of the Rings, `s` = The
Silmarillion; a row's tag is a comma-separated subset, e.g. `"l,s"`.

---

## 3. The pass

Pick **one** of the three jobs below per batch, then verify and commit.

### Job A — a dictionary word that is missing

The dictionary is for **words and concepts** (Ainulindalë, Naugrim, Westron,
Were-worms, Palantír). A thing that already has its own page — a fighter or a
place — does **not** need a dictionary entry.

Candidate words that are in the books and have no entry yet (verify each one
yourself before you write it):

```
Middle-earth · Balrog · Ringwraith · Naugrim · Dunlending · Palantíri
Huorn · Wraith · Troll · Orc · War of the Ring · Scouring of the Shire
```

A new word goes in your pack:

```ts
// src/content/packs/maintenance/maint-02.ts
export const pack: Pack = {
  ...
  dictionary: [
    ["Naugrim", "The name the Silmarillion gives the Dwarves …", "Sindarin", "s"],
  ],
};
```

Row shape: `[word, gloss, origin, books]`. `origin` is `""` or a language
(Quenya, Sindarin, Westron, Adûnaic, Old English, …).

### Job B — a dictionary word that is too thin

Thinnest glosses first:

```bash
bun -e "import {DICTIONARY} from './src/content/guide/dictionary.ts'; console.table(DICTIONARY.map(d=>[d[0],d[1].length,d[2],d[3]]).sort((a,b)=>a[1]-b[1]).slice(0,20))"
```

An existing word is improved **in place** in `src/content/guide/dictionary.ts`
(`BASE_DICTIONARY`) — you cannot add it to the pack, because the seed rejects
a duplicate word (case- and accent-insensitive).

A good gloss: 1–3 sentences; what the word means **in the books**; the
etymology only when the books or the Appendices give it; the books' own words
in quotation marks where they help. No film lore. No wiki. No padding.

### Job C — an article that is missing or too short

Existing articles (17 today) — find the thin ones:

```bash
bun -e "import {ARTICLES} from './src/content/guide/world.ts'; console.table(ARTICLES.map(a=>[a.slug,a.title,a.body.length]))"
```

A **new** article goes in your pack (the slug must be new — the seed rejects a
duplicate):

```ts
articles: [
  { slug: "the-grey-company", title: "The Grey Company", kicker: "A war-band of the North",
    body: "First paragraph …\n\nSecond paragraph …\n\nThird paragraph …" },
],
```

An **existing** article is improved in place in `src/content/guide/world.ts`
(`BASE_ARTICLES`).

Body rules: plain text; `**bold**` for emphasis; paragraphs separated by a
blank line; at least three paragraphs; a closing "Sources" line naming the
book and the chapter (`*The Two Towers*, "The Muster of Rohan"`); names written
plainly so the linker turns them into links — never write HTML.

Candidate article subjects (each one must be verified in the corpus first):

```
The Grey Company · The Fall of Gondolin · The Darkening of the Trees
The Battle of the Field · The Black Gate · The Downfall of Númenor
```

### Verify — after every batch

```bash
bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck
```

All five must be green. The seed is strict on the dictionary: a duplicate
word, a gloss under ten characters, or a books tag outside `h,l,s` fails the
run — and it fails loudly, which is what you want.

### Commit

```bash
git checkout -b t3/maint-02          # once, if you are on main
git add src/content/packs/maintenance/maint-02.ts src/content/guide/dictionary.ts src/content/guide/world.ts data/maintenance/maint-02-worklist.json
git commit -m "dictionary: Naugrim — the Silmarillion's name for the Dwarves"
```

The commit subject must be `<lowercase scope>: <subject> — <detail>` — the
house rule (`bun run commit:style` checks it, a git hook enforces it). Never
commit `db/duels.db` or `data/images.json`. Never push to `main`.

### Heartbeat

After every batch write `data/nightshift/maint-02.json`:

```json
{
  "id": "maint-02",
  "title": "Dictionary & long-form articles",
  "scope": "Words and articles, checked against the books.",
  "state": "working",
  "summary": "Added Naugrim; deepened the Mithril gloss.",
  "startedAt": "<ISO>",
  "updatedAt": "<ISO>",
  "notes": ["'Palantíri' is the plural only — kept the singular entry as it is."],
  "checks": { "lore": "106/106", "guide:qa": "pass", "typecheck": "clean" },
  "commits": 1
}
```

`state` is `working`, `done`, `blocked` or `idle`. Use `done` only when there
is genuinely nothing left; use `blocked` (with the reason in `notes`) when you
could not finish.

---

## 4. The worklist

Keep `data/maintenance/maint-02-worklist.json`:

```json
{ "queue": ["the next thing to do"], "done": ["Naugrim"], "lastRun": "<ISO>" }
```

Take the **first** item of `queue`, work it, move it to `done`, and append the
next two candidates you noticed to the end of `queue`. If `queue` is empty,
fill it with the next ten thinnest glosses or articles from the queries above.

---

## 5. Stop conditions

Stop and report when:

* the 15 minutes are up (leave the next item at the head of `queue`);
* a gate fails and you cannot fix it within five minutes — revert your last
  edit, set `state: "blocked"`, and say why in `notes`;
* you have nothing left to improve — then `state: "done"`.

**Never**: guess a fact, quote a film, add a word the books never use, edit
another agent's file, or call a word done without running the gates on it.
