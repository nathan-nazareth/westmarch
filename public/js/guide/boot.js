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
  var p = new URLSearchParams(location.search);
  var a = p.get("a"), b = p.get("b");
  if (!a && !b) return;
  var q = new URLSearchParams();
  if (a) q.set("a", a);
  if (b) q.set("b", b);
  location.replace("/arena?" + q.toString());
})();
