# Duel Lore Verifier

Every 15 minutes this routine picks two random fighters from the roster, runs
the deterministic combat engine, and checks the outcome against Tolkien's
books. Nothing is written — pure validation, one JSON verdict on stdout.

## What it checks

1. **Math** — raw power, age effect and effective power are reproduced to 2
   decimals against `src/domain/combat.ts`.
2. **Lore consistency** — impossible matchups are flagged (a mortal beating a
   Maia, a Dwarf beating a Balrog, a Hobbit beating a Nazgûl, the Witch-king
   beating Gandalf, Ungoliant-hungry losing to Morgoth-diminished, a 3000-year
   mortal with too much vigour).
3. **Book outcomes** — `src/content/book-outcomes.ts` is authoritative.
   `kind: "winner"` means the arena must agree; `kind: "override"` means the
   arena should disagree but a canon-duel note must exist to carry the nuance.
4. **Canon duels** — notes are context, not verdicts.
5. **Explanation** — names the winner and quotes both ⚡ values exactly.

## Usage

```bash
bun run verify-duel            # random pair
bun scripts/verify-duel.ts --pair gandalf durins-bane   # specific pairing
```

## Scheduling

### Cron (every 15 minutes)

```bash
# Add to crontab (crontab -e)
*/15 * * * * /path/to/westmarch/scripts/verify-duel.cron
```

### Systemd timer

Edit the service file to set your API key and paths, then:

```bash
sudo cp scripts/verify-duel.{service,timer} /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now verify-duel.timer
```

## Exit codes

- `0` — verdict `PASS` and no review flag.
- `1` — verdict is not `PASS`, or `flag_for_review: true`. A scheduler should
  alert on this so a scholar can read the JSON.

## Output

A single JSON object per run with `verdict`, `calculation_check`,
`lore_assessment`, `book_outcome_check`, `canon_note_check`,
`explanation_check`, `overall_confidence` and `flag_for_review`.