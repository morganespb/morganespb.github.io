/**
 * lib/dom.js — tiny helpers for finding and creating HTML elements.
 *
 * Every other file uses these instead of writing document.querySelector(...)
 * or document.createElement(...) by hand, which keeps the components short.
 */

/**
 * Find the FIRST element matching a CSS selector.
 *
 * @param {string} selector       any CSS selector, e.g. '#menu' or '[data-work-list]'
 * @param {ParentNode} [root]     where to search (defaults to the whole page)
 * @returns {Element|null}        the element, or null if nothing matches
 *
 * Example:  $('#project')                  → the <dialog id="project">
 *           $('[data-project-close]', dlg) → the close button inside `dlg` only
 */
export const $ = (selector, root = document) => root.querySelector(selector);

/**
 * Find ALL elements matching a CSS selector, as a real array.
 *
 * querySelectorAll returns a NodeList, which lacks .map/.filter;
 * spreading it into [...] gives us a normal array.
 *
 * Example:  $$('[data-clock]') → [<time>, <time>]
 */
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/**
 * Create an element with attributes and children in one call ("h" for "hyperscript").
 *
 * @param {string} tag              the tag name, e.g. 'li', 'button'
 * @param {object} [attributes]     attributes to set (see the rules below)
 * @param {...(Node|string|Array)} children  text, elements, or arrays of them
 * @returns {HTMLElement}
 *
 * Rules for `attributes`:
 *   class: 'a b'          → sets className
 *   style: { '--i': 3 }   → sets inline styles (CSS variables included)
 *   onclick: fn           → any key starting with "on" adds an event listener
 *   disabled: true        → boolean true becomes an empty attribute (disabled="")
 *   anything: null/false  → skipped, so you can write  href: project.demo  safely
 *
 * Children that are null, undefined or false are skipped too, which allows
 *   h('div', {}, hasStats && statsElement)
 *
 * Example:
 *   h('a', { class: 'button', href: '/cv.pdf', target: '_blank' }, 'Download CV')
 *   → <a class="button" href="/cv.pdf" target="_blank">Download CV</a>
 *
 * Why not innerHTML? Building real elements means project text can never be
 * interpreted as HTML by accident, and event listeners attach directly.
 */
export function h(tag, attributes = {}, ...children) {
  const element = document.createElement(tag);

  for (const [key, value] of Object.entries(attributes)) {
    // Skip "empty" values so callers can pass optional attributes without if-statements.
    if (value == null || value === false) continue;

    if (key === 'class') {
      element.className = value;
    } else if (key === 'style' && typeof value === 'object') {
      // style.setProperty is required for CSS variables ('--i'); plain assignment ignores them.
      for (const [property, propertyValue] of Object.entries(value)) element.style.setProperty(property, propertyValue);
    } else if (key.startsWith('on')) {
      // 'onclick' → addEventListener('click', fn)
      element.addEventListener(key.slice(2), value);
    } else {
      element.setAttribute(key, value === true ? '' : value);
    }
  }

  // .flat() lets you pass arrays of children (e.g. from .map); the filter drops null/false.
  element.append(...children.flat().filter(child => child != null && child !== false));
  return element;
}
