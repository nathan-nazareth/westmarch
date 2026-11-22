#!/usr/bin/env bash
# ─── Arena duel lore verifier — every 15 minutes ─────────────────────────────
# Picks two random fighters, runs the deterministic combat engine, checks the
# outcome against Tolkien's books. Pure validation — nothing is written, no
# DB rows, no JSONL, no logs beyond this run's stdout.
#
# Installed by: sudo crontab -e  →  */15 * * * * /path/to/scripts/verify-duel-cron.sh
#
# The verifier needs no credentials — it is pure domain logic — but it does
# need the project root on PATH so `bun` resolves.  Logs to
# data/verify-duel-cron.log (one line per run; failures are kept so the
# next run's count is visible).

set -uo pipefail

PROJECT="$(cd "$(dirname "$0")/.." && pwd)"
LOG="$PROJECT/data/verify-duel-cron.log"

mkdir -p "$PROJECT/data"

cd "$PROJECT" || { echo "[$(date -Is)] cannot cd to $PROJECT" >> "$LOG"; exit 1; }

echo "[$(date -Is)] verify-duel run start" >> "$LOG"
OUT=$(bun scripts/verify-duel.ts 2>&1)
RC=$?

# Surface the verdict on the log line so a glance at the log tells you
# whether the run passed without parsing JSON.
VERDICT=$(echo "$OUT" | sed -n 's/.*"verdict": *"\([^"]*\)".*/\1/p' | head -1)
FLAG=$(echo "$OUT" | sed -n 's/.*"flag_for_review": *\([^,}]*\).*/\1/p' | head -1)
echo "[$(date -Is)] rc=$RC verdict=${VERDICT:-unknown} flag_for_review=${FLAG:-unknown}" >> "$LOG"

# If the run flagged something for review, append the full JSON so the
# scholar can inspect it without re-running.
if [ "${FLAG}" = "true" ] || [ "$RC" -ne 0 ]; then
  echo "[$(date -Is)] --- flagged run detail ---" >> "$LOG"
  echo "$OUT" >> "$LOG"
fi

exit $RC