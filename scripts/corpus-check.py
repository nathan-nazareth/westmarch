#!/usr/bin/env python3
"""Rigorous book-tag verification against the corpus.
- Strips combining marks properly (so ë/á/ë all fold to e/a/e).
- Counts whole-word matches only, so "Este"/"West"/"enamoured" cannot count.
- Reports per-book hit counts for a slug and its aliases."""
import io, re, sys, unicodedata, os

CORPUS = "/home/nathan/westmarch/.tmp-books"
LOTR = ["fot.txt", "02 - The Two Towers.txt", "03 - The Return Of The King.txt",
        "lotr-appendices.txt", "lotrCombined.txt", "lotrCombined2.txt"]
SILM = ["silmarillion.txt"]

def fold(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c)).lower()

def load(files):
    out = {}
    for f in files:
        out[f] = fold(io.open(os.path.join(CORPUS, f), encoding="utf-8", errors="replace").read())
    return out

L = load(LOTR)
S = load(SILM)

def count_whole(text, term):
    t = fold(term)
    if len(t) < 3:
        return 0
    return len(re.findall(r"(?<![a-z0-9])" + re.escape(t) + r"(?![a-z0-9])", text))

def report(slug, terms):
    lh = [sum(count_whole(L[f], t) for t in terms) for f in LOTR]
    sh = sum(count_whole(S[f], t) for f in SILM for t in terms)
    print(f"{slug:24} LOTR={sum(lh):5}  SILM={sh:5}   " +
          " ".join(f"{f[:10]}:{c}" for f, c in zip(LOTR, lh)))
    return sum(lh), sh

if __name__ == "__main__":
    print("=== candidates for s -> s,l (must appear in LotR) ===")
    for slug, terms in [
        ("varda", ["Varda", "Elbereth"]),
        ("irmo", ["Irmo"]),
        ("este", ["Estë"]),
        ("mandos", ["Mandos", "Námo"]),
        ("orome", ["Oromë"]),
        ("aule", ["Aulë", "Mahal"]),
    ]:
        report(slug, terms)
    print("\n=== candidates for l,s -> l (must NOT appear in Silmarillion) ===")
    for slug, terms in [
        ("witch-king-of-angmar", ["Witch-king", "Lord of the Nazgûl"]),
        ("mouth-of-sauron", ["Mouth of Sauron"]),
        ("durins-bane", ["Durin's Bane", "Balrog of Moria"]),
        ("gwaihir", ["Gwaihir"]),
        ("landroval", ["Landroval"]),
    ]:
        report(slug, terms)
