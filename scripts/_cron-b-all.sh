#!/usr/bin/env bash
for f in 22-of-the-fifth-battle-nirnaeth-arnoediad 24-of-the-ruin-of-doriath 25-of-tuor-and-the-fall-of-gondolin 27-akallabeth 28-of-the-rings-of-power-and-the-third-age; do
  p="src/content/reading/chapters/the-silmarillion/$f.ts"
  echo "== $f"
  git log --format="%h %ad %s" --date=short -- "$p"
done
