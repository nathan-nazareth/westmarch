#!/usr/bin/env bash
# ─── Set up 15-minute ZeroClaw cron routines ────────────────────────────────
# Each routine runs every 15 minutes as an agent-based prompt.
# Work only on main, start with pull, end with commit and push.
# Nothing is recorded or collected — run and done.
#
# Prerequisite: zeroclaw agents create sentinel  (already done)
# Run: bash scripts/setup-15min-routines.sh

set -euo pipefail

PROJECT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT"

cron_add() {
  local expr="$1"; shift
  local prompt="$1"; shift
  zeroclaw cron add "$expr" "$prompt" --agent sentinel --prompt --tz America/New_York "$@"
}

# 1 — Duel validator: one random duel every 15 min, verify vs Tolkien, adjust stats if needed
cron_add '*/15 * * * *' \
  "Every 15 minutes, run one arena duel between two random Westmarch fighters. Use the deterministic combat engine in src/domain to compute raw score, age effect, and effective power (⚡). Verify the result against Tolkien's works in src/content/book-outcomes.ts and src/content/canon-duels.ts. If the arena verdict contradicts the books without a canon-duels.ts note or an override marking, adjust the fighters' stats in src/content/roster.ts realistically (small, lore-justified stat tweaks only — never inventing new fighters or powers). Run: bun run seed && bun run lore && bun run test && bun run typecheck. Work only on branch main. Start with git pull, end with git commit and push. Do not record its work, do not collect bulk data, just run and be done."

# 2 — Red Book entry checker: random entry, verify accuracy, improve and expand
cron_add '*/15 * * * *' \
  "Every 15 minutes, pick a random entry from the Westmarch Red Book guide (src/content/guide/). Check if it is accurate against Tolkien's books and letters. If inaccurate or thin, improve and expand it — add book-cited detail, clickable cross-references to related people, and proper spoiler split (guide_desc safe summary, guide_deep for endings/fates). Run: bun run guide:qa && bun run typecheck. Work only on branch main. Start with git pull, end with git commit and push. Do not record its work, do not collect bulk data, just run and be done."

# 3 — UI improver: enhance the overall user interface
cron_add '*/15 * * * *' \
  "Every 15 minutes, improve the Westmarch overall user interface. Review public/theme.css, guide.css, and style.css plus the arena and guide SPA modules under public/js/. Apply consistent typography, radius scale, palette, and layout refinements per the shared foundations. Ensure no inline handlers or style attributes (strict CSP script-src 'self'). Run: bun run typecheck && bun run smoke. Work only on branch main. Start with git pull, end with git commit and push. Do not record its work, do not collect bulk data, just run and be done."

# 4 — UX improver: enhance the overall user experience
cron_add '*/15 * * * *' \
  "Every 15 minutes, improve the Westmarch overall user experience. Review the guide SPA (public/js/guide/) and arena SPA (public/js/arena/) for navigation flow, search, prefill, picker, tape, fight, history, and night-shift board usability. Use delegated listeners, no onclick attributes. Make interactions smoother, clearer, and more responsive. Run: bun run typecheck && bun run smoke. Work only on branch main. Start with git pull, end with git commit and push. Do not record its work, do not collect bulk data, just run and be done."

# 5 — Performance improver: enhance overall performance
cron_add '*/15 * * * *' \
  "Every 15 minutes, improve the Westmarch overall performance. Review the Bun server, the combat engine in src/domain/, the SQLite chronicle (db/duels.db) bounded by FIGHT_CAP/FIGHT_SLACK, and frontend asset delivery. Profile and optimize hot paths, reduce DB write amplification, minimize bundle size, and keep portrait delivery efficient. Run: bun run typecheck && bun run smoke. Work only on branch main. Start with git pull, end with git commit and push. Do not record its work, do not collect bulk data, just run and be done."

echo "All five 15-minute cron routines installed."
