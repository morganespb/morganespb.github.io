/**
 * sections/experience.js — the "Professional experience" and "Education" lists: one row per entry.
 *
 * Data: EXPERIENCE, EARLIER and EDUCATION in src/data/projects.js (French in projects.fr.js).
 * Styles: styles/sections/experience.css.
 * Each row:   2021 – 2024 │ Head of Event Planning      │ TeamOut (Y Combinator), United States, remote
 *                         │ — point                     │
 *                         │ — point                     │
 */
import { h } from '../lib/dom.js';
import { EXPERIENCE, EDUCATION, jobText, earlierText } from '../data/projects.js';

/** Fill <ol data-experience>, <p data-experience-earlier> and <ol data-education>. */
export function initExperience({ experience, earlier, education }) {
  experience.replaceChildren(...EXPERIENCE.map(row));
  earlier.textContent = earlierText();
  education.replaceChildren(...EDUCATION.map(row));
}

/**
 * One row. data-reveal: it fades in as it scrolls into view (components/reveal.js), which is
 * why main.js runs this BEFORE initReveal: the rows must exist to be watched.
 */
function row(entry) {
  const points = jobText(entry, 'points');
  return h('li', { 'data-reveal': true },
    h('span', { class: 'experience__period' }, jobText(entry, 'period')),
    h('span', { class: 'experience__role' }, jobText(entry, 'role')),
    h('span', { class: 'experience__where' }, [jobText(entry, 'name'), jobText(entry, 'place')].filter(Boolean).join(', ')),
    points?.length && h('ul', { class: 'experience__points' }, points.map(point => h('li', {}, point))));
}
