#!/usr/bin/env bash
f=.tmp-books/silmarillion.txt
grep -n "Of the Battle\|of the Fifth\|Serech\|Gelmir\|Anfauglith\|Havens of the Falas\|Balar\|Ulfang\|Azagh\|Azaghal\|Dolmed\|Gothmog\|Hador\|Belegost\|Nogrod" "$f"
