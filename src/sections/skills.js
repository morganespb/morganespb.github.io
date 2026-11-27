/**
 * sections/skills.js — the skills block in About, built from src/data/profile.js
 * (the same data the assistant answers from, so the two never disagree).
 *
 *   Programming languages   Python · JavaScript · TypeScript · …
 *   …
 *   Spoken languages        French (native) · English (fluent) · Spanish (conversational)
 */
import { h } from '../lib/dom.js';
import { lang, t } from '../i18n.js';
import { SKILLS, SKILL_CATEGORIES, SPOKEN } from '../data/profile.js';

/** @param {HTMLDListElement} list  the empty <dl data-skills> */
export function initSkills(list) {
  const name = skill => skill[lang] || skill.name; // skill.fr / skill.es when the name differs
  const rows = SKILL_CATEGORIES.map(category => [
    category[lang],
    SKILLS.filter(skill => skill.cat === category.id).map(name).join(' · '),
  ]);
  rows.push([t('skills.langs'), SPOKEN.map(s => `${s[lang]} (${s.level[lang]})`).join(' · ')]);

  list.replaceChildren(...rows.map(([label, value]) => h('div', {}, h('dt', {}, label), h('dd', {}, value))));
}
