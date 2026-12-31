#!/bin/bash
ts=$(( $(date +%s) / 900 % 9 ))
UNITS=("lotr-1" "lotr-2" "lotr-3" "lotr-4" "lotr-5" "lotr-6" "hobbit" "silmarillion-a" "silmarillion-b")
UNIT=${UNITS[$ts]}
echo "i=$ts unit=$UNIT"
printf "%s" "$UNIT" > unit.txt
cat unit.txt
