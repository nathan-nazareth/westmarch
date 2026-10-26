#!/usr/bin/env bash
# ─── Balance watch: 10-hour soak ────────────────────────────────────────────
# Keeps randomly matching fighters in duels and checking each winner against
# the lore expectation (tier hierarchy + 55-check lore suite). Any upset is
# logged with the round number so it can be traced back.
#
# Usage: nohup bash scripts/balance-watch.sh &
# Log:   data/balance-watch.log
cd "$(dirname "$0")/.."

DURATION=${BALANCE_WATCH_SECONDS:-36000}   # default: 10 hours
INTERVAL=${BALANCE_WATCH_INTERVAL:-120}    # seconds between rounds
DUELS=${BALANCE_WATCH_DUELS:-2000}         # random duels per round

END=$(( $(date +%s) + DURATION ))
ROUND=0
mkdir -p data
LOG=data/balance-watch.log

echo "── Balance watch started $(date) — ${DURATION}s, ${DUELS} duels/round ──" >> "$LOG"
while [ "$(date +%s)" -lt "$END" ]; do
  ROUND=$((ROUND + 1))
  {
    echo "── round $ROUND — $(date '+%H:%M:%S') ──"
    bun run lore 2>&1 | tail -1
    BALANCE_SEED=$((RANDOM * 32768 + RANDOM)) bun src/balance.ts 1 "$DUELS" 2>&1 \
      | grep -E 'Round 1/|Sampled|audit|UPSET'
  } >> "$LOG"
  sleep "$INTERVAL"
done
echo "── Balance watch complete $(date) after $ROUND rounds ──" >> "$LOG"
