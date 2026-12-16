#!/usr/bin/env bash
f=.tmp-books/silmarillion.txt
grep -n "Nirnaeth\|Fifth Battle\|Unnumbered\|Gothmog\|Serech\|Gelmir\|Gwindor\|Maedhros\|Turgon\|Húrin\|Huor\|Azagh\|Glaurung\|Dolmed\|Havens\|Balar\|Easterlings\|Thangorodrim" "$f" | head -100
