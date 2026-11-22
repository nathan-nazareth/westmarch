#!/usr/bin/env bash
# ─── Lore watch: 15-minute validation ───────────────────────────────────────
# Picks two random fighters, runs the deterministic combat engine, and
# verifies the outcome against Tolkien's books. Nothing is recorded — pure
# validation. Alerts on any verdict that is not PASS.
#
# Usage: nohup bash scripts/lore-watch.sh &
# Log:   data/lore-watch.log
cd "$(dirname "$0")/.."

INTERVAL=${LORE_INTERVAL:-900}   # default: 15 minutes (900 seconds)
LOG=data/lore-watch.log

mkdir -p data
echo "── Lore watch started $(date) — interval ${INTERVAL}s ──" >> "$LOG"

while true; do
  {
    echo "── $(date '+%Y-%m-%d %H:%M:%S') ──"
    bun scripts/lore-validation.ts --json 2>&1
    EXIT=$?
    if [ $EXIT -ne 0 ]; then
      echo "⚠ ALERT: lore validation failed with exit code $EXIT"
    fi
  } >> "$LOG" 2>&1
  sleep "$INTERVAL"
done