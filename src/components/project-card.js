/**
 * components/project-card.js — one project in a Work group.
 *
 * Structure of a card (styles in styles/components/project-card.css):
 *
 *   <li class="card">
 *     <button class="card__button">            ← the whole card is clickable
 *       [media]                                ← screenshot or cover (project-media.js)
 *       01   Project name                      ← .card__meta
 *            One-line description              ← .card__short
 *            42 Paris · [AI-assisted]          ← .card__tags
 *     </button>
 *   </li>
 */
import { h } from '../lib/dom.js';
import { aiLabel, originLabel, projectText } from '../data/projects.js';
import { t } from '../i18n.js';
import { projectMedia } from './project-media.js';

/**
 * @param {object} project      one entry of PROJECTS (src/data/projects.js)
 * @param {number} index        its position in its group (0 = first): the "01" label, and the
 *                              fade-in delay (the CSS reads it as --i)
 * @param {() => void} onOpen   called when the card is clicked (opens the detail view)
 * @returns {HTMLLIElement}
 */
export function projectCard(project, index, onOpen) {
  return h('li', { class: 'card', style: { '--i': index } },
    // A <button> (not a <div>) so the card works with the keyboard (Tab + Enter) out of the box.
    h('button', { class: 'card__button', type: 'button', onclick: onOpen, 'aria-haspopup': 'dialog' },
      projectMedia(project),
      h('span', { class: 'card__meta' },
        h('span', { class: 'card__index' }, String(index + 1).padStart(2, '0')),
        h('span', { class: 'card__name' }, project.name)),
      h('span', { class: 'card__short' }, projectText(project, 'short')),
      projectTags(project)));
}

/**
 * The small line under a project: where it comes from, and how AI was used.
 * Exported because the detail view shows the same tags.
 */
export function projectTags(project) {
  const ai = aiLabel(project.ai);
  return h('span', { class: 'tags' },
    h('span', { class: 'tag' }, originLabel(project.origin)),
    project.team && h('span', { class: 'tag' }, t('tag.team')),
    ai && h('span', { class: `tag tag--ai${project.ai ? ' is-assisted' : ''}` }, ai));
}
