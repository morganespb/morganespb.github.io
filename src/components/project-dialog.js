/**
 * components/project-dialog.js — the project detail panel that slides in from the right.
 *
 * The empty shell is in index.html (<dialog id="project">: a top bar with "01 / 19" and
 * "Close", and an empty <article data-project-body>). Each time a project opens, this file
 * builds its content and puts it into the article.
 *
 * You can browse with Previous / Next (or the ← → keys) through the list that was on
 * screen when you clicked: if the "AI" filter is active, you only browse AI projects.
 *
 * Styles: styles/components/project-dialog.css.
 */
import { $, h } from '../lib/dom.js';
import { groupLabel, aiLabel, projectText } from '../data/projects.js';
import { t } from '../i18n.js';
import { projectMedia } from './project-media.js';
import { projectTags } from './project-card.js';

/**
 * Set up the dialog once and return an object with an open() method.
 * main.js calls this at start-up and passes `open` to the work grid.
 *
 * This is a "factory": the variables below (projects, index) stay private to this
 * function, and only open() is exposed. No global variables needed.
 *
 * @param {HTMLDialogElement} dialog  the <dialog id="project">
 * @returns {{ open: (project: object, list: object[]) => void }}
 */
export function createProjectDialog(dialog) {
  const body = $('[data-project-body]', dialog);         // where the content goes
  const position = $('[data-project-position]', dialog); // the "01 / 19" label

  let projects = []; // the list being browsed (respects the active filter)
  let index = 0;     // which project of that list is shown

  /**
   * Show the project at `newIndex` in the current list.
   * Indexes wrap around: Next on the last project goes back to the first, and vice versa.
   */
  function show(newIndex) {
    // The "+ projects.length" keeps the result positive when newIndex is -1.
    index = (newIndex + projects.length) % projects.length;
    const project = projects[index];

    const pad = number => String(number).padStart(2, '0');
    position.textContent = `${pad(index + 1)} / ${pad(projects.length)}`;

    // replaceChildren removes the old project's content and inserts the new one in one go.
    body.replaceChildren(...renderProject(project, {
      current: project,
      previous: projects[(index - 1 + projects.length) % projects.length],
      next: projects[(index + 1) % projects.length],
      onPrevious: () => show(index - 1),
      onNext: () => show(index + 1),
    }));
    body.scrollTop = 0; // start each project at the top
  }

  // --- Ways to close: the Close button, a click on the dimmed backdrop, or Esc (built into <dialog>).
  $('[data-project-close]', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    // The panel fills the dialog on the right; a click on the <dialog> element itself
    // can only be on the backdrop area.
    if (event.target === dialog) dialog.close();
  });

  // --- Arrow keys browse projects.
  dialog.addEventListener('keydown', event => {
    if (event.target.closest('input, textarea')) return; // don't hijack arrows while typing
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });

  return {
    /**
     * Open the dialog on `project`, browsing within `list`.
     *
     * @param {object} project    the project that was clicked
     * @param {object[]} list     the projects currently shown in the grid
     */
    open(project, list) {
      projects = list;
      show(list.indexOf(project));
      if (!dialog.open) dialog.showModal(); // showModal = with backdrop, focus trap and Esc
    },
  };
}

/* ---------------------------------------------------------------------------
 * Rendering helpers. Each one returns elements; none of them changes the page directly.
 * ------------------------------------------------------------------------- */

/**
 * Build all the content of one project, top to bottom.
 *
 * Optional parts use the pattern  `condition && element`: when the condition is false,
 * the array gets `false`, and the final .filter(Boolean) removes it. That way a project
 * without stats simply has no stats block.
 *
 * @param {object} project   the project to show
 * @param {object} pager     { previous, next, onPrevious, onNext } for the bottom navigation
 * @returns {HTMLElement[]}  the blocks, in order
 */
function renderProject(project, pager) {
  return [
    // Categories, title, one-liner.
    h('header', {},
      h('p', { class: 'project__kinds' }, groupLabel(project.group)),
      // id="project-title" matches aria-labelledby on the <dialog>: screen readers announce it.
      h('h2', { class: 'project__title', id: 'project-title' }, project.name),
      h('p', { class: 'lead project__lead' }, projectText(project, 'short')),
      projectTags(project)),

    // The screenshot or cover (a name-in-type fallback would just repeat the title above).
    project.wide
      ? h('span', { class: 'media media--wide' }, h('img', { src: project.wide, alt: t('alt.cover', { name: project.name }) }))
      : project.img && projectMedia(project, { lazy: false }),

    // Key numbers: stats is a list of [value, label] pairs, e.g. ['1M', 'particles on the GPU'].
    // <dl> is the HTML element for term/definition pairs: <dt> value, <dd> label.
    project.stats?.length && h('dl', { class: 'project__stats' },
      projectText(project, 'stats').map(([value, label]) => h('div', {}, h('dt', {}, value), h('dd', {}, label)))),

    section(t('project.overview'), h('p', {}, projectText(project, 'desc'))),

    // `?.` (optional chaining): if project.how doesn't exist, this is undefined instead of an error.
    project.how?.length && section(t('project.how'),
      h('ul', { class: 'project__how' }, projectText(project, 'how').map(point => h('li', {}, point)))),

    section(t('project.details'), h('dl', { class: 'project__details' }, detailRows(project))),

    links(project),

    // Previous / Next, with the names of the neighbouring projects (none when there's only one).
    pager.next !== pager.current ? h('nav', { class: 'project__pager', 'aria-label': t('project.more') },
      h('button', { type: 'button', onclick: pager.onPrevious },
        h('span', { class: 'label' }, t('project.previous')), h('b', {}, pager.previous.name)),
      h('button', { type: 'button', onclick: pager.onNext },
        h('span', { class: 'label' }, t('project.next')), h('b', {}, pager.next.name))) : null,
  ].filter(Boolean); // drop the `false` / null entries left by optional blocks
}

/**
 * A titled block: a small grey <h3> heading followed by its content.
 *
 * @param {string} title         e.g. 'Overview'
 * @param {HTMLElement} content
 */
function section(title, content) {
  return h('section', { class: 'project__section' }, h('h3', {}, title), content);
}

/**
 * The "Details" rows (Stack, Team, Status, Code). A row whose value is empty is left out.
 *
 * @returns {HTMLElement[]}  alternating <dt>label</dt><dd>value</dd> elements
 */
function detailRows(project) {
  const rows = [
    [t('project.role'), projectText(project, 'role')],
    [t('project.stack'), project.tags],
    [t('project.team'), project.team ? t('project.group') : t('project.solo')],
    [t('project.ai'), aiLabel(project.ai)],
    [t('project.status'), projectText(project, 'status')],
    [t('project.code'), project.private ? t('project.private') : null],
  ];
  return rows
    .filter(([, value]) => value) // keep rows that have a value
    // flatMap: each row becomes two elements, and the result stays a flat list.
    .flatMap(([label, value]) => [h('dt', {}, label), h('dd', {}, value)]);
}

/**
 * The "Live demo" and "Source code" buttons, when the project has those links.
 * No source link for private repositories, even if `code` is set.
 *
 * @returns {HTMLElement|null}  the buttons row, or null if there are no links at all
 */
function links(project) {
  const items = [
    project.demo && h('a', { class: 'button button--solid', href: project.demo, target: '_blank', rel: 'noopener' }, t('project.demo')),
    project.code && !project.private && h('a', { class: 'button', href: project.code, target: '_blank', rel: 'noopener' }, t('project.source')),
  ].filter(Boolean);
  // rel="noopener": the opened tab can't control this page (a standard safety habit with target="_blank").
  return items.length ? h('div', { class: 'project__links' }, items) : null;
}
