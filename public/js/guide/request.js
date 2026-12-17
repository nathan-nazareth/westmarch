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
  const heading = content().querySelector(".request-page h1");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  // An SPA arrival also inherits the previous page's scroll position — a reader
  // mid-way through a long guide page lands on the feedback page scrolled,
  // with the form header above the fold. The heading focus above is
  // deliberately preventScroll (it must not jump a settled mouse reader), so
  // settle the document to the top ourselves: an instant jump, not an
  // animated one, because the page content was just replaced and there is no
  // old position worth easing away from.
  // A deep link with a #fragment (a shared link to a field or section of the
  // form) should keep its place; only a plain arrival settles to the top.
  if (!location.hash) window.scrollTo(0, 0);
}
