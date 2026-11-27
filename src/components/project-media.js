/**
 * components/project-media.js — the picture at the top of a project card (and in the detail view).
 *
 * Every project has an `img`: a real screenshot in assets/, or a generated cover drawing in
 * assets/covers/ (made by tools/make-covers.py). If one is ever missing, the tile falls back to
 * the project's name in large type.
 * Styles: .media, .media--type, .media__word in styles/components/project-card.css.
 */
import { h } from '../lib/dom.js';
import { groupLabel } from '../data/projects.js';
import { t } from '../i18n.js';

/**
 * @param {object} project          one entry of PROJECTS
 * @param {object} [options]
 * @param {boolean} [options.lazy]  true (default): only download when about to scroll into view
 * @returns {HTMLElement}           a <span class="media"> (a span, so it's valid inside a <button>)
 */
export function projectMedia(project, { lazy = true } = {}) {
  if (project.img) {
    const isCover = project.img.includes('/covers/');
    return h('span', { class: 'media' },
      h('img', {
        src: project.img,
        // Be honest about what the picture is: a drawing of the idea, or the real thing.
        alt: t(isCover ? 'alt.cover' : 'alt.screenshot', { name: project.name }),
        loading: lazy ? 'lazy' : null,
        decoding: 'async',
      }));
  }

  // Fallback: the name as typography. --chars (longest word, at least 8) lets the CSS fit it.
  const longestWord = Math.max(...project.name.split(/\s+/).map(word => word.length));
  return h('span', { class: 'media media--type', 'aria-hidden': 'true' },
    h('span', { class: 'media__word', style: { '--chars': Math.max(longestWord, 8) } }, project.name),
    h('span', { class: 'media__kind' }, groupLabel(project.group)));
}
