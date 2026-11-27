/**
 * components/reveal.js — sections fade and slide up the first time they scroll into view.
 *
 * How it works, in three parts:
 *   1. HTML: add data-reveal to any element you want to animate.
 *   2. CSS (styles/base/layout.css): [data-reveal] starts invisible and 24px lower;
 *      [data-reveal].is-visible is fully visible, with a transition between the two.
 *   3. JS (this file): adds the class "is-visible" when the element enters the screen.
 *
 * The CSS only hides elements when <html> has the class "js" (set in index.html's <head>),
 * so if JavaScript fails, nothing stays invisible.
 */

/**
 * Start watching elements and reveal each one when it scrolls into view.
 *
 * @param {Element[]} elements  every element with data-reveal
 */
export function initReveal(elements) {
  const show = element => element.classList.add('is-visible');

  // Show everything immediately when:
  //  - the browser is too old for IntersectionObserver, or
  //  - the visitor asked their system for less motion (accessibility setting).
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(show);
    return;
  }

  // An IntersectionObserver calls us when watched elements enter or leave the screen.
  // It's much cheaper than listening to every scroll event.
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue; // ignore elements leaving the screen
      show(entry.target);
      observer.unobserve(entry.target);    // reveal once only: stop watching it
    }
  }, {
    // Shrink the "screen" by 10% at the bottom, so the animation starts
    // when the element is a little way in, not on its very first pixel.
    rootMargin: '0px 0px -10% 0px',
  });

  elements.forEach(element => observer.observe(element));
}
