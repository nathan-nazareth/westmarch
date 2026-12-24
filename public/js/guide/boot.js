// ── The duel hand-off, before the book paints ──────────────────────────────
// A URL carrying ?a=…&b=… is a duel link, and a duel belongs to the arena —
// not the Red Book. Older shared links point at the front door, and the
// pre-fix arena script could leave that root URL in the address bar, so the
// book must hand such a URL on.
//
// This is a classic (parser-blocking) script in guide.html's <head>, not part
// of the module graph: it runs before the <body> is parsed, so the Red Book
// never paints and the visitor never sees the wrong page flash by. The
// router in main.js keeps the same check for URLs the SPA reaches later.
(function () {
  // The plain book load — no query string at all — is the overwhelmingly
  // common case, and this script is parser-blocking: it runs in <head>
  // before the Red Book paints, so every guide view pays it. An empty
  // search string can only parse to zero parameters (a and b both null,
  // so the early return below fires), so testing the raw string first
  // skips the URLSearchParams allocation and its parse on that hot load;
  // any non-empty search - "?" included - parses exactly as before.
  var s = location.search;
  if (s === "") return;
  var p = new URLSearchParams(s);
  var a = p.get("a"), b = p.get("b");
  if (!a && !b) return;
  var q = new URLSearchParams();
  if (a) q.set("a", a);
  if (b) q.set("b", b);
  // A shared duel link can also carry the sharer's chronicle view
  // (?hist-offset / ?hist-asc - what the arena's "Copy link" writes once the
  // sharer has paged into the list or flipped its order). Handing only a and
  // b on landed that reader at the top of the list in the default order
  // instead of the view the link meant, and dropping the hash lost a
  // #results jump. The arena reads these same params, so pass them - and the
  // hash - through untouched.
  // Unrolled: the two known keys replace the array literal and closure the
  // forEach allocated on every duel-link hand-off; same keys, same order,
  // same null test, so the rewritten query is byte-identical.
  var v = p.get("hist-offset");
  if (v !== null) q.set("hist-offset", v);
  v = p.get("hist-asc");
  if (v !== null) q.set("hist-asc", v);
  location.replace("/arena?" + q.toString() + location.hash);
})();
