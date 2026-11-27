/**
 * components/cv-link.js — "Download CV" buttons that only show when the PDF exists.
 *
 * In the HTML:  <a data-cv href="assets/Morgane_Simon-Provo_Resume.pdf" download hidden>Download CV</a>
 * The button starts hidden; if a HEAD request finds the file, it appears. So you can ship the
 * page before the CV is ready, and the button turns up as soon as you drop the PDF into assets/.
 */

/** @param {HTMLAnchorElement[]} links  every <a data-cv> */
export function initCvLinks(links) {
  for (const link of links) {
    // HEAD asks the server "does this exist?" without downloading the whole file.
    fetch(link.href, { method: 'HEAD' })
      .then(response => { if (response.ok) link.hidden = false; })
      .catch(() => {}); // offline or blocked: leave it hidden
  }
}
