// ── Feedback request ────────────────────────────────────────────────────
// The Red Book's own page for a report — a suggestion, incorrect info,
// wrong stats, wrong duel outcomes, or images that do not fit. The form
// itself lives in /js/feedback.js, which every page carries in its dialog,
// so the box a reader sees here and the box in the corner say the same
// thing and send the same request.
import { content, setTitle, setDescription } from "./core.js";
import { feedbackForm, bindFeedback } from "../feedback.js";

export function renderRequest(presetQuery = "", presetType = "other") {
  setTitle("Give Feedback");
  setDescription("Tell the keeper what the Red Book got wrong or left out — a suggestion, a correction, or a note on the stats.");
  content().innerHTML = `
    <a class="backlink" href="/guide" title="Back to the contents of the Red Book">← back to contents</a>
    <div class="article request-page">
      <p class="kicker">the margins of the book</p>
      <h1>Give Feedback</h1>
      <p class="desc intro">Is something wrong or missing from the Red Book? Tell the keeper — a suggestion, a correction, or feedback on stats/outcomes/images. Good feedback gets reviewed and the book is kept accurate.</p>
      ${feedbackForm({ name: presetQuery, kind: presetType })}
    </div>`;

  bindFeedback(content().querySelector(".fb-form"));

  // An SPA navigation leaves focus on the link that was clicked, so a
  // keyboard or screen-reader reader is stranded far from the new page.
  // Move focus to the page heading (without scrolling) so the reader starts
  // at the top of the feedback form.
  // A deep link with a #fragment (a shared link to a field or section of the
  // form) should keep its place; only a plain arrival settles to the top.
  // Resolve the fragment target up front: when the link points at a specific
  // field, the keys belong on that field, not on the page heading above it.
  // The browser has already scrolled to the fragment, so focusing the heading
  // (with preventScroll) stranded a keyboard reader's focus off-screen while
  // the field they were linked to sat in view without the focus ring.
  let fragTarget = null;
  if (location.hash.length > 1) {
    try {
      fragTarget = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      // A malformed escape sequence ("#%") decodes to nothing usable: fall back
      // to the ordinary heading hand-off instead of throwing at the render.
      fragTarget = null;
    }
  }
  const heading = content().querySelector(".request-page h1");
  if (fragTarget && content().contains(fragTarget)) {
    // Only a non-interactive target needs a tabindex to accept programmatic
    // focus; a field, button or link is already focusable and must keep its
    // own place in the tab order untouched.
    if (!fragTarget.matches("a[href], button, input, select, textarea, [tabindex]")) {
      fragTarget.setAttribute("tabindex", "-1");
    }
    fragTarget.focus({ preventScroll: true });
  } else if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  if (!location.hash) window.scrollTo(0, 0);
}
