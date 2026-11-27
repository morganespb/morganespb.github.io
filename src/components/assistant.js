/**
 * components/assistant.js — the "Ask me anything" chat in the corner of the page.
 *
 * The answers come from src/assistant/brain.js (no AI: it reads the site's own data).
 * This file only handles the window: open / close, the conversation, the suggestion chips,
 * and turning an answer { text, list, actions } into elements.
 * Styles: styles/components/assistant.css.
 */
import { $, h } from '../lib/dom.js';
import { t } from '../i18n.js';
import { answer, SUGGESTIONS } from '../assistant/brain.js';

/**
 * @param {HTMLElement} panel             the <section id="assistant">
 * @param {HTMLButtonElement} toggle      the floating "Ask me anything" button
 * @param {(project: object) => void} openProject  opens a project's detail view
 */
export function initAssistant(panel, toggle, openProject) {
  const log = $('[data-assistant-log]', panel);
  const form = $('[data-assistant-form]', panel);
  const input = $('input', form);
  const chips = $('[data-assistant-chips]', panel);

  /** Add one message bubble to the conversation and keep it scrolled to the bottom. */
  const say = (from, ...content) => {
    // flat(Infinity): render() returns nested arrays (paragraphs, list, buttons); h() only unpacks one level.
    log.append(h('div', { class: `assistant__msg assistant__msg--${from}` }, content.flat(Infinity)));
    log.scrollTop = log.scrollHeight;
  };

  /** Turn the brain's answer into paragraphs, a list and buttons. */
  const render = reply => [
    reply.text.map(paragraph => h('p', {}, paragraph)),
    reply.list?.length && h('ul', {}, reply.list.map(item => h('li', {}, item))),
    reply.actions?.length && h('div', { class: 'assistant__actions' }, reply.actions.map(action =>
      action.project
        ? h('button', { class: 'chip', type: 'button', onclick: () => openProject(action.project) }, action.label)
        : h('a', { class: 'chip', href: action.href, ...(action.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {}),
            onclick: () => { if (action.href.startsWith('#')) close(); } }, action.label))),
  ];

  const ask = question => {
    const clean = question.trim().slice(0, 200);
    if (!clean) return;
    say('user', h('p', {}, clean));
    say('bot', render(answer(clean)));
  };

  chips.replaceChildren(...SUGGESTIONS().map(text =>
    h('button', { class: 'chip', type: 'button', onclick: () => ask(text) }, text)));

  form.addEventListener('submit', event => {
    event.preventDefault();
    ask(input.value);
    input.value = '';
  });

  // --- open / close
  let greeted = false;
  const open = () => {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    if (!greeted) { say('bot', render(answer('hello'))); greeted = true; }
    input.focus();
  };
  const close = () => {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => (panel.hidden ? open() : close()));
  $('[data-assistant-close]', panel).addEventListener('click', () => { close(); toggle.focus(); });
  panel.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); toggle.focus(); } });

  // The label on the button is translated by applyTranslations(); the placeholder too.
  input.placeholder = t('assistant.placeholder');
}
