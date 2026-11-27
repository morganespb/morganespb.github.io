/**
 * components/portrait.js — a safety net for the portrait photo.
 *
 * Each portrait frame in index.html contains a "MS" monogram AND the <img>.
 * CSS (styles/components/portrait.css) hides the monogram while an <img> is present.
 * If the photo can't load (renamed, deleted, typo in the path), we remove the <img>:
 * the frame then shows the monogram instead of a broken-image icon.
 */

/**
 * Watch each portrait image and remove it if it fails to load.
 *
 * @param {HTMLImageElement[]} images  the <img> elements inside .portrait frames
 */
export function initPortraits(images) {
  for (const image of images) {
    const removeIfBroken = () => image.remove();

    // The image may have finished (and failed) before this script ran:
    // "complete" with a width of 0 means it already failed.
    if (image.complete && image.naturalWidth === 0) {
      removeIfBroken();
    } else {
      // Otherwise wait: if an error happens later, remove it then. { once: true } = run at most once.
      image.addEventListener('error', removeIfBroken, { once: true });
    }
  }
}
