# Portrait notes — the pictures in `images/`

One rule decides which picture belongs to whom: `src/portrait.js`. A fighter's portrait
is the file in `images/` whose stem matches their slug, their name or any of their
aliases, with case, accents, spaces and apostrophes ignored. `data/images.json` is that
rule written out — build it with `bun run images` — and both servers and the Cloudflare
Worker resolve a portrait through it, so the manifest and the live lookup cannot disagree.

Ten fighters have no picture and are served the generated SVG monogram: Aerin, Erendis,
Finduilas of Dol Amroth, Ioreth, Lothíriel, Old Noakes, Tar-Míriel, Ted Sandyman and
Will Whitfoot, and — since this hour — Gandalf the White.

## The split people

Some fighters are one person at two hours of their life, and each hour has its own
page: Melkor and Morgoth, Ungoliant in the light of the Trees and Ungoliant in the
dark, Gandalf the Grey and Gandalf the White. A picture belongs to the hour it shows.

### Gandalf — the picture went to the wrong hour

`Gandalf the Grey.png` shows the wizard in grey: a tall pointed hat, a long grey cloak,
and a plain staff. That is the Grey as the books describe him. The old man who drove
the waggon into Hobbiton "wore a tall pointed blue hat, a long grey cloak, and a silver
scarf" (The Fellowship of the Ring, I.1), and at the Bridge of Khazad-dûm the wizard
gave his name: "Yes, I, Gandalf the Grey," said the wizard solemnly (FotR, II.1). The
White is another figure: "clothed not in grey but in white, in a white that shone faintly
in the dusk; and in its hand there was a white staff" (FotR, II.7, The Mirror of
Galadriel).

The picture was filed as `gandalf.png`, and the rule gave that to the fighter named
"Gandalf" — the White — so the Grey wore the White's picture while the Grey's own page
showed a monogram card. The file is now `Gandalf the Grey.png` and resolves to the Grey.

The White has no picture and is served the monogram card, which is the honest thing to
show until a picture of him in white is dropped in. A file named `Gandalf the White.png`
would resolve to him — it matches one of his aliases — and `Gandalf.png` would now
resolve to nobody, which the test suite treats as a fault.

The rename was made on 18 November 2026, and `data/images.json` was rebuilt with the
canonical rule in the same hour (237 portraits mapped; the White is now the one of the
pair who has no picture). The hour's work is written up in `data/ledger-log.md`.

### Melkor and Morgoth — one artwork, two pages

`Melkor (Prime).jpg` and `Morgoth.jpg` are the same artwork, byte for byte: the dark
lord at his height. They are one man, and the two pages are two hours of him, so each
page keeps a picture for now. The picture shows the Melkor of the Silmarillion, who
"put on again the form that he had worn as the tyrant of Utumno: a dark Lord, tall and
terrible" (Silmarillion, Of the Darkening of Valinor); the diminished Morgoth of the late First Age
will want his own picture when one is drawn.

### Ungoliant — one artwork, two pages

`Ungoliant.png` and `Ungoliant (Unlight).png` are likewise the same artwork, byte for
byte: a monstrous black spider in the dark. It shows the Ungoliant of the shadow — she
"hungered for light and hated it", took "shape as a spider of monstrous form", and
"spun it forth again in dark nets of strangling gloom" (Silmarillion, Of the Darkening of
Valinor) — and her shadow is the Unlight that "rose up even to the roots of the Trees".
The Hungry Ungoliant of the same chapter drank the sap of the Trees and the Wells of
Varda "and swelled to a shape so vast and hideous that Melkor was afraid", which is not
what this picture shows. The hungry form is the one that wants a picture of its own.

## The monogram card — the card that had to hold the name

A fighter with no picture is served a generated SVG card: a species-coloured
monogram, the fighter's name, and the kind and faction under it. The card is 400
wide and drew the name on one line at a fixed size, so a long name ran off both
edges and the viewport clipped it away — "Mountain-troll of Gorgoroth" was served
as "ountain-troll of Gorgorot". The card drew perfectly and said the wrong thing.

The name and the faction line are now set at the largest size that still fits
inside the frame. The widths behind that come from the glyphs themselves: each
character was drawn and read back from the pixels, in every serif face on the
build machine, and the widest of them kept — Georgia is the face the card asks
for, but a reader's machine may not have it. The test suite draws every one of
the 247 names and every one of the 247 faction lines and fails if any of them
overflows the card, or if the table ever understates the text it predicts.

The smallest name now set is 22 (Mountain-troll of Gorgoroth); every other name
is 24 or larger. Nothing is truncated and nothing is abbreviated — the card says
the fighter's whole name.

## Naming a new portrait

Name the file after the fighter's roster name, slug, or one of their aliases, and the
rule will find it. For the split people the qualifier must be in the name, so that the
picture lands on the right page: `Gandalf the Grey.png` for the Grey,
`Gandalf the White.png` for the White, `Melkor (Prime).jpg` for Melkor at his height,
`Ungoliant (Unlight).png` for Ungoliant in the dark.

`public/images/` is a build artifact — the deploy script mirrors `images/` into it — so
it is never committed. `data/images.json` is tracked, and must be regenerated with
`bun run images` whenever a picture is added, renamed or removed.
