/**
 * components/copy-button.js — "Copy" buttons that put text on the clipboard.
 *
 * In the HTML:  <button data-copy="morganespb@icloud.com">Copy</button>
 * The text to copy lives in data-copy, so the same code works for any button.
 */

/**
 * Make each button copy its data-copy text when clicked, and confirm with "Copied".
 *
 * @param {HTMLButtonElement[]} buttons  every <button data-copy="…">
 */
import { t } from '../i18n.js';

export function initCopyButtons(buttons) {
  for (const button of buttons) {
    const label = button.textContent; // remember the original label ("Copy") to restore it

    /** Show a short message on the button for 1.8 seconds, then go back to the original label. */
    const flash = message => {
      button.textContent = message;
      setTimeout(() => { button.textContent = label; }, 1800);
    };

    // "async" lets us use "await": wait for the clipboard to accept the text before saying "Copied".
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        flash(t('copy.done'));
      } catch {
        // The clipboard API only works on https:// or localhost, and the browser may refuse.
        // The address is still visible on the page, so suggest copying it by hand.
        flash(t('copy.fallback'));
      }
    });
  }
}
