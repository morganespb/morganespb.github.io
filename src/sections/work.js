/**
 * sections/work.js — the "Selected work" section: one block per group (Algorithms, Systems…).
 *
 * In index.html the section only has empty containers:
 *   [data-work-nav]       → jump links: featured project, each group, Professional experience
 *   [data-work-featured]  → the large panel for the project marked `featured: true`
 *   [data-work-groups]    → filled with one block per group: heading + grid of cards
 *   [data-work-count]     → the small "(18)" next to the title
 * Everything inside comes from GROUPS and PROJECTS in src/data/projects.js.
 */
import { $, h } from '../lib/dom.js';
import { GROUPS, PROJECTS, groupText, projectText } from '../data/projects.js';
import { t } from '../i18n.js';
import { projectCard, projectTags } from '../components/project-card.js';

/**
 * @param {HTMLElement} section  the <section id="work">
 * @param {(project: object, list: object[]) => void} openProject
 *        what to do when a card is clicked. It receives the project AND its group's list,
 *        so the detail view browses Previous / Next within the same group.
 */
export function initWork(section, openProject) {
  // The featured project gets its own large panel at the top, and is also listed in its group.
  const featured = PROJECTS.find(p => p.featured);

  // Only groups that have at least one project, in the order of GROUPS.
  const groups = GROUPS
    .map(group => ({ ...group, projects: PROJECTS.filter(p => p.group === group.id) }))
    .filter(group => group.projects.length);

  // Previous / Next from the featured panel browses everything, in page order.
  const everything = groups.flatMap(g => g.projects);
  $('[data-work-featured]', section).replaceChildren(
    ...(featured ? [featuredPanel(featured, () => openProject(featured, everything))] : []));

  $('[data-work-count]', section).textContent = `(${PROJECTS.length})`;

  // Jump links: the featured project, one chip per group, plus Professional experience (its own section further down).
  // (replaceChildren would print `false` as text, so optional items are filtered out first.)
  $('[data-work-nav]', section).replaceChildren(...[
    featured && h('a', { class: 'chip chip--strong', href: '#featured' }, featured.name),
    ...groups.map(group => h('a', { class: 'chip', href: `#work-${group.id}` }, groupText(group, 'label'))),
    h('a', { class: 'chip', href: '#experience' }, t('work.experienceChip')),
  ].filter(Boolean));

  $('[data-work-groups]', section).replaceChildren(...groups.map((group, i) =>
    h('section', { class: 'work-group', id: `work-${group.id}`, 'aria-labelledby': `work-${group.id}-title` },
      h('header', { class: 'work-group__head', 'data-reveal': true },
        h('span', { class: 'work-group__index' }, String(i + 1).padStart(2, '0')),
        h('h3', { class: 'work-group__title', id: `work-${group.id}-title` },
          groupText(group, 'label'), h('sup', { class: 'muted' }, `(${group.projects.length})`)),
        h('p', { class: 'work-group__intro muted' }, groupText(group, 'intro'))),
      h('ul', { class: 'work-grid' },
        group.projects.map((project, j) =>
          projectCard(project, j, () => openProject(project, group.projects)))))));
}

/**
 * The large panel for the featured project: wide picture on the left, the case on the right.
 *
 *   Featured · In progress
 *   Transcendance
 *   Find, track and erase your digital footprint
 *   overview paragraph
 *   [5 people] [4 containers] [GDPR]
 *   42 Paris · Team · Written by hand
 *   [Read the case study →]
 */
function featuredPanel(project, onOpen) {
  return h('article', { class: 'featured', id: 'featured', 'aria-labelledby': 'featured-title', 'data-reveal': true },
    // The picture opens the case too; tabindex -1 keeps it out of the Tab order (the button is enough).
    h('button', { class: 'featured__media', type: 'button', tabindex: '-1', 'aria-hidden': 'true', onclick: onOpen },
      h('img', { src: project.wide || project.img, alt: '', loading: 'lazy', decoding: 'async' })),
    h('div', { class: 'featured__body' },
      h('p', { class: 'featured__eyebrow' },
        h('span', { class: 'status__dot', 'aria-hidden': 'true' }),
        [t('work.featured'), projectText(project, 'status')].filter(Boolean).join(' · ')),
      h('h3', { class: 'featured__title', id: 'featured-title' }, project.name),
      h('p', { class: 'featured__lead' }, projectText(project, 'short')),
      project.role && h('p', { class: 'featured__role' },
        h('span', { class: 'muted' }, `${t('project.role')} · `), projectText(project, 'role')),
      h('p', { class: 'featured__desc' }, projectText(project, 'desc')),
      project.stats?.length && h('dl', { class: 'featured__stats' },
        projectText(project, 'stats').map(([value, label]) => h('div', {}, h('dt', {}, value), h('dd', {}, label)))),
      projectTags(project),
      h('p', { class: 'featured__stack muted' }, project.tags),
      h('button', { class: 'button button--solid', type: 'button', onclick: onOpen, 'aria-haspopup': 'dialog' },
        t('work.readCase'), h('span', { 'aria-hidden': 'true' }, '→'))));
}
