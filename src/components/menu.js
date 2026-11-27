/**
 * components/menu.js — the full-height menu that slides in from the right.
 *
 * The menu is a native <dialog id="menu"> (see index.html). Opening it with showModal()
 * gives us for free: a dimmed backdrop, Esc to close, and keyboard focus kept inside the menu.
 * The slide-in animation and the look are in styles/components/menu.css.
 */
import { $ } from '../lib/dom.js';

/**
 * Connect the "Menu" button, the "Close" button, the links and the backdrop to the menu dialog.
 *
 * @param {HTMLDialogElement} dialog  the <dialog id="menu">
 */
export function initMenu(dialog) {
  const openButton = $('[data-menu-open]');            // "Menu ≡" in the header
  const closeButton = $('[data-menu-close]', dialog);  // "Close ✕" inside the menu

  const close = () => dialog.close();

  openButton.addEventListener('click', () => dialog.showModal());
  closeButton.addEventListener('click', close);

  // One click listener on the whole dialog handles two cases ("event delegation"):
  dialog.addEventListener('click', event => {
    // 1. A link was clicked (Home, Work…): close the menu; the browser then scrolls to that #section.
    if (event.target.closest('a')) close();

    // 2. The dimmed area was clicked. The panel covers only the right side, so a click
    //    that lands on the <dialog> itself (not on something inside the panel) means "outside".
    if (event.target === dialog) close();
  });

  // However the menu closes (button, link, Esc, backdrop), put keyboard focus back on
  // the Menu button, so keyboard users don't lose their place on the page.
  dialog.addEventListener('close', () => openButton.focus());
}
