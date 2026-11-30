# The corpus

`.tmp-books/` holds the plain-text primary sources the canon tools search.
It is gitignored and never reaches the repo, the Worker bundle, or the site.

## What goes in

Only text you have the right to read. A copy you bought, a public-domain
edition, a scan of a book on your own shelf. Not a file from a download site,
not a library copy lent to someone else. The corpus is a working copy for
checking the Red Book against the books; it is not a library.

## Adding a book

```bash
bun scripts/import-book.ts ~/books/some-book.epub           # epub, html, or txt
bun scripts/import-book.ts                               # list what is loaded
```

The importer reads the epub spine in order, strips the markup, and writes
`.tmp-books/<name>.txt`. It renames the books the canon tools look up by
name, so `The Silmarillion (1977).epub` lands as `silmarillion.txt`.

## Corpus file names and book tags

A guide entry names the books it draws on with a tag. The tag is what the
badge on the page shows.

| Tag | Book | Corpus file |
|---|---|---|
| `l` | The Lord of the Rings | `fot.txt`, `02 - The Two Towers.txt`, `03 - The Return Of The King.txt`, `lotr-appendices.txt` |
| `s` | The Silmarillion | `silmarillion.txt` |

Only the books whose text is in the corpus are listed. A tag may be used
only when the book is actually in the corpus, so the corpus and the tags
have to grow together: when a book's text arrives, it joins the table in
three places — a row here, a name in `scripts/import-book.ts`, and a tag
in `scripts/audit-book-tags.ts`.

## Checking the result

```bash
bun scripts/quote-check.ts                # every tracked file against the corpus
bun scripts/quote-check.ts --fail 60      # exit non-zero on a run of 60+ words
bun scripts/quote-check.ts --file poems   # one file
```

The check finds every run of twelve or more words that matches the corpus
word for word. A short quotation is a quotation and is fine. A passage long
enough that a reader recognises it as a passage is a copy, and the copy is
what a rights holder complains about. Keep the runs short and the guide
stands on its own writing.

`data/poems.md` is the one page that reproduces verses in full. It is the
largest single block of verbatim text in the repo, and it is the first thing
to shorten if the project ever goes public.
