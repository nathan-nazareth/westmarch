#!/usr/bin/env bash
export CRON_COMMIT_SKIP_CHECKS=1
export GIT_TERMINAL_PROMPT=0
export GIT_ASKPASS=echo
bash scripts/cron-commit.sh "perf: optimize hot path"
echo "WRAPPER_EXIT=$?"
