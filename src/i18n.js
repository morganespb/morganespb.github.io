/**
 * i18n.js — English / French / Spanish.
 *
 * Which language: ?lang=fr (or ?lang=en, ?lang=es) in the address wins, so you can send a link straight to
 * one version. Otherwise the visitor's last choice (remembered in the browser), otherwise their
 * browser's language (French and Spanish browsers get theirs), otherwise English.
 *
 * Text in index.html is marked with attributes and filled from STRINGS below:
 *   data-i18n="key"              → the element's text
 *   data-i18n-placeholder="key"  → its placeholder (form fields)
 *   data-i18n-aria="key"         → its aria-label (for screen readers)
 *   data-i18n-alt="key"          → an image's alt text
 * Project, group and job texts are translated in src/data/projects.fr.js and projects.es.js.
 */

export const LANGS = ['en', 'fr', 'es'];

/** The page language, decided once at load. */
export const lang = resolveLang();

function resolveLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(fromUrl)) {
    remember(fromUrl);
    return fromUrl;
  }
  try {
    const saved = localStorage.getItem('lang');
    if (LANGS.includes(saved)) return saved;
  } catch { /* storage blocked (private mode…): ignore */ }
  const browser = navigator.language?.toLowerCase().slice(0, 2);
  return LANGS.includes(browser) ? browser : 'en';
}

function remember(value) {
  try { localStorage.setItem('lang', value); } catch { /* ignore */ }
}

/**
 * Translate a key. {name}-style placeholders are filled from `values`.
 * Falls back to English, then to the key itself, so a missing translation is visible but harmless.
 */
export function t(key, values = {}) {
  const text = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
}

/** Fill every marked element in the page, and set <html lang>, the title and the description. */
export function applyTranslations(root = document) {
  document.documentElement.lang = lang;
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));

  for (const el of root.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  for (const el of root.querySelectorAll('[data-i18n-placeholder]')) el.placeholder = t(el.dataset.i18nPlaceholder);
  for (const el of root.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', t(el.dataset.i18nAria));
  for (const el of root.querySelectorAll('[data-i18n-alt]')) el.alt = t(el.dataset.i18nAlt);
}

/**
 * The EN / FR / ES links. Each is a real link (?lang=xx, keeping the current #section), so it works
 * without JavaScript tricks and can be opened in a new tab; the current one is marked.
 */
export function initLangSwitch(links) {
  for (const link of links) {
    const target = link.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set('lang', target);
    link.href = url.pathname + url.search + location.hash;
    if (target === lang) link.setAttribute('aria-current', 'true');
    link.addEventListener('click', () => remember(target));
  }
}

const STRINGS = {
  en: {
    'skills.langs': 'Spoken languages',
    'assistant.open': 'Ask me anything',
    'assistant.title': 'Ask about Morgane',
    'assistant.sub': 'Answers come straight from my CV and projects.',
    'assistant.placeholder': 'Availability, a tool, a language…',
    'assistant.inputLabel': 'Your question',
    'assistant.send': 'Send',
    'edu.title': 'Education',
    'meta.title': 'Morgane Simon-Provo — Full-stack engineer & project manager',
    'meta.description': 'Morgane Simon-Provo, full-stack engineer and project manager. Web products, AI tools and systems, after 7+ years of client relations and operations internationally. Based in Paris.',
    'skip': 'Skip to work',
    'lang.label': 'Language',
    'status.open': 'Open to work',
    'menu': 'Menu',
    'close': 'Close',
    'nav.label': 'Main',
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.experience': 'Experience',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'menu.talk': 'Let’s talk',
    'menu.socials': 'Socials',
    'hero.label': 'Introduction',
    'hero.skill1': 'Full-stack engineering',
    'hero.skill2': 'Project management',
    'hero.skill3': 'AI & language-model tools',
    'hero.intro': 'Full-stack engineer and project manager. I build web products and AI tools, after seven years leading the projects and teams around them.',
    'marquee.1': 'Full stack',
    'marquee.2': 'AI tools',
    'marquee.3': 'Systems',
    'marquee.4': 'Algorithms',
    'marquee.5': 'Project management',
    'work.title': 'Selected work',
    'work.nav': 'Jump to a group',
    'work.featured': 'Featured',
    'work.readCase': 'Read the case study',
    'work.experienceChip': 'Professional experience',
    'exp.title': 'Professional experience',
    'exp.intro': '7+ years of client relations and operations, internationally.',
    'about.title': 'About me',
    'about.p1': 'I’m Morgane. For more than seven years I worked with clients internationally, in hospitality, events and property management, most recently as Head of Event Planning on the core team of a Y Combinator startup. I’m trilingual (French, English, Spanish) and used to leading international teams of up to 20 people.',
    'about.p2': 'Now I build software. I’m training as a developer at 42 Paris (Python, C, SQL, Unix), and I use code to automate workflows, make data reliable and build web products and AI tools.',
    'about.p3': 'I care about the whole path, from the first conversation about what people need to the last detail of how it feels to use.',
    'about.tools': 'Tools',
    'about.cv': 'Download CV',
    'about.names': 'Places I’ve worked with',
    'about.portraitAlt': 'Portrait of Morgane Simon-Provo',
    'contact.title': 'Every good project starts with a conversation. Tell me what you’re working on, and let’s see how I can help.',
    'contact.email': 'Email',
    'copy': 'Copy',
    'copy.done': 'Copied',
    'copy.fallback': 'Press ⌘C',
    'form.name': 'Name*',
    'form.namePh': 'Enter your full name',
    'form.email': 'Email*',
    'form.emailPh': 'Enter your email',
    'form.subject': 'Subject*',
    'form.subjectPh': 'Select a subject',
    'form.opt1': 'A role on your team',
    'form.opt2': 'A freelance project',
    'form.opt3': 'Something else',
    'form.message': 'Message',
    'form.messagePh': 'Enter the details',
    'form.send': 'Let’s get in touch',
    'form.note': 'Opens your mail app. I usually reply within a day.',
    'footer.top': 'Back to top ↑',
    'origin.school': '42 Paris',
    'origin.personal': 'Personal',
    'tag.team': 'Team',
    'ai.yes': 'AI-assisted',
    'ai.no': 'Written by hand',
    'alt.cover': 'Illustration of {name}',
    'alt.screenshot': 'Screenshot of {name}',
    'project.overview': 'Overview',
    'project.how': 'How it works',
    'project.details': 'Details',
    'project.role': 'My role',
    'project.stack': 'Stack',
    'project.team': 'Team',
    'project.ai': 'AI',
    'project.status': 'Status',
    'project.code': 'Code',
    'project.group': 'Group project',
    'project.solo': 'Solo',
    'project.private': 'Private repository',
    'project.demo': 'Live demo ↗',
    'project.source': 'Source code ↗',
    'project.previous': '← Previous',
    'project.next': 'Next →',
    'project.more': 'More projects',
  },

  fr: {
    'skills.langs': 'Langues parlées',
    'assistant.open': 'Posez-moi vos questions',
    'assistant.title': 'Questions sur Morgane',
    'assistant.sub': 'Les réponses viennent directement de mon CV et de mes projets.',
    'assistant.placeholder': 'Disponibilité, un outil, une langue…',
    'assistant.inputLabel': 'Votre question',
    'assistant.send': 'Envoyer',
    'edu.title': 'Formation',
    'meta.title': 'Morgane Simon-Provo — Développement full-stack & gestion de projet',
    'meta.description': 'Morgane Simon-Provo : développement full-stack et gestion de projet. Produits web, outils d’IA et systèmes, après plus de 7 ans de relation client et d’opérations à l’international. Basée à Paris.',
    'skip': 'Aller aux projets',
    'lang.label': 'Langue',
    'status.open': 'Disponible',
    'menu': 'Menu',
    'close': 'Fermer',
    'nav.label': 'Principale',
    'nav.home': 'Accueil',
    'nav.work': 'Projets',
    'nav.experience': 'Expérience',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'menu.talk': 'Écrivez-moi',
    'menu.socials': 'Réseaux',
    'hero.label': 'Présentation',
    'hero.skill1': 'Développement full-stack',
    'hero.skill2': 'Gestion de projet',
    'hero.skill3': 'IA & outils de modèles de langage',
    'hero.intro': 'Développement full-stack et gestion de projet. Je construis des produits web et des outils d’IA, après sept ans à piloter les projets et les équipes qui les entourent.',
    'marquee.1': 'Full stack',
    'marquee.2': 'Outils IA',
    'marquee.3': 'Systèmes',
    'marquee.4': 'Algorithmes',
    'marquee.5': 'Gestion de projet',
    'work.title': 'Projets choisis',
    'work.nav': 'Aller à un groupe',
    'work.featured': 'À la une',
    'work.readCase': 'Lire l’étude de cas',
    'work.experienceChip': 'Expérience professionnelle',
    'exp.title': 'Expérience professionnelle',
    'exp.intro': 'Plus de 7 ans de relation client et d’opérations à l’international.',
    'about.title': 'À propos',
    'about.p1': 'Je suis Morgane. Pendant plus de sept ans, j’ai travaillé avec des clients à l’international, dans l’hôtellerie, l’événementiel et la gestion immobilière, dont un poste de Head of Event Planning dans l’équipe cœur d’une startup Y Combinator. Trilingue (français, anglais, espagnol), je suis habituée à piloter des équipes internationales jusqu’à 20 personnes.',
    'about.p2': 'Aujourd’hui, je construis des logiciels. Je me forme au développement à 42 Paris (Python, C, SQL, Unix), et j’utilise le code pour automatiser les workflows, fiabiliser les données et construire des produits web et des outils d’IA.',
    'about.p3': 'Je tiens à tout le chemin, de la première conversation sur ce dont les gens ont besoin jusqu’au dernier détail de l’expérience d’utilisation.',
    'about.tools': 'Outils',
    'about.cv': 'Télécharger le CV',
    'about.names': 'Là où j’ai travaillé',
    'about.portraitAlt': 'Portrait de Morgane Simon-Provo',
    'contact.title': 'Tout bon projet commence par une conversation. Dites-moi sur quoi vous travaillez, et voyons comment je peux aider.',
    'contact.email': 'E-mail',
    'copy': 'Copier',
    'copy.done': 'Copié',
    'copy.fallback': 'Faites ⌘C',
    'form.name': 'Nom*',
    'form.namePh': 'Votre nom complet',
    'form.email': 'E-mail*',
    'form.emailPh': 'Votre adresse e-mail',
    'form.subject': 'Objet*',
    'form.subjectPh': 'Choisissez un objet',
    'form.opt1': 'Un poste dans votre équipe',
    'form.opt2': 'Une mission freelance',
    'form.opt3': 'Autre chose',
    'form.message': 'Message',
    'form.messagePh': 'Les détails',
    'form.send': 'Prendre contact',
    'form.note': 'Ouvre votre messagerie. Je réponds en général sous 24 h.',
    'footer.top': 'Haut de page ↑',
    'origin.school': '42 Paris',
    'origin.personal': 'Personnel',
    'tag.team': 'Équipe',
    'ai.yes': 'Assisté par IA',
    'ai.no': 'Écrit à la main',
    'alt.cover': 'Illustration de {name}',
    'alt.screenshot': 'Capture d’écran de {name}',
    'project.overview': 'Présentation',
    'project.how': 'Fonctionnement',
    'project.details': 'Détails',
    'project.role': 'Mon rôle',
    'project.stack': 'Stack',
    'project.team': 'Équipe',
    'project.ai': 'IA',
    'project.status': 'Statut',
    'project.code': 'Code',
    'project.group': 'Projet de groupe',
    'project.solo': 'Solo',
    'project.private': 'Dépôt privé',
    'project.demo': 'Démo en ligne ↗',
    'project.source': 'Code source ↗',
    'project.previous': '← Précédent',
    'project.next': 'Suivant →',
    'project.more': 'Autres projets',
  },
  es: {
    'skills.langs': 'Idiomas',
    'assistant.open': 'Pregúntame lo que quieras',
    'assistant.title': 'Preguntas sobre Morgane',
    'assistant.sub': 'Las respuestas salen directamente de mi CV y mis proyectos.',
    'assistant.placeholder': 'Disponibilidad, una herramienta, un idioma…',
    'assistant.inputLabel': 'Tu pregunta',
    'assistant.send': 'Enviar',
    'edu.title': 'Formación',
    'meta.title': 'Morgane Simon-Provo — Full-stack engineer & project manager',
    'meta.description': 'Morgane Simon-Provo: desarrollo full-stack y gestión de proyectos. Productos web, herramientas de IA y sistemas, tras más de 7 años de relación con clientes y operaciones a nivel internacional. En París.',
    'skip': 'Ir a los proyectos',
    'lang.label': 'Idioma',
    'status.open': 'Disponible',
    'menu': 'Menú',
    'close': 'Cerrar',
    'nav.label': 'Principal',
    'nav.home': 'Inicio',
    'nav.work': 'Proyectos',
    'nav.experience': 'Experiencia',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'menu.talk': 'Hablemos',
    'menu.socials': 'Redes',
    'hero.label': 'Presentación',
    'hero.skill1': 'Desarrollo full-stack',
    'hero.skill2': 'Gestión de proyectos',
    'hero.skill3': 'IA y modelos de lenguaje',
    'hero.intro': 'Desarrollo full-stack y gestión de proyectos. Construyo productos web y herramientas de IA, después de siete años dirigiendo los proyectos y los equipos que los rodean.',
    'marquee.1': 'Full stack',
    'marquee.2': 'Herramientas IA',
    'marquee.3': 'Sistemas',
    'marquee.4': 'Algoritmos',
    'marquee.5': 'Gestión de proyectos',
    'work.title': 'Proyectos seleccionados',
    'work.nav': 'Ir a un grupo',
    'work.featured': 'Destacado',
    'work.readCase': 'Leer el caso',
    'work.experienceChip': 'Experiencia profesional',
    'exp.title': 'Experiencia profesional',
    'exp.intro': 'Más de 7 años de relación con clientes y operaciones a nivel internacional.',
    'about.title': 'Sobre mí',
    'about.p1': 'Soy Morgane. Durante más de siete años trabajé con clientes internacionales en hostelería, eventos y gestión de propiedades, la última vez como Head of Event Planning en el equipo principal de una startup de Y Combinator. Soy trilingüe (francés, inglés, español) y estoy acostumbrada a dirigir equipos internacionales de hasta 20 personas.',
    'about.p2': 'Ahora construyo software. Me estoy formando como desarrolladora en 42 Paris (Python, C, SQL, Unix) y uso el código para automatizar flujos de trabajo, hacer fiables los datos y construir productos web y herramientas de IA.',
    'about.p3': 'Me importa todo el camino, desde la primera conversación sobre lo que la gente necesita hasta el último detalle de cómo se siente al usarlo.',
    'about.tools': 'Herramientas',
    'about.cv': 'Descargar el CV',
    'about.names': 'Donde he trabajado',
    'about.portraitAlt': 'Retrato de Morgane Simon-Provo',
    'contact.title': 'Todo buen proyecto empieza con una conversación. Cuéntame en qué estás trabajando y veamos cómo puedo ayudar.',
    'contact.email': 'Correo',
    'copy': 'Copiar',
    'copy.done': 'Copiado',
    'copy.fallback': 'Pulsa ⌘C',
    'form.name': 'Nombre*',
    'form.namePh': 'Tu nombre completo',
    'form.email': 'Correo*',
    'form.emailPh': 'Tu correo electrónico',
    'form.subject': 'Asunto*',
    'form.subjectPh': 'Elige un asunto',
    'form.opt1': 'Un puesto en tu equipo',
    'form.opt2': 'Un proyecto freelance',
    'form.opt3': 'Otra cosa',
    'form.message': 'Mensaje',
    'form.messagePh': 'Los detalles',
    'form.send': 'Ponerse en contacto',
    'form.note': 'Abre tu aplicación de correo. Suelo responder en un día.',
    'footer.top': 'Volver arriba ↑',
    'origin.school': '42 Paris',
    'origin.personal': 'Personal',
    'tag.team': 'Equipo',
    'ai.yes': 'Asistido por IA',
    'ai.no': 'Escrito a mano',
    'alt.cover': 'Ilustración de {name}',
    'alt.screenshot': 'Captura de pantalla de {name}',
    'project.overview': 'Resumen',
    'project.how': 'Cómo funciona',
    'project.details': 'Detalles',
    'project.role': 'Mi rol',
    'project.stack': 'Stack',
    'project.team': 'Equipo',
    'project.ai': 'IA',
    'project.status': 'Estado',
    'project.code': 'Código',
    'project.group': 'Proyecto en grupo',
    'project.solo': 'Individual',
    'project.private': 'Repositorio privado',
    'project.demo': 'Demo en línea ↗',
    'project.source': 'Código fuente ↗',
    'project.previous': '← Anterior',
    'project.next': 'Siguiente →',
    'project.more': 'Más proyectos',
  },
};
