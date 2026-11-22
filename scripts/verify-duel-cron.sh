#!/usr/bin/env bash
# ─── Arena duel scholar — every 15 minutes ───────────────────────────────────
# Picks two random fighters from the roster, runs the deterministic combat
# engine, and verifies the outcome against Tolkien's books. Nothing is
# persisted — pure validation, one JSON verdict per run on stdout.
#
# Installed by: sudo crontab -e  →
#   */15 * * * * /path/to/westmarch/scripts/verify-duel-cron.sh
#
# Provider: the FreeLLMAPI proxy (http://localhost:3001) that this host runs,
# authenticated with the key from ~/.pi/agent/auth.json.  Falls back to
# OPENAI_API_KEY / ANTHROPIC_API_KEY / GEMINI_API_KEY if those are set.
#
# Log: data/verify-duel-cron.log  (one line per run; non-PASS verdicts are
# flagged with the full JSON so an upset is traceable without re-running).

set -uo pipefail

PROJECT="$(cd "$(dirname "$0")/.." && pwd)"
LOG="$PROJECT/data/verify-duel-cron.log"

# ── provider credentials ──────────────────────────────────────────────────
AUTH="$HOME/.pi/agent/auth.json"
if [ -f "$AUTH" ]; then
  KEY=$(sed -n 's/.*"key"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$AUTH" | head -1)
  if [ -n "$KEY" ]; then
    export OPENAI_BASE_URL="http://localhost:3001"
    export OPENAI_API_KEY="$KEY"
  fi
fi

cd "$PROJECT" || { echo "[$(date -Is)] cannot cd to $PROJECT" >> "$LOG"; exit 1; }

echo "[$(date -Is)] verify-duel run start" >> "$LOG"
OUT=$(OPENAI_BASE_URL="${OPENAI_BASE_URL:-}" OPENAI_API_KEY="${OPENAI_API_KEY:-}" \
      bun scripts/verify-duel.ts 2>&1)
RC=$?
echo "[$(date -Is)] rc=$RC" >> "$LOG"
echo "$OUT" >> "$LOG"

# ── Alert on any non-PASS verdict or a flag_for_review ────────────────────
VERDICT=$(echo "$OUT" | sed -n 's/.*"verdict": *"\([^"]*\)".*/\1/p')
FLAG=$(echo "$OUT" | sed -n 's/.*"flag_for_review": *\(true\|false\).*/\1/p')
if [ "$RC" -ne 0 ] || [ -n "$VERDICT" ] && [ "$VERDICT" != "PASS" ] || [ "$FLAG" = "true" ]; then
  echo "[$(date -Is)] ⚠ ALERT: verdict=${VERDICT:-unknown} flag=${FLAG:-unknown}" >> "$LOG"
fi

exit $RC
