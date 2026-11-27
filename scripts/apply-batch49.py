#!/usr/bin/env python3
"""Apply batch 49 book-tag corrections to maint-0X.ts (idempotent).
Copies the CURRENT base guide text verbatim — only the books tag changes."""
import io, re, sys

BASE_FILES = [
    "/home/nathan/westmarch/src/content/guide/powers.ts",
    "/home/nathan/westmarch/src/content/guide/elves.ts",
    "/home/nathan/westmarch/src/content/guide/men-first-age.ts",
    "/home/nathan/westmarch/src/content/guide/men-third-age.ts",
    "/home/nathan/westmarch/src/content/guide/hobbits-dwarves.ts",
    "/home/nathan/westmarch/src/content/guide/creatures.ts",
]
PACK = "/home/nathan/westmarch/src/content/packs/maintenance/maint-0X.ts"

ENTRY_RE = re.compile(
    r'  "([a-z0-9\-]+)": \["([^"]*)",\n'
    r'    "((?:[^"\\]|\\.)*)",\n'
    r'    "((?:[^"\\]|\\.)*)"\],')

def parse(path):
    src = io.open(path, encoding="utf-8").read()
    out = {}
    for m in ENTRY_RE.finditer(src):
        out[m.group(1)] = (m.group(2), m.group(3), m.group(4))
    return out

base = {}
for f in BASE_FILES:
    base.update(parse(f))

# slug -> new books tag (ONLY the verified CORRECT changes)
NEW_TAGS = {
    # Valar/Maiar appearing in LotR (s → s,l)
    "varda": "s,l",
    "orome": "s,l",
    "aule": "s,l",
    # Third Age only, wrongly tagged l,s → l
    "witch-king-of-angmar": "l",
    "mouth-of-sauron": "l",
    "durins-bane": "l",
    "gwaihir": "l",
    "landroval": "l",
}

HEADER = """// Batch 49 (this sweep): corpus-verified book-tag corrections
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) — tag s → s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valaróma, hill of Oromët) — tag s → s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) — tag s → s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion — tag l,s → l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion — tag l,s → l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion — tag l,s → l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion — tag l,s → l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion — tag l,s → l
"""

src = io.open(PACK, encoding="utf-8").read()

# 1. Header comment
if "Batch 49 (this sweep)" not in src:
    anchor = 'import type { Pack } from "../types.js";'
    assert anchor in src, "import anchor missing"
    src = src.replace(anchor, HEADER + "\n" + anchor, 1)

# 2. Title
src = src.replace('title: "Book-attribution corrections: batches 40-48",',
                  'title: "Book-attribution corrections: batches 40-49",', 1)

# 3. Scope tail
old_tail = 'oropher (s→"", only Unfinished Tales).",'
new_tail = ('oropher (s→"", only Unfinished Tales). Batch 49: Valar/Maiar s→s,l (varda, orome, '
            'aule); Third Age only l,s→l (witch-king-of-angmar, mouth-of-sauron, '
            'durins-bane, gwaihir, landroval).",')
if old_tail in src:
    src = src.replace(old_tail, new_tail, 1)

# 4. Character entries — copy base text verbatim, change only the tag.
if "Batch 49: corpus-verified book-tag corrections" not in src:
    block = ["\n    // ── Batch 49: corpus-verified book-tag corrections ──\n"]
    for slug, tag in NEW_TAGS.items():
        if slug not in base:
            print("MISSING base entry:", slug); sys.exit(1)
        _, desc, deep = base[slug]
        block.append('    "%s": ["%s",\n      "%s",\n      "%s"\n    ],\n' % (slug, tag, desc, deep))
    newblock = "".join(block)

    anchor = "\n\n  },\n\n  // Places: [slug, name, type, books, description] — override by slug"
    assert anchor in src, "characters closing anchor missing"
    src = src.replace(anchor, newblock + "\n  },\n\n  // Places: [slug, name, type, books, description] — override by slug", 1)

io.open(PACK, "w", encoding="utf-8").write(src)
print("applied")