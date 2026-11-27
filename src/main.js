/**
 * main.js — the entry point. index.html loads only this file:
 *   <script type="module" src="src/main.js">
 * It imports every other module and starts them, in the right order.
 *
 * Folders:
 *   data/        the content (projects, experience): edit this to change what's shown
 *   lib/         small generic helpers (no knowledge of this page)
 *   components/  reusable pieces of behaviour (menu, clock, project card and dialog…)
 *   sections/    code that fills one specific section of index.html
 *
 * "type=module" scripts run after the HTML has been read, so every element below exists.
 */
import { $, $$ } from './lib/dom.js';
import { applyTranslations, initLangSwitch } from './i18n.js';
import { initFitText } from './components/fit-text.js';
import { initCvLinks } from './components/cv-link.js';
import { initClocks } from './components/clock.js';
import { initMenu } from './components/menu.js';
import { initPortraits } from './components/portrait.js';
import { initReveal } from './components/reveal.js';
import { initCopyButtons } from './components/copy-button.js';
import { initContactForm } from './components/contact-form.js';
import { createProjectDialog } from './components/project-dialog.js';
import { initWork } from './sections/work.js';
import { initExperience } from './sections/experience.js';
import { initSkills } from './sections/skills.js';
import { initAssistant } from './components/assistant.js';

// 0. First, put the page's own text in the visitor's language (English or French), before anything
//    reads it (the Copy button remembers its label, for instance).
applyTranslations();
initLangSwitch($$('[data-lang]'));

// 1. The project detail view. Created first because the work grid needs its open() method.
const projectDialog = createProjectDialog($('#project'));

// 2. Sections built from data. They must exist before step 4,
//    because the reveal animation can only watch elements that are already on the page.
initWork($('#work'), (project, list) => projectDialog.open(project, list));
initExperience({
  experience: $('[data-experience]'),
  earlier: $('[data-experience-earlier]'),
  education: $('[data-education]'),
});
initSkills($('[data-skills]'));

// The "Ask me anything" assistant; its "Open project" buttons use the same detail view.
initAssistant($('#assistant'), $('[data-assistant-open]'), project => projectDialog.open(project, [project]));

// 3. Independent bits of behaviour (the order between them doesn't matter).
initFitText($$('[data-fit]'));
initCvLinks($$('[data-cv]'));
initMenu($('#menu'));
initClocks($$('[data-clock]'));
initPortraits($$('.portrait img'));
initCopyButtons($$('[data-copy]'));
initContactForm($('[data-contact-form]'));

// 4. Last: start the fade-in-on-scroll for everything marked data-reveal.
initReveal($$('[data-reveal]'));
