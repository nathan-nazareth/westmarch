#!/usr/bin/env bash
for c in 8c518125 79679a30 2a693a0e 877b69f0 44c286af 5e242b66 78ea8554 89d60105 0b58a04f 320e4bdc 1cefff35 9d2a6be3 c7e3494f 43036323 fafe5423 96068d13 e22c245b d1944dfd ee655b66 2a7fe746 299b7d7d 8a5798b1 c41a2bfe 8047d56d 322232aa d98e3ffd 08a47887 f86a9039 3358d201 0a67a42a a868b1bd; do
  echo "== $c"
  git show --name-only --format= "$c"
done
