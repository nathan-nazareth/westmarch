#!/usr/bin/env bash
# Temporary helper: deterministic unit rotation for the cron fidelity pass.
now="$(date +%s)"
slot=$(( now / 900 % 9 ))
units=(lotr-1 lotr-2 lotr-3 lotr-4 lotr-5 lotr-6 hobbit silmarillion-a silmarillion-b)
echo "now=$now slot=$slot unit=${units[$slot]}"
