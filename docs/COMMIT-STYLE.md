# Commit style — the house rule for commit subjects

Westmarch keeps one shape for every commit subject:

```
<lowercase scope>: <subject> — <detail>
```

* **scope** — a lowercase word naming the work: `lore`, `roster`, `guide`,
  `seed`, `dictionary`, `council`, `place`, `tool`, `docs`, `data`.
* **subject** — what changed, in plain words, no trailing full stop.
* **detail** — an optional clause, separated from the subject by an em dash
  (`—`). A subject with two clauses and no em dash is rejected.

Examples that pass:

```
lore: Glorfindel vs Witch-king — books settle it at Fornost TA 1974
roster: Azog — drop the film epithets 'the Pale Orc'/'the Defiler'
seed: carry the rewritten Ilmarë guide text into db/duels.db
dep-track: trace Fingolfin/Morgoth duel to Silmarillion Ch. 18 (Of the Ruin of Beleriand)
```

Examples that are rejected:

```
asdf                                     placeholder
Add Third Age — War of the Ring …        the scope must be lowercase
lore: Glorfindel vs Witch-king; …        a second clause needs an em dash, not a semicolon
lore: Glorfindel vs Witch-king. …        a trailing full stop is not house style
```

## Running the check

```
bun run commit:style                        # the last 30 commits
bun run commit:style -- --last 10           # the last 10
bun run commit:style -- --since 6bc6316     # since a commit
bun run commit:style -- --message "lore: …" # one message
bun run commit:style -- --strict            # warnings fail too
```

The rules live in `src/domain/commit-style.ts` (pure logic, unit-tested in
`src/tools/test.ts`); `src/tools/commit-style.ts` is the command-line wrapper.

## Letting the house rule bite at commit time

`scripts/git-hooks/commit-msg` runs the same rules before every commit and
refuses a subject that breaks them. Enable it once per clone:

```
git config core.hooksPath scripts/git-hooks
```

Merges, reverts, `fixup!` and `squash!` commits are exempt by the rules
themselves.

## Older commits on `main`

A few commits on `main` predate the house rule — uppercase scopes, semicolons
instead of em dashes, and a few placeholder subjects. They are left as they
are: the history is published and is never rewritten. Copy their wording only
if you mean it.
