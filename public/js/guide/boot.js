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
  // A shared duel link can also carry the sharer's chronicle view
  // (?hist-offset / ?hist-asc - what the arena's "Copy link" writes once the
  // sharer has paged into the list or flipped its order). Handing only a and
  // b on landed that reader at the top of the list in the default order
  // instead of the view the link meant, and dropping the hash lost a
  // #results jump. The arena reads these same params, so pass them - and the
  // hash - through untouched.
  ["hist-offset", "hist-asc"].forEach(function (k) {
    var v = p.get(k);
    if (v !== null) q.set(k, v);
  });
  location.replace("/arena?" + q.toString() + location.hash);
})();
