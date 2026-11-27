/**
 * Skills, languages and contact details: the single source for the About section's skills block
 * (src/sections/skills.js) AND for the assistant (src/components/assistant.js). Edit here, both follow.
 *
 * To teach it something:
 *   - a new tool: add a line to SKILLS, in its category. `aliases` are the ways people may type it
 *     (lowercase, no accents). `fr` / `es` are the French / Spanish names, only when they differ.
 *   - details about a tool (a version, how and where you used it): fill its `note`, e.g.
 *       note: { en: 'Used it for client pipelines.', fr: 'Utilisé pour le suivi client.', es: 'Lo usé para el seguimiento de clientes.' }
 *     The assistant adds the note to its answer.
 */

export const PROFILE = {
  email: 'morganespb@icloud.com',
  linkedin: 'https://www.linkedin.com/in/morgane-simon-03832b162',
  github: 'https://github.com/morganespb',
  cv: 'assets/Morgane_Simon-Provo_Resume.pdf',
  city: 'Paris',
};

/** Categories, in the order they are listed (same as the resume). */
export const SKILL_CATEGORIES = [
  { id: 'lang',     en: 'Programming languages', fr: 'Langages', es: 'Lenguajes' },
  { id: 'front',    en: 'Front-end',             fr: 'Front-end', es: 'Front-end' },
  { id: 'back',     en: 'Back-end',              fr: 'Back-end', es: 'Back-end' },
  { id: 'db',       en: 'Databases',             fr: 'Bases de données', es: 'Bases de datos' },
  { id: 'devops',   en: 'DevOps & tools',        fr: 'DevOps & outils', es: 'DevOps y herramientas' },
  { id: 'ai',       en: 'AI & machine learning', fr: 'IA & machine learning', es: 'IA y machine learning' },
  { id: 'graphics', en: 'Graphics',              fr: 'Graphisme', es: 'Gráficos' },
  { id: 'cs',       en: 'Computer science',      fr: 'Informatique', es: 'Informática' },
  { id: 'pm',       en: 'Project management',    fr: 'Gestion de projet', es: 'Gestión de proyectos' },
  { id: 'crm',      en: 'CRM & productivity',    fr: 'CRM & productivité', es: 'CRM y productividad' },
  { id: 'pro',      en: 'Professional',          fr: 'Professionnel', es: 'Profesional' },
];

/**
 * Every skill the site lists and the assistant can talk about.
 * `tag` (optional): a pattern to find it in project stacks, when its name alone isn't enough.
 */
export const SKILLS = [
  // Programming languages
  { name: 'Python',     cat: 'lang', aliases: ['python', 'py'] },
  { name: 'JavaScript', cat: 'lang', aliases: ['javascript', 'js', 'ecmascript'] },
  { name: 'TypeScript', cat: 'lang', aliases: ['typescript', 'ts'] },
  { name: 'C',          cat: 'lang', aliases: ['c', 'langage c', 'language c'], tag: /(^|[^a-z+#])c([^a-z+#]|$)/ },
  { name: 'C++',        cat: 'lang', aliases: ['c++', 'cpp'] },
  { name: 'Go',         cat: 'lang', aliases: ['golang', 'go'] },
  { name: 'Rust',       cat: 'lang', aliases: ['rust'] },
  { name: 'SQL',        cat: 'lang', aliases: ['sql'], tag: /sql/ },
  { name: 'HTML',       cat: 'lang', aliases: ['html', 'html5'] },
  { name: 'CSS',        cat: 'lang', aliases: ['css', 'css3', 'sass', 'scss'] },

  // Front-end
  { name: 'React',             cat: 'front', aliases: ['react', 'reactjs', 'react.js'] },
  { name: 'Next.js',           cat: 'front', aliases: ['next.js', 'nextjs'] },
  { name: 'Responsive Design', cat: 'front', aliases: ['responsive', 'responsive design', 'mobile first', 'diseno responsive'] },
  { name: 'UI/UX Design',      cat: 'front', aliases: ['ui', 'ux', 'ui/ux', 'design', 'user experience', 'interface', 'interfaces', 'diseno', 'experiencia de usuario', 'interfaz'] },
  { name: 'Figma',             cat: 'front', aliases: ['figma'] },
  { name: 'Paper',             cat: 'front', aliases: ['paper', 'paper.design', 'paper design'] },
  { name: 'Claude Design',     cat: 'front', aliases: ['claude design'] },

  // Back-end
  { name: 'Node.js',              cat: 'back', aliases: ['node', 'node.js', 'nodejs'] },
  { name: 'FastAPI',              cat: 'back', aliases: ['fastapi'] },
  { name: 'REST APIs',            cat: 'back', aliases: ['rest', 'api', 'apis', 'rest api', 'rest apis'] },
  { name: 'Authentication (passkeys, magic links)', fr: 'Authentification (passkeys, liens magiques)', es: 'Autenticación (passkeys, enlaces mágicos)', cat: 'back', aliases: ['auth', 'authentication', 'authentification', 'login', 'passkey', 'passkeys', 'magic link', 'magic links', 'oauth', 'autenticacion', 'inicio de sesion'] },
  { name: 'Payment integration',  fr: 'Intégration de paiements', es: 'Integración de pagos', cat: 'back', aliases: ['payment', 'payments', 'paiement', 'paiements', 'checkout', 'pago', 'pagos'] },
  { name: 'API development', fr: 'Développement d’API', es: 'Desarrollo de APIs', cat: 'back', aliases: ['api development', 'api design', 'developpement api', 'desarrollo de apis'] },
  { name: 'Webhooks',             cat: 'back', aliases: ['webhook', 'webhooks'] },

  // Databases
  { name: 'PostgreSQL',          cat: 'db', aliases: ['postgres', 'postgresql', 'psql', 'database', 'databases', 'base de donnees', 'bases de donnees', 'bdd', 'base de datos', 'bases de datos'] },
  { name: 'Supabase',            cat: 'db', aliases: ['supabase'] },
  { name: 'Neon',                cat: 'db', aliases: ['neon'] },
  { name: 'Drizzle ORM',         cat: 'db', aliases: ['drizzle', 'orm'] },
  { name: 'SQLAlchemy',          cat: 'db', aliases: ['sqlalchemy'] },
  { name: 'Row-Level Security',  cat: 'db', aliases: ['rls', 'row level security', 'row-level security'] },

  // DevOps & tools
  { name: 'Git',            cat: 'devops', aliases: ['git', 'version control'] },
  { name: 'GitHub',         cat: 'devops', aliases: ['github'] },
  { name: 'Docker',         cat: 'devops', aliases: ['docker', 'container', 'containers', 'conteneur', 'conteneurs', 'contenedor', 'contenedores'] },
  { name: 'Docker Compose', cat: 'devops', aliases: ['docker compose', 'docker-compose', 'compose'] },
  { name: 'Linux',          cat: 'devops', aliases: ['linux', 'unix', 'ubuntu', 'debian'] },
  { name: 'Bash',           cat: 'devops', aliases: ['bash', 'shell', 'zsh', 'terminal', 'command line'] },
  { name: 'nginx',          cat: 'devops', aliases: ['nginx'] },
  { name: 'Vercel',         cat: 'devops', aliases: ['vercel', 'cloud', 'cloud deployment', 'hosting'] },
  { name: 'CI/CD',          cat: 'devops', aliases: ['ci', 'cd', 'ci/cd', 'continuous integration', 'deployment', 'deploy', 'deploiement', 'despliegue', 'integracion continua'] },
  { name: 'Code review', fr: 'Revue de code', es: 'Revisión de código', cat: 'devops', aliases: ['code review', 'code reviews', 'peer review', 'revue de code', 'revision de codigo'], note: { en: 'Peer code reviews and evaluations of other students’ projects at 42 Paris.', fr: 'Revues de code et évaluations des projets d’autres étudiants à 42 Paris.', es: 'Revisiones de código y evaluaciones de proyectos de otros estudiantes en 42 Paris.' } },
  { name: 'Automated testing', fr: 'Tests automatisés', es: 'Tests automatizados', cat: 'devops', aliases: ['test', 'tests', 'testing', 'unit tests', 'tests unitaires', 'pruebas', 'pruebas unitarias'] },

  // AI & machine learning
  { name: 'AI integration', fr: 'Intégration d’IA', es: 'Integración de IA', cat: 'ai', aliases: ['ai integration', 'integration ia', 'integracion de ia'] },
  { name: 'Large language models (LLM)', fr: 'Grands modèles de langage (LLM)', es: 'Modelos de lenguaje (LLM)', cat: 'ai', aliases: ['llm', 'llms', 'language model', 'language models', 'modele de langage', 'modeles de langage', 'modelo de lenguaje', 'modelos de lenguaje'] },
  { name: 'RAG',                cat: 'ai', aliases: ['rag', 'retrieval', 'retrieval augmented generation'] },
  { name: 'AI agents',          fr: 'Agents IA', es: 'Agentes de IA', cat: 'ai', aliases: ['agent', 'agents', 'ai agent', 'ai agents', 'agentic', 'agente', 'agentes', 'agentes de ia'] },
  { name: 'Prompt engineering', cat: 'ai', aliases: ['prompt', 'prompts', 'prompt engineering', 'prompting'] },
  { name: 'Claude API',         cat: 'ai', aliases: ['claude', 'anthropic', 'claude api'] },
  { name: 'Claude Code',        cat: 'ai', aliases: ['claude code'] },
  { name: 'Cursor',             cat: 'ai', aliases: ['cursor', 'cursor ai', 'cursor ide'] },
  { name: 'OpenAI API',         cat: 'ai', aliases: ['openai', 'gpt', 'chatgpt', 'openai api'] },
  { name: 'Gemini',             cat: 'ai', aliases: ['gemini', 'google ai'] },
  { name: 'Computer vision',    fr: 'Vision par ordinateur', es: 'Visión por computadora', cat: 'ai', aliases: ['computer vision', 'vision', 'vision par ordinateur', 'vision por computadora', 'vision artificial'] },

  // Graphics
  { name: 'three.js',          cat: 'graphics', aliases: ['three.js', 'threejs', 'three'] },
  { name: 'WebGL',             cat: 'graphics', aliases: ['webgl', '3d'] },
  { name: 'GLSL shaders',      cat: 'graphics', aliases: ['glsl', 'shader', 'shaders'], tag: /shader|glsl/ },
  { name: 'Creative coding',   cat: 'graphics', aliases: ['creative coding', 'creative code'] },
  { name: 'Generative art',    fr: 'Art génératif', es: 'Arte generativo', cat: 'graphics', aliases: ['generative', 'generative art', 'art generatif', 'arte generativo'] },
  { name: 'OpenCV',            cat: 'graphics', aliases: ['opencv'] },
  { name: 'MediaPipe',         cat: 'graphics', aliases: ['mediapipe', 'hand tracking'] },
  { name: 'TouchDesigner',     cat: 'graphics', aliases: ['touchdesigner', 'touch designer'] },
  { name: 'Houdini',           cat: 'graphics', aliases: ['houdini', 'vfx'] },

  // Computer science
  { name: 'Software architecture', fr: 'Architecture logicielle', es: 'Arquitectura de software', cat: 'cs', aliases: ['architecture', 'software architecture', 'architecture logicielle', 'arquitectura', 'arquitectura de software', 'system design'] },
  { name: 'Problem solving', fr: 'Résolution de problèmes', es: 'Resolución de problemas', cat: 'cs', aliases: ['problem solving', 'resolution de problemes', 'resolucion de problemas'] },
  { name: 'Data structures & algorithms', fr: 'Structures de données & algorithmes', es: 'Estructuras de datos y algoritmos', cat: 'cs', aliases: ['algorithm', 'algorithms', 'algorithmique', 'algorithme', 'algorithmes', 'data structures', 'structures de donnees', 'algoritmo', 'algoritmos', 'estructuras de datos'] },
  { name: 'Multithreading',     cat: 'cs', aliases: ['multithreading', 'threads', 'thread', 'mutex'] },
  { name: 'Concurrency',        fr: 'Concurrence', es: 'Concurrencia', cat: 'cs', aliases: ['concurrency', 'concurrence', 'parallelism', 'parallelisme', 'concurrencia', 'paralelismo'] },
  { name: 'Networking (TCP)',   fr: 'Réseau (TCP)', es: 'Redes (TCP)', cat: 'cs', aliases: ['networking', 'network', 'tcp', 'sockets', 'socket', 'reseau', 'reseaux', 'redes'] },
  { name: 'Memory management',  fr: 'Gestion mémoire', es: 'Gestión de memoria', cat: 'cs', aliases: ['memory', 'memory management', 'malloc', 'gestion memoire', 'memoire', 'memoria', 'gestion de memoria'] },

  // Project management
  { name: 'Project management',  fr: 'Gestion de projet', es: 'Gestión de proyectos', cat: 'pm', aliases: ['project management', 'project manager', 'gestion de projet', 'chef de projet', 'pm', 'planning', 'gestion de proyectos', 'jefa de proyecto'], note: { en: 'Event projects at TeamOut from client brief and budget to vendors, logistics and on-site delivery; now AI & Front-end Lead on Transcendance.', fr: 'Projets événementiels chez TeamOut, du brief client et du budget jusqu’aux prestataires, à la logistique et à la livraison sur place ; aujourd’hui Lead IA & front-end sur Transcendance.', es: 'Proyectos de eventos en TeamOut, del brief del cliente y el presupuesto a los proveedores, la logística y la entrega in situ; hoy, AI & Front-end Lead en Transcendance.' } },
  { name: 'Agile methodologies', fr: 'Méthodes agiles', es: 'Metodologías ágiles', cat: 'pm', aliases: ['agile', 'scrum', 'kanban', 'sprint', 'sprints', 'agilite', 'methodes agiles', 'metodologias agiles', 'agil'], note: { en: 'Team projects at 42 run agile, with weekly team calls and Git.', fr: 'Les projets d’équipe à 42 se font en agile, avec des points hebdomadaires et Git.', es: 'Los proyectos en equipo de 42 se hacen en agile, con reuniones semanales y Git.' } },
  { name: 'Requirements analysis', fr: 'Analyse des besoins', es: 'Análisis de requisitos', cat: 'pm', aliases: ['requirements', 'requirements analysis', 'analyse des besoins', 'cahier des charges', 'recueil des besoins', 'analisis de requisitos', 'requisitos'], note: { en: 'At TeamOut every retreat started from the client’s requirements and budget.', fr: 'Chez TeamOut, chaque séminaire partait du besoin et du budget du client.', es: 'En TeamOut, cada retiro empezaba por los requisitos y el presupuesto del cliente.' } },
  { name: 'Stakeholder communication', fr: 'Communication avec les parties prenantes', es: 'Comunicación con stakeholders', cat: 'pm', aliases: ['stakeholder', 'stakeholders', 'stakeholder management', 'parties prenantes', 'partes interesadas'], note: { en: 'Single point of contact for owners, partners and authorities at Neo Collective; client presentations at TeamOut.', fr: 'Point de contact unique des propriétaires, partenaires et autorités chez Neo Collective ; présentations clients chez TeamOut.', es: 'Punto de contacto único con propietarios, socios y autoridades en Neo Collective; presentaciones a clientes en TeamOut.' } },
  { name: 'Team collaboration', fr: 'Travail en équipe', es: 'Trabajo en equipo', cat: 'pm', aliases: ['teamwork', 'team work', 'collaboration', 'travail en equipe', 'trabajo en equipo'] },
  { name: 'Time management', fr: 'Gestion du temps', es: 'Gestión del tiempo', cat: 'pm', aliases: ['time management', 'deadlines', 'gestion du temps', 'gestion del tiempo'] },
  { name: 'Budgeting', fr: 'Gestion de budget', es: 'Gestión de presupuestos', cat: 'pm', aliases: ['budget', 'budgets', 'budgeting', 'presupuesto', 'presupuestos'], note: { en: 'Event budgets at TeamOut, for retreats of 10 to 400 people.', fr: 'Budgets événementiels chez TeamOut, pour des séminaires de 10 à 400 personnes.', es: 'Presupuestos de eventos en TeamOut, para retiros de 10 a 400 personas.' } },

  // CRM & productivity
  { name: 'HubSpot',       cat: 'crm', aliases: ['hubspot'], note: { en: 'Used mainly for sales pipelines and client follow-up.', fr: 'Utilisé surtout pour les pipelines commerciaux et le suivi client.', es: 'Lo usé sobre todo para pipelines comerciales y seguimiento de clientes.' } },
  { name: 'Salesforce',    cat: 'crm', aliases: ['salesforce', 'sfdc'], note: { en: 'Used mainly for sales pipelines and client follow-up.', fr: 'Utilisé surtout pour les pipelines commerciaux et le suivi client.', es: 'Lo usé sobre todo para pipelines comerciales y seguimiento de clientes.' } },
  { name: 'Zapier',        cat: 'crm', aliases: ['zapier', 'automation', 'automations', 'automatisation', 'workflow', 'workflows', 'automatizacion', 'automatizaciones'] },
  { name: 'Airtable',      cat: 'crm', aliases: ['airtable'], note: { en: 'At TeamOut I built the company’s first database of activity vendors in Airtable.', fr: 'Chez TeamOut, j’ai construit sur Airtable la première base de données des prestataires d’activités de l’entreprise.', es: 'En TeamOut creé en Airtable la primera base de datos de proveedores de actividades de la empresa.' } },
  { name: 'Notion',        cat: 'crm', aliases: ['notion'] },
  { name: 'Monday',        cat: 'crm', aliases: ['monday', 'monday.com'] },
  { name: 'Slack',         cat: 'crm', aliases: ['slack'] },
  { name: 'Stripe',        cat: 'crm', aliases: ['stripe'] },
  { name: 'Bubble',        cat: 'crm', aliases: ['bubble', 'no-code', 'nocode', 'no code'] },

  // Professional
  { name: 'Customer success',    cat: 'pro', aliases: ['customer success', 'csm', 'customer experience', 'client experience', 'relation client', 'service client', 'customer service', 'atencion al cliente', 'experiencia del cliente', 'relacion con clientes', 'servicio al cliente'], note: { en: 'At TeamOut I ran the customer journey from booking to event, with daily online support; at Believe Surf & Yoga I owned the guest experience.', fr: 'Chez TeamOut, j’ai géré le parcours client de la réservation à l’événement, avec un support en ligne quotidien ; chez Believe Surf & Yoga, j’étais responsable de l’expérience client.', es: 'En TeamOut gestioné el recorrido del cliente desde la reserva hasta el evento, con soporte online diario; en Believe Surf & Yoga era responsable de la experiencia de los huéspedes.' } },
  { name: 'Client onboarding & retention', fr: 'Onboarding & fidélisation client', es: 'Onboarding y fidelización de clientes', cat: 'pro', aliases: ['onboarding', 'retention', 'fidelisation', 'fidelizacion'], note: { en: 'Built and kept a portfolio of owners and guests as an independent property manager (2020 – 2024).', fr: 'J’ai construit et fidélisé un portefeuille de propriétaires et de clients comme property manager indépendante (2020 – 2024).', es: 'Construí y fidelicé una cartera de propietarios y huéspedes como property manager independiente (2020 – 2024).' } },
  { name: 'Vendor management',   fr: 'Gestion des prestataires', es: 'Gestión de proveedores', cat: 'pro', aliases: ['vendor', 'vendors', 'supplier', 'suppliers', 'prestataire', 'prestataires', 'fournisseurs', 'proveedor', 'proveedores'], note: { en: 'Sourced and managed an international vendor network at TeamOut, and built the company’s first database of activity vendors in Airtable.', fr: 'Sourcing et gestion d’un réseau de prestataires internationaux chez TeamOut, avec la première base de données des prestataires d’activités de l’entreprise, que j’ai construite sur Airtable.', es: 'Búsqueda y gestión de una red internacional de proveedores en TeamOut; creé en Airtable la primera base de datos de proveedores de actividades de la empresa.' } },
  { name: 'Recruiting',          fr: 'Recrutement', es: 'Reclutamiento', cat: 'pro', aliases: ['recruiting', 'recruitment', 'hiring', 'recrutement', 'sourcing', 'reclutamiento', 'seleccion de personal'], note: { en: 'Freelance recruiter for The Finder Global (2019 – 2022): sourcing sales agents, interviews and selection tests.', fr: 'Recruteuse freelance pour The Finder Global (2019 – 2022) : sourcing d’agents commerciaux, entretiens et tests de sélection.', es: 'Reclutadora freelance para The Finder Global (2019 – 2022): búsqueda de agentes comerciales, entrevistas y pruebas de selección.' } },
  { name: 'Team leadership',     fr: 'Management d’équipe', es: 'Liderazgo de equipos', cat: 'pro', aliases: ['leadership', 'management', 'team lead', 'manager', 'managing', 'management d equipe', 'encadrement', 'liderazgo', 'gestion de equipos'], note: { en: 'Led an international team of 20 at Believe Surf & Yoga, and coordinated maintenance, admin and accounting teams at Neo Collective.', fr: 'J’ai dirigé une équipe internationale de 20 personnes chez Believe Surf & Yoga, et coordonné les équipes maintenance, administratif et comptabilité chez Neo Collective.', es: 'Dirigí un equipo internacional de 20 personas en Believe Surf & Yoga y coordiné los equipos de mantenimiento, administración y contabilidad en Neo Collective.' } },
  { name: 'Financial reporting', fr: 'Reporting financier', es: 'Reporting financiero', cat: 'pro', aliases: ['reporting', 'financial', 'finance', 'financier', 'finanzas'], note: { en: 'Financial tracking and management reporting at Believe Surf & Yoga; event budgets at TeamOut.', fr: 'Suivi financier et reporting de gestion chez Believe Surf & Yoga ; budgets événementiels chez TeamOut.', es: 'Seguimiento financiero y reporting de gestión en Believe Surf & Yoga; presupuestos de eventos en TeamOut.' } },
  { name: 'Startup environment', fr: 'Environnement startup', es: 'Entorno startup', cat: 'pro', aliases: ['startup', 'start-up', 'y combinator', 'yc'], note: { en: 'Core team member of TeamOut, a fast-growing Y Combinator startup (2021 – 2024).', fr: 'Membre de l’équipe cœur de TeamOut, une startup Y Combinator en forte croissance (2021 – 2024).', es: 'Miembro del equipo principal de TeamOut, una startup de Y Combinator en fuerte crecimiento (2021 – 2024).' } },
  { name: 'Event planning',      fr: 'Organisation d’événements', es: 'Organización de eventos', cat: 'pro', aliases: ['event', 'events', 'event planning', 'evenement', 'evenements', 'evenementiel', 'retreat', 'retreats', 'seminaire', 'evento', 'eventos', 'organizacion de eventos'], note: { en: 'Head of Event Planning at TeamOut (Y Combinator), 2021 – 2024: company retreats end to end.', fr: 'Head of Event Planning chez TeamOut (Y Combinator), 2021 – 2024 : séminaires d’entreprise de bout en bout.', es: 'Head of Event Planning en TeamOut (Y Combinator), 2021 – 2024: retiros de empresa de principio a fin.' } },
];

/** Spoken languages. */
export const SPOKEN = [
  { en: 'French',  fr: 'français', es: 'francés', level: { en: 'native', fr: 'natif', es: 'nativo' },                            aliases: ['french', 'francais', 'frances'] },
  { en: 'English', fr: 'anglais',  es: 'inglés',  level: { en: 'fluent', fr: 'courant', es: 'fluido' },                          aliases: ['english', 'anglais', 'ingles'] },
  { en: 'Spanish', fr: 'espagnol', es: 'español', level: { en: 'conversational', fr: 'conversationnel', es: 'conversacional' }, aliases: ['spanish', 'espagnol', 'espanol', 'castillan', 'castellano'] },
];

/** Other spoken languages people may ask about, so the assistant can answer "not that one" politely. */
export const OTHER_LANGUAGES = [
  { en: 'German',     fr: 'allemand',    es: 'alemán',    aliases: ['german', 'allemand', 'aleman'] },
  { en: 'Italian',    fr: 'italien',     es: 'italiano',  aliases: ['italian', 'italien', 'italiano'] },
  { en: 'Portuguese', fr: 'portugais',   es: 'portugués', aliases: ['portuguese', 'portugais', 'portugues'] },
  { en: 'Dutch',      fr: 'néerlandais', es: 'neerlandés', aliases: ['dutch', 'neerlandais', 'neerlandes', 'holandes'] },
  { en: 'Chinese',    fr: 'chinois',     es: 'chino',     aliases: ['chinese', 'chinois', 'chino', 'mandarin'] },
  { en: 'Japanese',   fr: 'japonais',    es: 'japonés',   aliases: ['japanese', 'japonais', 'japones'] },
  { en: 'Arabic',     fr: 'arabe',       es: 'árabe',     aliases: ['arabic', 'arabe'] },
  { en: 'Russian',    fr: 'russe',       es: 'ruso',      aliases: ['russian', 'russe', 'ruso'] },
  { en: 'Korean',     fr: 'coréen',      es: 'coreano',   aliases: ['korean', 'coreen', 'coreano'] },
  { en: 'Catalan',    fr: 'catalan',     es: 'catalán',   aliases: ['catalan'] },
  { en: 'Polish',     fr: 'polonais',    es: 'polaco',    aliases: ['polish', 'polonais', 'polaco'] },
  { en: 'Swedish',    fr: 'suédois',     es: 'sueco',     aliases: ['swedish', 'suedois', 'sueco'] },
];
