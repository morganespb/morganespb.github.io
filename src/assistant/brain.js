/**
 * assistant/brain.js — answers questions about me from the site's own data. No AI, no server:
 * it recognises what a question is about (availability, a tool, a language, a project…) and
 * builds the answer from profile.js and projects.js, so it can only ever say what is true there.
 * It understands and answers in English, French and Spanish (the page language).
 *
 * answer(question) → {
 *   text:    ['paragraph', …],
 *   list:    ['bullet', …]                         (optional)
 *   actions: [{ label, href } | { label, project }] (optional: links, or "open this project")
 * }
 *
 * To make it smarter, teach it in src/data/profile.js (skills, aliases, notes), not here.
 * The UI is src/components/assistant.js. To swap this for a real AI later, keep the same
 * answer() shape and the UI won't need to change.
 */
import { lang } from '../i18n.js';
import { PROFILE, SKILLS, SKILL_CATEGORIES, SPOKEN, OTHER_LANGUAGES } from '../data/profile.js';
import { PROJECTS, EXPERIENCE, EDUCATION, projectText, jobText, groupLabel, aiLabel } from '../data/projects.js';

/** The text in the page language. Spanish falls back to English if it's ever left out. */
const L = (en, fr, es) => ({ fr, es: es ?? en }[lang] ?? en);
const LIST_SEP = ', ';
const city = () => L(PROFILE.city, PROFILE.city, PROFILE.city === 'Paris' ? 'París' : PROFILE.city);

/* ---------------------------------------------------------------------------
 * Understanding the question
 * ------------------------------------------------------------------------- */

/** lowercase, no accents (ñ → n), punctuation → spaces (but keep + # . / inside words: c++, c#, next.js, ci/cd). */
export function normalize(text) {
  return ` ${text
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\b([cdjlmnst]|qu)['’]/g, '$1e ')     // French elisions: c'est → ce est, l'IA → le ia
    .replace(/[-_]/g, ' ')                         // front-end → front end, push_swap → push swap
    .replace(/[^a-z0-9+#./\s]/g, ' ')              // also drops Spanish ¿ ¡
    .replace(/(^|\s)[./]+|[./]+(?=\s|$)/g, ' ')    // dots and slashes only count inside words (next.js, ci/cd)
    .replace(/\s+/g, ' ')
    .trim()} `;
}

/** Normalize a keyword the same way as the question, so "front-end" or "e-mail" still match. */
const key = phrase => normalize(phrase).trim();

/** Does the normalized text contain this word or phrase (on word boundaries)? */
const has = (text, phrase) => text.includes(` ${key(phrase)} `);
const hasAny = (text, phrases) => phrases.some(p => has(text, p));

/** Short aliases that are also everyday words: they only count in a question about skills. */
const WEAK = new Set([
  'c', 'go', 'three', 'ci', 'cd', 'pm', 'ui', 'ux', 'api', 'apis', 'rest', 'test', 'tests', 'design', 'vision',
  'memory', 'memoire', 'event', 'events', 'compose', 'agent', 'agents', 'prompt', 'prompts', 'office', 'word', 'teams',
  'management', 'manager', 'managing', 'startup', 'start-up', 'planning', 'budget', 'budgets', 'network', 'reseau',
  'deploy', 'deployment', 'interface', 'interfaces', 'finance', 'financial', 'financier', 'reporting', 'login', 'auth',
  'retreat', 'retreats', 'vendor', 'vendors', 'supplier', 'suppliers', '3d', 'thread', 'threads', 'container',
  'containers', 'database', 'databases', 'terminal', 'shell', 'sheets', 'automation', 'automations', 'workflow',
  'workflows', 'retention', 'payment', 'payments', 'checkout', 'leadership', 'hiring', 'sourcing', 'orm', 'vision',
  'neon', 'notion', 'monday', 'bubble', 'slack', 'responsive', 'generative', 'accounting', 'yc', 'py', 'ts', 'js',
  // Spanish everyday words
  'memoria', 'evento', 'eventos', 'agente', 'agentes', 'proveedor', 'proveedores', 'presupuesto', 'presupuestos',
  'finanzas', 'liderazgo', 'diseno', 'interfaz', 'pago', 'pagos', 'pruebas', 'contenedor', 'contenedores',
  'despliegue', 'contabilidad', 'redes', 'automatizacion', 'automatizaciones', 'algoritmo', 'algoritmos',
]);

/** Words that show the question is about a skill ("do you know…", "maîtrises-tu…", "¿conoces…?"). */
const SKILL_CUES = [
  'know', 'knows', 'use', 'used', 'using', 'experience with', 'experienced', 'familiar', 'skill', 'skills', 'skilled',
  'proficient', 'master', 'work with', 'worked with', 'worked on', 'level', 'can you', 'do you', 'have you', 'ever',
  'connais', 'connaissez', 'maitrise', 'maitrises', 'maitrisez', 'utilise', 'utilises', 'utilisez', 'sais', 'savez',
  'deja', 'competence', 'competences', 'niveau', 'travaille avec', 'experience avec', 'experience en', 'experience sur',
  'conoces', 'conoce', 'sabes', 'sabe', 'usas', 'usa', 'usaste', 'utilizas', 'manejas', 'maneja', 'dominas', 'domina',
  'experiencia con', 'experiencia en', 'has usado', 'has trabajado', 'trabajaste con', 'nivel', 'habilidad', 'habilidades',
];

/** All aliases, longest first, so "docker compose" wins over "docker" and "c++" over "c". */
const ALIASES = SKILLS
  .flatMap(skill => skill.aliases.map(alias => ({ alias, skill })))
  .sort((a, b) => b.alias.length - a.alias.length);

/** The skills a question mentions (each at most once, in the order of SKILLS). */
export function findSkills(text) {
  const words = text.trim().split(' ');
  const isSkillQuestion = hasAny(text, SKILL_CUES) || words.length <= 2;
  let rest = text;
  const found = new Set();
  for (const { alias, skill } of ALIASES) {
    if (!has(rest, alias)) continue;
    if (WEAK.has(alias) && !isSkillQuestion) continue;
    found.add(skill);
    rest = rest.replace(` ${key(alias)} `, ' # '); // consume it, so "docker compose" doesn't also match "docker"
  }
  return SKILLS.filter(skill => found.has(skill));
}

/** A project named in the question (by its name, or a few common ways of writing it). */
const PROJECT_ALIASES = {
  transcendence: ['transcendance', 'transcendence', 'ft transcendence', 'ft_transcendence'],
  pushswap: ['push swap', 'push_swap', 'pushswap'],
  amazeing: ['a-maze-ing', 'amazeing', 'a maze ing'],
  pacman: ['pac-man', 'pacman', 'pac man'],
  rag: ['rag against the machine', 'rag against'],
  printf: ['printf', 'ft_printf', 'get next line', 'get_next_line', 'gnl'],
  orbite: ['orbite', 'orbit', 'orbita'],
  flyin: ['fly-in', 'fly in', 'flyin'],
  callme: ['call me maybe'],
  agent: ['agent smith'],
  idea: ['idea bench'],
  portal: ['filter portal'],
  resonant: ['resonant dust', 'resonant'],
};
export function findProject(text) {
  return PROJECTS.find(p => {
    const names = [p.name, ...(PROJECT_ALIASES[p.id] || [])];
    // single short names like "TAP" or "Nodal" must stand alone as words
    return names.some(name => has(text, name));
  });
}

/** A job named in the question, by its company. */
const JOB_ALIASES = {
  teamout: ['teamout', 'team out'], neo: ['neo collective', 'neo'], believe: ['believe', 'believe surf'],
  finder: ['finder global', 'the finder', 'finder'], property: ['property manager', 'property management', 'conciergerie', 'concierge', 'conserjeria'],
  opam: ['opam'], decathlon: ['decathlon'],
};
export function findJob(text) {
  return EXPERIENCE.find(job => hasAny(text, JOB_ALIASES[job.id] || [job.name]));
}

/** What kind of question it is. Order matters: the first match wins. Keywords: English, French, Spanish. */
const INTENTS = [
  ['availability', ['available', 'availability', 'availabilities', 'when can you start', 'start date', 'when could you start', 'can you start', 'free to', 'hire you', 'hiring you', 'open to work', 'looking for a job', 'looking for work', 'notice period',
    'dispo', 'disponible', 'disponibilite', 'disponibilites', 'quand pouvez', 'quand peux', 'a partir de quand', 'commencer quand', 'date de debut', 'embaucher', 'recrutable', 'libre', 'preavis',
    'disponibilidad', 'cuando puedes empezar', 'cuando podrias empezar', 'cuando puede empezar', 'fecha de inicio', 'contratarte', 'contratar', 'buscando trabajo', 'preaviso']],
  ['contact', ['contact', 'email', 'e-mail', 'mail', 'reach', 'phone', 'call you', 'linkedin', 'cv', 'resume', 'curriculum',
    'joindre', 'contacter', 'ecrire', 'telephone', 'numero',
    'correo', 'contacto', 'contactar', 'contactarte', 'escribirte', 'llamarte']],
  ['location', ['where are you', 'where do you', 'where is she', 'based', 'located', 'where you live', 'city', 'remote', 'relocate', 'relocation',
    'ou es tu', 'ou etes vous', 'ou habites', 'ou habitez', 'ou vis', 'ou vivez', 'basee', 'ville', 'teletravail', 'a distance', 'demenager',
    'donde estas', 'donde vives', 'donde esta', 'donde vive', 'ubicada', 'ciudad', 'remoto', 'teletrabajo', 'mudarte', 'reubicacion']],
  ['programming', ['programming language', 'programming languages', 'coding languages', 'code in', 'stack',
    'langages', 'langage', 'codes en',
    'lenguajes', 'lenguaje de programacion', 'lenguajes de programacion', 'programas en']],
  ['spoken', ['speak', 'spoken', 'languages do', 'language do', 'bilingual', 'trilingual',
    'parles', 'parlez vous', 'vous parlez', 'tu parles', 'langues', 'langue', 'trilingue', 'bilingue',
    'hablas', 'habla', 'idiomas', 'idioma']],
  ['ai', ['ai assisted', 'use ai', 'used ai', 'using ai', 'with ai', 'by hand', 'written by', 'chatgpt', 'copilot',
    'assiste par ia', 'assistes par ia', 'avec ia', 'avec le ia', 'utilise le ia', 'utilises le ia', 'utilise l ia', 'a la main',
    'asistido por ia', 'asistidos por ia', 'usaron ia', 'usaron la ia', 'usaste ia', 'usaste la ia', 'a mano']],
  ['aiSkills', ['ai', 'ia', 'artificial intelligence', 'intelligence artificielle', 'inteligencia artificial', 'machine learning', 'aprendizaje automatico', 'ml', 'llm', 'llms']],
  ['crm', ['crm', 'crms']],
  ['experience', ['experience', 'experiences', 'worked', 'work history', 'career', 'job', 'jobs', 'background', 'previous', 'before',
    'parcours', 'carriere', 'poste', 'postes', 'travaille', 'avant',
    'experiencia', 'trayectoria', 'carrera', 'trabajos', 'trabajo', 'trabajaste', 'puesto', 'puestos', 'antes']],
  ['education', ['education', 'study', 'studies', 'studying', 'student', 'school', 'degree', 'diploma', 'university', '42',
    'formation', 'etudes', 'etudiante', 'ecole', 'diplome', 'universite', 'sorbonne',
    'educacion', 'formacion', 'estudios', 'estudias', 'estudiante', 'escuela', 'titulo', 'universidad']],
  ['demos', ['demo', 'demos', 'live', 'try it', 'en ligne', 'tester', 'en linea', 'en vivo', 'probar']],
  ['projects', ['project', 'projects', 'portfolio', 'built', 'build', 'made', 'work on', 'github',
    'projet', 'projets', 'realisations', 'realise', 'construit',
    'proyecto', 'proyectos', 'construido', 'hecho', 'creado']],
  ['skills', ['skill', 'skills', 'stack', 'tech', 'technology', 'technologies', 'tools', 'good at', 'strengths',
    'competence', 'competences', 'outils', 'technos', 'points forts', 'savoir faire',
    'habilidades', 'competencias', 'herramientas', 'tecnologias', 'fortalezas', 'puntos fuertes']],
  ['about', ['who are you', 'who is', 'about you', 'about her', 'about morgane', 'tell me about', 'yourself',
    'qui es', 'qui est', 'presente', 'presentez', 'parle moi de toi', 'profil', 'profile',
    'quien eres', 'quien es', 'sobre ti', 'hablame de ti', 'presentate', 'perfil']],
  ['greeting', ['hi', 'hello', 'hey', 'good morning', 'bonjour', 'salut', 'coucou', 'bonsoir', 'hola', 'buenas', 'buenos dias', 'buenas tardes']],
  ['thanks', ['thanks', 'thank you', 'cool', 'great', 'merci', 'parfait', 'super', 'top', 'gracias', 'genial', 'perfecto']],
];
export function findIntent(text) {
  return INTENTS.find(([, words]) => hasAny(text, words))?.[0] ?? null;
}

/* ---------------------------------------------------------------------------
 * Answering
 * ------------------------------------------------------------------------- */

const skillName = skill => skill[lang] || skill.name;          // skill.fr / skill.es when they differ
const catLabel = id => SKILL_CATEGORIES.find(c => c.id === id)?.[lang] ?? id;
const spokenLine = s => `${s[lang]} (${s.level[lang]})`;
const emailAction = () => ({ label: L('Email me', 'M’écrire', 'Escríbeme'), href: `mailto:${PROFILE.email}` });
const linkTo = (hash, en, fr, es) => ({ label: L(en, fr, es), href: hash });
const allSkillsLink = () => linkTo('#about', 'All my skills', 'Toutes mes compétences', 'Todas mis habilidades');
/** "Name: text", with the French space before the colon. */
const labelled = (name, text) => `${name}${L(': ', ' : ', ': ')}${text}`;

/** Projects whose stack mentions this skill (by its tag pattern, or its name/aliases as whole words). */
function projectsUsing(skill) {
  const test = skill.tag
    ? tags => skill.tag.test(tags.toLowerCase())
    : tags => [skill.name.toLowerCase(), ...skill.aliases.filter(a => !WEAK.has(a))]
      .some(word => normalize(tags).includes(` ${normalize(word).trim()} `));
  return PROJECTS.filter(p => test(p.tags));
}

function answerSkills(skills) {
  const shown = skills.slice(0, 4);
  const lines = shown.map(skill => {
    const used = projectsUsing(skill).map(p => p.name).slice(0, 4).join(LIST_SEP);
    let line = labelled(skillName(skill), `${L('yes', 'oui', 'sí')} (${catLabel(skill.cat)}).`);
    if (skill.note?.[lang]) line += ` ${skill.note[lang]}`;
    if (used) line += L(` Used in ${used}.`, ` Utilisé dans ${used}.`, ` Lo usé en ${used}.`);
    return line;
  });
  const firstProject = shown.flatMap(projectsUsing)[0];
  return {
    // One skill: a sentence. Several: a list.
    text: lines.length === 1 ? lines : [L('Yes to all of them:', 'Oui, pour chacun :', 'Sí, a todas:')],
    list: lines.length === 1 ? undefined : lines,
    actions: [firstProject && { label: L(`Open ${firstProject.name}`, `Ouvrir ${firstProject.name}`, `Abrir ${firstProject.name}`), project: firstProject },
      allSkillsLink()].filter(Boolean),
  };
}

/** "Do you know Jira?" when Jira isn't in my list: say so honestly. */
const UNKNOWN_PATTERN = new RegExp(' (?:' + [
  'know', 'use', 'used', 'using', 'experience with', 'familiar with', 'worked with', 'work with', 'proficient in',
  'connais', 'connaissez', 'maitrise', 'maitrises', 'maitrisez', 'utilise', 'utilises', 'utilisez', 'experience (?:avec|en|sur)', 'travaille avec',
  'conoces', 'conoce', 'sabes usar', 'usas', 'usaste', 'utilizas', 'manejas', 'dominas', 'experiencia (?:con|en)', 'trabajado con', 'trabajaste con', 'has usado',
].join('|') + ') (?:the |le |la |les |du |de |des |de la |el |los |las )?([a-z0-9+#.\\- ]{1,30}?) $');
const NOT_A_TOOL = ['it', 'that', 'this', 'them', 'you', 'me', 'her', 'ca', 'cela', 'ai', 'ia', 'vous', 'tu', 'toi', 'moi', 'nous',
  'quoi', 'lesquels', 'lesquelles', 'eso', 'esto', 'lo', 'te', 'usted', 'ustedes', 'que', 'cual', 'cuales'];

function unknownSkill(text) {
  const match = text.match(UNKNOWN_PATTERN);
  if (!match) return null;
  const thing = match[1].trim();
  if (!thing || NOT_A_TOOL.includes(thing) || NOT_A_TOOL.includes(thing.split(' ')[0])) return null;
  return {
    text: [L(`“${thing}” isn’t on my list, so I won’t claim it. I pick up new tools quickly, though: I went from hospitality to C, Python and full-stack products at 42 Paris.`,
             `« ${thing} » n’est pas dans ma liste, donc je ne vais pas le prétendre. J’apprends vite de nouveaux outils : je suis passée de l’hôtellerie au C, au Python et à des produits full-stack à 42 Paris.`,
             `«${thing}» no está en mi lista, así que no voy a decir que lo domino. Eso sí, aprendo rápido: pasé de la hostelería al C, a Python y a productos full-stack en 42 Paris.`)],
    actions: [linkTo('#about', 'See my skills', 'Voir mes compétences', 'Ver mis habilidades'), emailAction()],
  };
}

function answerSpoken(text) {
  const known = SPOKEN.filter(s => hasAny(text, s.aliases));
  const other = OTHER_LANGUAGES.find(l => hasAny(text, l.aliases));
  const all = SPOKEN.map(spokenLine).join(LIST_SEP);
  if (known.length) {
    return { text: [known.map(s => L(`${s.en}: yes, ${s.level.en}.`, `${capitalize(s.fr)} : oui, niveau ${s.level.fr}.`, `${capitalize(s.es)}: sí, nivel ${s.level.es}.`)).join(' '),
      L(`In all: ${all}.`, `En tout : ${all}.`, `En total: ${all}.`)] };
  }
  if (other) {
    return { text: [L(`Not ${other.en}, I’m afraid. I speak ${all}.`, `Pas ${other.fr}, désolée. Je parle ${all}.`, `${capitalize(other.es)} no, lo siento. Hablo ${all}.`)] };
  }
  return { text: [L(`I speak ${all}.`, `Je parle ${all}.`, `Hablo ${all}.`),
    L('I’ve worked in all three, in teams and with clients.', 'J’ai travaillé dans les trois, en équipe et avec des clients.', 'He trabajado en los tres, en equipo y con clientes.')] };
}

function answerCategory(ids, intro) {
  const list = ids.map(id => labelled(catLabel(id), SKILLS.filter(s => s.cat === id).map(skillName).join(LIST_SEP)));
  return { text: [intro], list, actions: [allSkillsLink()] };
}

function answerProject(project) {
  const role = projectText(project, 'role');
  const facts = [
    groupLabel(project.group),
    project.origin === 'school' ? '42 Paris' : L('personal project', 'projet personnel', 'proyecto personal'),
    project.team && L('team project', 'projet d’équipe', 'proyecto en equipo'),
    aiLabel(project.ai),
  ].filter(Boolean).join(' · ');
  return {
    text: [labelled(project.name, `${projectText(project, 'short')}.`),
      role ? labelled(L('My role', 'Mon rôle', 'Mi rol'), `${role}.`) : null,
      projectText(project, 'desc'), facts].filter(Boolean),
    actions: [{ label: L('Open the project', 'Ouvrir le projet', 'Abrir el proyecto'), project },
      project.demo && { label: L('Live demo ↗', 'Démo en ligne ↗', 'Demo en línea ↗'), href: project.demo }].filter(Boolean),
  };
}

function answerJob(job) {
  const where = [jobText(job, 'name'), jobText(job, 'place')].filter(Boolean).join(', ');
  return {
    text: [[jobText(job, 'role'), where, period(job)].filter(Boolean).join(' · ')],
    list: jobText(job, 'points'),
    actions: [linkTo('#experience', 'Full experience', 'Toute l’expérience', 'Toda la experiencia')],
  };
}

const capitalize = word => word.charAt(0).toUpperCase() + word.slice(1);
const period = entry => jobText(entry, 'period');

/** The answer to one question, with French typography when the page is in French. */
export function answer(question) {
  return lang === 'fr' ? frenchTypography(compute(question)) : compute(question);
}

/** A non-breaking space before : ; ? ! » and after «, so French punctuation never starts a line. */
function frenchTypography(result) {
  const fix = str => (typeof str === 'string'
    ? str.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ') : str);
  return {
    ...result,
    text: result.text.map(fix),
    list: result.list?.map(fix),
    actions: result.actions?.map(a => ({ ...a, label: fix(a.label) })),
  };
}

function compute(question) {
  const text = normalize(question);
  if (!text.trim()) return answerFallback();

  const intent = findIntent(text);
  const project = findProject(text);
  const skills = findSkills(text);

  // 1. Questions that don't depend on a specific skill or project.
  if (intent === 'availability') {
    return {
      text: [L(`Yes, I’m available now, based in ${city()}.`, `Oui, je suis disponible dès maintenant, basée à ${city()}.`, `Sí, estoy disponible desde ya, en ${city()}.`),
        L(`The quickest way to reach me is by email: ${PROFILE.email}.`, `Le plus simple pour me joindre : un e-mail à ${PROFILE.email}.`, `La forma más rápida de contactarme es por correo: ${PROFILE.email}.`)],
      actions: [emailAction(), linkTo('#contact', 'Contact form', 'Formulaire de contact', 'Formulario de contacto')],
    };
  }
  if (intent === 'contact') {
    return {
      text: [L(`Email is best: ${PROFILE.email}. I’m also on LinkedIn, and my code is on GitHub.`,
               `Le mieux, c’est un e-mail : ${PROFILE.email}. Je suis aussi sur LinkedIn, et mon code est sur GitHub.`,
               `Lo mejor es un correo: ${PROFILE.email}. También estoy en LinkedIn, y mi código está en GitHub.`)],
      actions: [emailAction(), { label: L('Download my CV', 'Télécharger mon CV', 'Descargar mi CV'), href: PROFILE.cv },
        { label: 'LinkedIn ↗', href: PROFILE.linkedin }, { label: 'GitHub ↗', href: PROFILE.github }],
    };
  }
  // 2. A specific project, or a specific job.
  if (project) return answerProject(project);
  const job = findJob(text);
  if (job) return answerJob(job);

  if (intent === 'location' && !skills.length) {
    return { text: [L(`I’m based in ${city()}. I’ve also worked remotely for US companies for years (TeamOut, The Finder Global), so remote works well for me too.`,
                      `Je suis basée à ${city()}. J’ai aussi travaillé à distance pendant des années pour des entreprises américaines (TeamOut, The Finder Global) : le télétravail me convient très bien.`,
                      `Vivo en ${city()}. También trabajé en remoto durante años para empresas estadounidenses (TeamOut, The Finder Global), así que el teletrabajo me va muy bien.`)],
      actions: [emailAction()] };
  }
  const namesALanguage = SPOKEN.some(s => hasAny(text, s.aliases)) || OTHER_LANGUAGES.some(l => hasAny(text, l.aliases));
  if (intent !== 'programming' && (intent === 'spoken' || namesALanguage)) {
    return answerSpoken(text);
  }

  // 3. Specific skills or tools.
  if (skills.length) return answerSkills(skills);
  // "Do you know Jira?" (not in my list), unless the question is a broad one like "Which CRMs do you know?"
  const unknown = !['programming', 'crm', 'aiSkills', 'skills'].includes(intent) && unknownSkill(text);
  if (unknown) return unknown;

  // 4. Broader topics.
  switch (intent) {
    case 'programming':
      return answerCategory(['lang', 'front', 'back'], L('The languages and frameworks I code with:', 'Les langages et frameworks avec lesquels je code :', 'Los lenguajes y frameworks con los que programo:'));
    case 'aiSkills':
      return answerCategory(['ai'], L('My AI skills:', 'Mes compétences en IA :', 'Mis habilidades en IA:'));
    case 'crm':
      return answerCategory(['crm'], L('My CRM and productivity tools. I used the CRMs mainly for sales pipelines and client follow-up:',
        'Mes outils CRM et de productivité. J’ai surtout utilisé les CRM pour les pipelines commerciaux et le suivi client :',
        'Mis herramientas de CRM y productividad. Usé los CRM sobre todo para pipelines comerciales y seguimiento de clientes:'));
    case 'ai': {
      const assisted = PROJECTS.filter(p => p.ai === true).map(p => p.name).join(LIST_SEP);
      const hand = PROJECTS.filter(p => p.ai === false).map(p => p.name).join(LIST_SEP);
      return {
        text: [L('I say on every project whether AI helped write it.', 'J’indique sur chaque projet si l’IA a aidé à l’écrire.', 'En cada proyecto indico si la IA ayudó a escribirlo.')],
        list: [labelled(L('AI-assisted', 'Assistés par IA', 'Asistidos por IA'), `${assisted}.`),
          labelled(L('Written by hand', 'Écrits à la main', 'Escritos a mano'), `${hand}.`)],
        actions: [linkTo('#work', 'See the projects', 'Voir les projets', 'Ver los proyectos')],
      };
    }
    case 'experience':
      return {
        text: [L('7+ years of client relations and operations, internationally:', 'Plus de 7 ans de relation client et d’opérations à l’international :', 'Más de 7 años de relación con clientes y operaciones a nivel internacional:')],
        list: EXPERIENCE.slice(0, 5).map(job => [period(job), `${jobText(job, 'role')}, ${jobText(job, 'name')}`].filter(Boolean).join(' · ')),
        actions: [linkTo('#experience', 'Full experience', 'Toute l’expérience', 'Toda la experiencia')],
      };
    case 'education':
      return {
        text: [L('I’m studying software engineering at 42 Paris, a project-based, peer-reviewed school.',
                 'J’étudie l’ingénierie logicielle à 42 Paris, une école par projets, évaluée par les pairs.',
                 'Estudio ingeniería de software en 42 Paris, una escuela por proyectos con evaluación entre pares.')],
        list: EDUCATION.map(e => [period(e), `${jobText(e, 'role')}, ${jobText(e, 'name')}`].filter(Boolean).join(' · ')),
        actions: [linkTo('#education', 'Education', 'Formation', 'Formación')],
      };
    case 'demos': {
      const live = PROJECTS.filter(p => p.demo);
      return {
        text: [L('These run live in the browser:', 'Ceux-là tournent en direct dans le navigateur :', 'Estos funcionan en directo en el navegador:')],
        list: live.map(p => labelled(p.name, projectText(p, 'short'))),
        actions: live.map(p => ({ label: `${p.name} ↗`, href: p.demo })),
      };
    }
    case 'projects': {
      const featured = PROJECTS.find(p => p.featured);
      const short = featured && projectText(featured, 'short').toLowerCase();
      const role = featured && projectText(featured, 'role');
      return {
        text: [L(`${PROJECTS.length} projects, in algorithms, systems, AI, graphics and full-stack products.`,
                 `${PROJECTS.length} projets, en algorithmique, systèmes, IA, graphisme et produits full-stack.`,
                 `${PROJECTS.length} proyectos, en algoritmos, sistemas, IA, gráficos y productos full-stack.`),
          featured && L(`The one I’d show first: ${featured.name}, ${short}, where I’m ${role}.`,
                        `Celui que je montrerais en premier : ${featured.name}, ${short}, où je suis ${role}.`,
                        `El que enseñaría primero: ${featured.name}, ${short}, donde soy ${role}.`)].filter(Boolean),
        actions: [featured && { label: L(`Open ${featured.name}`, `Ouvrir ${featured.name}`, `Abrir ${featured.name}`), project: featured },
          linkTo('#work', 'All projects', 'Tous les projets', 'Todos los proyectos')].filter(Boolean),
      };
    }
    case 'skills':
    case 'about':
      return {
        text: [L('Full-stack engineer and project manager, after 7+ years of client relations and operations internationally.',
                 'Développement full-stack et gestion de projet, après plus de 7 ans de relation client et d’opérations à l’international.',
                 'Desarrollo full-stack y gestión de proyectos, tras más de 7 años de relación con clientes y operaciones a nivel internacional.'),
          L('In short:', 'En bref :', 'En resumen:')],
        list: [
          labelled(L('Code', 'Code', 'Código'), 'Python, TypeScript, JavaScript, C, SQL · React, Next.js, FastAPI · PostgreSQL, Docker'),
          labelled(L('AI', 'IA', 'IA'), L('LLMs, RAG, agents, Claude, OpenAI and Gemini APIs', 'LLM, RAG, agents, API Claude, OpenAI et Gemini', 'LLM, RAG, agentes, API de Claude, OpenAI y Gemini')),
          labelled(L('Client side', 'Côté client', 'Lado cliente'), L('HubSpot, Salesforce, Zapier, Airtable · onboarding, retention, vendors',
            'HubSpot, Salesforce, Zapier, Airtable · onboarding, fidélisation, prestataires',
            'HubSpot, Salesforce, Zapier, Airtable · onboarding, fidelización, proveedores')),
          labelled(L('Languages', 'Langues', 'Idiomas'), SPOKEN.map(spokenLine).join(LIST_SEP)),
        ],
        actions: [allSkillsLink()],
      };
    case 'greeting':
      return { text: [L('Hi! Ask me about my availability, my skills, a specific tool (HubSpot, Python, Docker…), my languages or my projects.',
                        'Bonjour ! Posez-moi vos questions sur ma disponibilité, mes compétences, un outil précis (HubSpot, Python, Docker…), mes langues ou mes projets.',
                        '¡Hola! Pregúntame por mi disponibilidad, mis habilidades, una herramienta concreta (HubSpot, Python, Docker…), mis idiomas o mis proyectos.')] };
    case 'thanks':
      return { text: [L('You’re welcome! If you’d like to talk, I’m one email away.', 'Avec plaisir ! Si vous voulez en parler, je suis à un e-mail.', '¡De nada! Si quieres hablar, estoy a un correo de distancia.')], actions: [emailAction()] };
    default:
      return answerFallback();
  }
}

function answerFallback() {
  return {
    text: [L('I don’t have an answer to that one. Try my availability, my skills, a specific tool (like HubSpot or Python), my languages or a project. Or just email me.',
             'Je n’ai pas de réponse à celle-là. Essayez ma disponibilité, mes compétences, un outil précis (comme HubSpot ou Python), mes langues ou un projet. Ou écrivez-moi directement.',
             'No tengo respuesta para eso. Prueba con mi disponibilidad, mis habilidades, una herramienta concreta (como HubSpot o Python), mis idiomas o un proyecto. O escríbeme directamente.')],
    actions: [emailAction()],
  };
}

/** The suggestion chips under the conversation. */
export const SUGGESTIONS = () => [
  L('Are you available?', 'Êtes-vous disponible ?', '¿Estás disponible?'),
  L('What are your skills?', 'Quelles sont vos compétences ?', '¿Cuáles son tus habilidades?'),
  L('Which CRMs do you know?', 'Quels CRM connaissez-vous ?', '¿Qué CRM conoces?'),
  L('Which languages do you speak?', 'Quelles langues parlez-vous ?', '¿Qué idiomas hablas?'),
  L('Tell me about Transcendance', 'Parlez-moi de Transcendance', 'Háblame de Transcendance'),
  L('Which projects used AI?', 'Quels projets ont utilisé l’IA ?', '¿Qué proyectos usaron IA?'),
];
