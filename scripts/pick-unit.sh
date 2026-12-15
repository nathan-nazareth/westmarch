#!/usr/bin/env bash
UNITS=(lotr-1 lotr-2 lotr-3 lotr-4 lotr-5 lotr-6 hobbit silmarillion-a silmarillion-b)
i=$(( $(date +%s) / 900 % 9 ))
printf '%s\n' "${UNITS[$i]}"
