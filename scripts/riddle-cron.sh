#!/usr/bin/env bash
# ─── Riddle generator — every 15 minutes ─────────────────────────────────────
# Installed by: sudo crontab -e  →  */15 * * * * /path/to/scripts/riddle-cron.sh
#
# Provider: the FreeLLMAPI proxy (http://localhost:3001) that this host runs,
# authenticated with the key from ~/.pi/agent/auth.json.  Falls back to
# OPENAI_API_KEY / ANTHROPIC_API_KEY / GEMINI_API_KEY if those are set.
#
# Log: data/riddle-cron.log  (one line per run; failures are kept so the
# next run can pick up the same count rather than skipping a number).

set -uo pipefail

PROJECT="$(cd "$(dirname "$0")/.." && pwd)"
LOG="$PROJECT/data/riddle-cron.log"

# ── provider credentials ──────────────────────────────────────────────────
AUTH="$HOME/.pi/agent/auth.json"
if [ -f "$AUTH" ]; then
  KEY=$(sed -n 's/.*"key"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' "$AUTH" | head -1)
  if [ -n "$KEY" ]; then
    export OPENAI_BASE_URL="http://localhost:3001"
    export OPENAI_API_KEY="$KEY"
  fi
fi

# Allow a real provider to override the proxy (e.g. export OPENAI_API_KEY=sk-...)
: "${RIDDLE_MODEL:=auto}"

cd "$PROJECT" || { echo "[$(date -Is)] cannot cd to $PROJECT" >> "$LOG"; exit 1; }

echo "[$(date -Is)] riddle run start" >> "$LOG"
OUT=$(OPENAI_BASE_URL="${OPENAI_BASE_URL:-}" OPENAI_API_KEY="${OPENAI_API_KEY:-}" \
      RIDDLE_MODEL="$RIDDLE_MODEL" bun run riddle 2>&1)
RC=$?
echo "[$(date -Is)] rc=$RC $OUT" >> "$LOG"
exit $RC