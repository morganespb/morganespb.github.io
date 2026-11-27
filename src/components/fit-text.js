/**
 * components/fit-text.js — size a line of type so it exactly fills the width of its container.
 *
 * In the HTML:  <h1><span data-fit>Morgane … Simon-Provo —</span></h1>
 * The [data-fit] element must not wrap (white-space: nowrap / inline-flex), and everything inside it
 * must be sized in em (the portrait is), so the whole line scales together.
 * Optional cap in CSS:  --fit-max: 240;  (pixels)
 *
 * How: set a known font size (100px), measure how wide the line is, then scale:
 *   size = 100 × available width ÷ measured width.
 * Width is proportional to font size, so one measurement is enough; no loop needed.
 */

/** @param {HTMLElement[]} elements  every [data-fit] element */
export function initFitText(elements) {
  for (const element of elements) {
    const container = element.parentElement;

    const fit = () => {
      element.style.fontSize = '100px';
      const measured = element.getBoundingClientRect().width;
      if (!measured) return; // hidden: nothing to measure
      const max = parseFloat(getComputedStyle(element).getPropertyValue('--fit-max')) || Infinity;
      // floor to a tenth of a pixel so rounding can never push it 1px too wide
      const size = Math.floor(Math.min((99.4 * container.clientWidth) / measured, max) * 10) / 10;
      element.style.fontSize = `${size}px`;
    };

    fit();
    // Re-fit when the window resizes, and once the web font has loaded (it's wider than the fallback).
    // Observing the container's width only: our own font change alters its height, not its width.
    let lastWidth = container.clientWidth;
    new ResizeObserver(() => {
      if (container.clientWidth === lastWidth) return;
      lastWidth = container.clientWidth;
      fit();
    }).observe(container);
    // fonts.ready alone can resolve before the web font is even requested, so ask for it by name.
    const family = getComputedStyle(element).fontFamily.split(',')[0];
    const weight = getComputedStyle(element).fontWeight;
    document.fonts?.load(`${weight} 1em ${family}`).then(fit, () => {});
    document.fonts?.ready.then(fit);
  }
}
