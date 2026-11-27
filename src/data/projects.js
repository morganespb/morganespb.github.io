/**
 * Portfolio content. Edit this file to add or change a project; the page renders from it.
 *
 * Project fields
 *   id, name        identity (id must be unique)
 *   group           which Work group it appears in (id from GROUPS: algo, systems, ai, graphics, school, personal)
 *   origin          'school' (42 Paris) or 'personal'
 *   ai              true = AI-assisted, false = written by hand, null = not stated yet
 *   short           one line, shown on the card and at the top of the detail view
 *   tags            stack, separated by " · "
 *   img             screenshot in assets/, or a generated cover in assets/covers/ (tools/make-covers.py)
 *   demo, code      optional links
 *   private         true when the repository is private (no code link is shown)
 *   team, status    optional details ("In progress", …)
 *   featured        true = shown large at the top of Work (one project), and also listed in its group
 *   role            optional: my role in a team project
 *   wide            optional wide picture for the featured panel and the detail view
 *   desc            the overview paragraph
 *   stats           [value, label] pairs for the key numbers
 *   how             "How it works" bullet points
 *
 * The order of PROJECTS is the order on the page. French texts live in projects.fr.js, Spanish in projects.es.js.
 */
import { lang, t } from '../i18n.js';
import { PROJECTS_FR, GROUPS_FR, EXPERIENCE_FR, EDUCATION_FR, EARLIER_FR } from './projects.fr.js';
import { PROJECTS_ES, GROUPS_ES, EXPERIENCE_ES, EDUCATION_ES, EARLIER_ES } from './projects.es.js';


/**
 * The groups of the Work section, in page order. Each project belongs to exactly one (its `group`).
 * Professional experience is its own section, below (EXPERIENCE).
 */
export const GROUPS = [
  { id: 'algo',     label: 'Algorithms',            intro: 'Search, routing, sorting and mazes.' },
  { id: 'systems',  label: 'Systems',               intro: 'Threads, sockets, binaries and the CPU underneath.' },
  { id: 'ai',       label: 'AI',                    intro: 'Language models made reliable: constrained output and grounded answers.' },
  { id: 'graphics', label: 'Graphics',              intro: 'Particles, shaders, cameras and hands.' },
  { id: 'school',   label: 'Other school projects', intro: 'More from the 42 Paris curriculum.' },
  { id: 'personal', label: 'Personal projects',     intro: 'Products I build for myself and the people around me.' },
];


export const PROJECTS = [
  {
    id: 'resonant', name: 'Resonant Dust', group: 'graphics', origin: 'personal', ai: true,
    short: 'A million GPU particles that move to music',
    tags: 'three.js · WebGL · audio · AI-generated code', img: 'assets/resonant-dust.jpg',
    demo: 'https://morganespb.github.io/resonant-dust/', code: 'https://github.com/morganespb/resonant-dust',
    desc: 'A million particles simulated on the GPU gather into hidden figures, then breathe, roll and flare with the music. The smoke is ray-marched through a 3D density grid, and the piece can export a 4K film of any track. Concept and art direction by me, code generated with AI.',
    stats: [['1M', 'particles on the GPU'], ['4K', 'film export'], ['3D', 'ray-marched smoke']],
    how: [
      'Particles are simulated on the GPU and gather into hidden figures.',
      'They breathe, roll and flare in time with the track.',
      'Smoke is ray-marched through a 3D density grid.',
      'Any track can be rendered out as a 4K film.',
    ],
  },
  {
    id: 'nodal', name: 'Nodal', group: 'personal', origin: 'personal', ai: true, private: true,
    short: 'String theory and quantum physics you can play with',
    tags: 'TypeScript · three.js · Supabase · Vercel', img: 'assets/nodal.jpg',
    desc: 'Interactive labs for string theory, quantum physics, extra dimensions and neural networks, made for people without a physics degree. Free labs run in the browser; Pro labs and lessons are unlocked on the server, with magic-link sign-in and payments through a merchant of record.',
    stats: [['4', 'interactive labs'], ['Server-side', 'paywall'], ['0', 'passwords (magic link)']],
    how: [
      'Each lab is a three.js scene you can drag, tune and break.',
      'Lesson text lives in Postgres; row-level security only returns paid lessons to Pro users.',
      'Paid lab code is not in the public bundle: an Edge Function serves it from a private bucket.',
      'A user’s plan can only change through the payment webhook, never from the browser.',
    ],
  },
  {
    id: 'orbite', name: 'Orbite', group: 'personal', origin: 'personal', ai: true, private: true,
    short: 'A wealth tracker for French investors',
    tags: 'Next.js · TypeScript · Drizzle · PostgreSQL', img: 'assets/covers/orbite.svg',
    desc: 'Tracks a family’s investments across French tax wrappers (PEA, assurance-vie, CTO, PER, crypto). Holdings are built from transactions, priced every day, and shown as an orbit: total value at the centre, accounts on the inner ring, the largest holdings on the outer one.',
    stats: [['7', 'account types'], ['Daily', 'prices + exchange rates'], ['Passkeys', 'Face ID sign-in']],
    how: [
      'Transactions typed in or imported from CSV become positions with average cost, gains, dividends and fees.',
      'End-of-day prices from Yahoo Finance or EODHD, exchange rates from the ECB.',
      'A screener finds stocks that stayed flat for months, then broke out on heavy volume.',
      'Email and password sign-in, then passkeys; sign-up is limited to an allow-list.',
    ],
  },
  {
    id: 'callme', name: 'Call Me Maybe', group: 'ai', origin: 'school', ai: false,
    short: 'Plain language in, a valid function call out',
    tags: 'Python · LLM', img: 'assets/covers/callme.svg', code: 'https://github.com/morganespb/call_me_maybe',
    desc: 'Turns a request in plain language into a valid function call. A custom decoder masks invalid tokens at every step, so the model can only produce JSON that matches the schema.',
    stats: [['Every', 'token step constrained'], ['100%', 'schema-valid output']],
    how: [
      'Reads a request in plain language and picks the function to call.',
      'A custom decoder masks every token that would break the schema.',
      'The model therefore can only emit valid JSON for the call.',
    ],
  },
  {
    id: 'rag', name: 'RAG Against the Machine', group: 'ai', origin: 'school', ai: false,
    short: 'Answers grounded in the vLLM codebase',
    tags: 'Python · AI', img: 'assets/covers/rag.svg', code: 'https://github.com/morganespb/rag42',
    desc: 'Indexes the vLLM source code and documentation, retrieves the most relevant pieces for each question, and grounds the model’s answer in them.',
    stats: [['vLLM', 'code + docs indexed'], ['Top-k', 'retrieval per question']],
    how: [
      'Splits and indexes the vLLM source code and documentation.',
      'For each question, retrieves the most relevant pieces.',
      'The model answers from those pieces, not from memory.',
    ],
  },
  {
    id: 'agent', name: 'Agent Smith', group: 'ai', origin: 'school', ai: false,
    short: 'An autonomous agent that orchestrates several AI models',
    tags: 'Python · Gemini · OpenAI · Qwen', img: 'assets/covers/agent.svg',
    desc: 'An autonomous agent that plans a task, splits it into steps and hands each step to the model best suited for it (Gemini, OpenAI or Qwen), and carries on until the task is complete.',
    stats: [['3', 'model families'], ['Plan', '→ act'], ['Python', 'orchestrator']],
    how: [
      'The agent first writes a plan, then works through it step by step.',
      'Each step is routed to Gemini, OpenAI or Qwen depending on what it needs.',
    ],
  },
  {
    id: 'rewind', name: 'Rewind', group: 'systems', origin: 'personal', ai: true,
    short: 'A readable reverse-engineering toolkit for native binaries',
    tags: 'Python · LIEF · Capstone · Rich', img: 'assets/covers/rewind.svg', code: 'https://github.com/morganespb/rewind',
    desc: 'Inspects ELF, PE and Mach-O binaries (including universal “fat” files) on x86, x86-64, ARM/Thumb and ARM64: headers, sections, imports and exports, strings, disassembly and hex dumps. Built to be read as well as used: every command can explain its own output, and the code is split into small documented modules that show how each part of a binary works.',
    stats: [['3', 'binary formats'], ['4', 'CPU families'], ['135', 'tests']],
    how: [
      'LIEF parses the file; Capstone disassembles it; Rich draws the tables in the terminal.',
      'Disassembly is annotated with symbols, PLT and import stubs, strings and loop jumps.',
      'Sections that are writable and executable, or suspiciously high-entropy, are flagged.',
      'The test suite builds its own tiny programs for every format and CPU with clang and lld.',
    ],
  },
  {
    id: 'abysses', name: 'Abysses', group: 'systems', origin: 'personal', ai: true,
    short: 'Learn x86-64 assembly with a CPU you can watch',
    tags: 'Python · tkinter · x86-64', img: 'assets/covers/abysses.svg', code: 'https://github.com/morganespb/abysses',
    desc: 'An interactive course companion for x86-64 assembly, built from the first 42Assembly lesson. At its core is a small teaching emulator that reads the course’s syntax and unfolds each instruction into what it really does, with a lab to step through programs forwards and backwards while watching the stack and registers.',
    stats: [['8', 'levels'], ['11', 'visualisations'], ['38', 'exercises']],
    how: [
      'A mini x86-64 emulator explains each instruction unfolded: push RBP ≡ sub RSP, 8 + mov [RSP], RBP.',
      'It enforces the real rules: 32-bit writes clear the high bits, calls need a 16-byte-aligned stack.',
      'The lab steps through 10 ready-made programs forwards and backwards, with stack and registers.',
      'Pure standard-library Python (tkinter): nothing to install.',
    ],
  },
  {
    id: 'clouds', name: 'Clouds', group: 'graphics', origin: 'personal', ai: true,
    short: '260,000 particles in a curl-noise cloud',
    tags: 'three.js · WebGL · shaders', img: 'assets/clouds.jpg',
    demo: 'https://morganespb.github.io/clouds_gpu/', code: 'https://github.com/morganespb/clouds_gpu',
    desc: '260,000 particles follow a curl-noise flow field inside a billowing cloud shape, simulated entirely on the GPU with shaders. Six colour modes, live sliders, and PNG or video export.',
    stats: [['260k', 'particles'], ['6', 'colour modes'], ['PNG + video', 'export']],
    how: [
      'Each particle follows a curl-noise flow field inside a cloud-shaped volume.',
      'The whole simulation runs on the GPU in shaders.',
      'Live sliders tune the motion; frames export as PNG or video.',
    ],
  },
  {
    id: 'portal', name: 'Filter Portal', group: 'graphics', origin: 'personal', ai: true,
    short: 'Frame the world with your hands, filter what is inside',
    tags: 'Python · MediaPipe · OpenCV', img: 'assets/covers/portal.svg', code: 'https://github.com/morganespb/filter_portal',
    desc: 'Hold both hands up to the webcam and make a frame with your thumbs and index fingers: everything inside the frame gets a live filter (pencil sketch, thermal, neon edges, cartoon, pixelate, X-ray…) while the rest of the video stays normal.',
    stats: [['8', 'live filters'], ['2', 'hands tracked'], ['Gesture', 'to switch filter']],
    how: [
      'MediaPipe tracks both hands; thumbs and index fingers define the portal.',
      'The filter is applied only inside that shape, every frame.',
      'Bunch five fingertips together to switch filter; split mode shows two at once.',
      'Adding a filter is one Python function that takes an image and returns one.',
    ],
  },
  {
    id: 'transcendence', name: 'Transcendance', group: 'school', origin: 'school', ai: false, team: true, status: 'In progress', featured: true,
    role: 'AI & Front-end Lead', // my part in the team, shown in the featured panel and the details
    short: 'Find, track and erase your digital footprint',
    tags: 'React · TypeScript · FastAPI · PostgreSQL · Docker', img: 'assets/covers/transcendence.svg',
    wide: 'assets/covers/transcendence-wide.svg', // the large picture for the featured panel
    desc: 'Our final 42 group project: a web app that helps people find, monitor and erase their digital footprint (websites, data leaks, data brokers), with a European angle built around GDPR erasure requests and their 30-day legal deadline.',
    stats: [['5', 'people on the team'], ['4', 'containers'], ['GDPR', 'erasure requests']],
    how: [
      'React + TypeScript front end, FastAPI back end, PostgreSQL through SQLAlchemy.',
      'Everything runs in Docker: front end, back end, database and nginx over HTTPS.',
      'Each team member owns a slice end to end: screen → API → database.',
      'I lead the AI features and the front end.',
    ],
  },
  {
    id: 'flyin', name: 'Fly-in', group: 'algo', origin: 'school', ai: false,
    short: 'Routing a drone fleet through a crowded network',
    tags: 'Python · algorithms · pygame', img: 'assets/covers/flyin.svg', code: 'https://github.com/morganespb/fly_in',
    desc: 'Routes a fleet of drones through a network of zones with limited capacity, in as few turns as possible. Each drone is planned with a space-time A* search over a shared reservation table, guided by a reverse Dijkstra heuristic, so no zone or link is ever overbooked.',
    stats: [['A*', 'in space and time'], ['Dijkstra', 'reverse heuristic'], ['0', 'overbooked zones']],
    how: [
      'Each drone is planned with a space-time A* search.',
      'A shared reservation table stops two drones taking the same slot.',
      'A reverse Dijkstra pass gives A* an exact distance-to-goal heuristic.',
      'Goal: the whole fleet through in as few turns as possible.',
    ],
  },
  {
    id: 'tap', name: 'TAP', group: 'systems', origin: 'school', ai: false, team: true, status: 'In progress',
    short: 'A shared text world over raw TCP',
    tags: 'Go · TCP · team', img: 'assets/covers/tap.svg',
    desc: 'A Go server that lets many players explore a shared text world over raw TCP, using a protocol our team specified, with terminal and graphical clients.',
    stats: [['Go', 'server'], ['Raw TCP', 'own protocol'], ['2', 'kinds of client']],
    how: [
      'A Go server holds the shared world and every connected player.',
      'Clients talk to it over raw TCP with a protocol the team specified.',
      'Players can join from a terminal or a graphical client.',
    ],
  },
  {
    id: 'codexion', name: 'Codexion', group: 'systems', origin: 'school', ai: false,
    short: 'Threads fighting over shared resources, safely',
    tags: 'C · POSIX threads', img: 'assets/covers/codexion.svg', code: 'https://github.com/morganespb/codexion',
    desc: 'A multithreaded simulation in C: threads compete for shared resources under mutex locks and are scheduled by a heap, while a watchdog thread catches timeouts and shuts everything down cleanly.',
    stats: [['POSIX', 'threads + mutexes'], ['Heap', 'scheduler'], ['1', 'watchdog thread']],
    how: [
      'Worker threads compete for shared resources under mutex locks.',
      'A heap decides who runs next.',
      'A watchdog thread catches timeouts and shuts everything down cleanly.',
    ],
  },
  {
    id: 'idea', name: 'Idea Bench', group: 'graphics', origin: 'personal', ai: true,
    short: 'Seventeen interactive sketches, some driven by your hands',
    tags: 'Python · pygame · MediaPipe · OpenCV', img: 'assets/idea-bench.jpg',
    code: 'https://github.com/morganespb/python_fun',
    desc: 'Seventeen interactive design sketches in one window, switched with the arrow keys: smoke and sand you move with your hand through the webcam, kinetic and variable type, a music visualiser, a smoke mirror that follows you, a weather glass and a particle pet.',
    stats: [['17', 'sketches'], ['Webcam', 'hand tracking'], ['1', 'window']],
    how: [
      'All sketches live in one pygame window, switched with the arrow keys.',
      'Hand tracking (MediaPipe + OpenCV) lets you push smoke and sand around.',
      'Includes kinetic type, a music visualiser, a smoke mirror and a particle pet.',
    ],
  },
  {
    id: 'pacman', name: 'Pac-Man 42', group: 'algo', origin: 'school', ai: false, team: true,
    short: 'Procedural mazes and ghosts that hunt with BFS',
    tags: 'Python · pygame · team', img: 'assets/covers/pacman.svg', code: 'https://github.com/morganespb/pacman42',
    desc: 'A neon Pac-Man with procedurally generated mazes from our A-Maze-ing library, four ghosts that hunt you with BFS pathfinding (and sometimes get it wrong on purpose), a difficulty curve, highscores and a cheat mode.',
    stats: [['4', 'ghosts with BFS'], ['∞', 'procedural mazes']],
    how: [
      'Mazes come from our own A-Maze-ing generator.',
      'Ghosts chase you with BFS, and sometimes miss on purpose.',
      'Difficulty ramps up; highscores and a cheat mode included.',
    ],
  },
  {
    id: 'amazeing', name: 'A-Maze-ing', group: 'algo', origin: 'school', ai: false, team: true,
    short: 'Generate, solve and draw mazes',
    tags: 'Python · MiniLibX', img: 'assets/covers/amazeing.svg', code: 'https://github.com/morganespb/a_maze_ing',
    desc: 'A maze generator, solver and viewer built as a reusable Python package, drawn in the terminal or in a MiniLibX window. Its generator later fed the procedural mazes of Pac-Man 42.',
    stats: [['2', 'renderers'], ['1', 'reusable package']],
    how: [
      'Generation and solving live in a package (mazegen) that other programs import.',
      'Settings come from a config file.',
      'The same maze can be shown as ASCII in the terminal or in a MiniLibX window.',
    ],
  },
  {
    id: 'pushswap', name: 'Push Swap', group: 'algo', origin: 'school', ai: false,
    short: 'Sorting with two stacks and the fewest moves',
    tags: 'C · algorithms', img: 'assets/covers/pushswap.svg', code: 'https://github.com/morganespb/Push_swap',
    desc: 'Sorts a list of integers using two stacks and a tiny instruction set (swap, push, rotate), counting every operation. An adaptive selector measures how disordered the input is and picks the strategy that needs the fewest moves.',
    stats: [['11', 'stack operations'], ['3', 'strategies'], ['Adaptive', 'picked by disorder']],
    how: [
      'Validates input first: non-numbers, duplicates and overflows are rejected.',
      'Strategies range from simple min/max extraction to a cost-based insertion and a binary radix sort.',
      'A disorder score of the input decides which strategy runs.',
    ],
  },
  {
    id: 'inception', name: 'Inception', group: 'systems', origin: 'school', ai: false,
    short: 'A multi-container web infrastructure with Docker Compose',
    tags: 'Docker · Docker Compose · nginx', img: 'assets/covers/inception.svg',
    desc: 'A small web infrastructure where every service runs in its own container, built from scratch: nginx as the only entry point over TLS, the application and its database behind it, wired together with Docker Compose, persistent volumes and a private network.',
    stats: [['3+', 'containers'], ['TLS', 'nginx entry point'], ['Volumes', 'persistent data']],
    how: [
      'Each service has its own Dockerfile, built from a minimal base image.',
      'nginx is the only door in, over TLS; everything else sits on a private network.',
      'Data survives restarts in named volumes; one command brings the whole stack up.',
    ],
  },
  {
    id: 'printf', name: 'Printf & Get Next Line', group: 'school', origin: 'school', ai: false,
    short: 'Core C library functions, rebuilt by hand',
    tags: 'C · memory management', img: 'assets/covers/printf.svg',
    desc: 'Reimplementations of printf and of a line-by-line file reader in C, with careful memory management: variadic arguments and format conversions on one side, buffered reads with a static stash on the other, without leaks.',
    stats: [['2', 'functions rebuilt'], ['0', 'memory leaks'], ['C', 'no standard helpers']],
    how: [
      'printf parses the format string and converts each argument (%d, %s, %x, %p…) itself.',
      'Get Next Line reads with a fixed buffer and keeps the leftover between calls.',
      'Every allocation is freed: no leaks.',
    ],
  },
  {
    id: 'rush', name: 'Rush Tutor Tool', group: 'school', origin: 'school', ai: false,
    short: 'A live teaching tool for 42 tutors',
    tags: 'Python · teaching', img: 'assets/covers/rush.svg', code: 'https://github.com/morganespb/rush_tutor_tool',
    desc: 'A terminal app 42 tutors use live with candidates: an argc/argv simulator, a step-by-step pointer playground, file descriptors, shell redirections and “break this code” exercises.',
    stats: [['5', 'teaching modules'], ['1000+', 'students reached']],
    how: [
      'argc / argv simulator: type a command, see the array.',
      'Pointer playground that steps through memory.',
      'File descriptors and shell redirections, visualised.',
      '“Break this code” exercises for discussion.',
    ],
  },
];

/**
 * Professional experience, newest first (from the CV). Shown: period, role, name, place, points.
 */
export const EXPERIENCE = [
  {
    id: 'neo', name: 'Neo Collective', role: 'Executive Assistant to the Owner, Operations', period: '2024 – 2025', place: 'Costa Rica',
    points: [
      'The owner’s right hand across construction, property and retail operations.',
      'Managed a $500K construction project end to end, leading a team of 5+ and delivering it on schedule.',
      'Single point of contact for owners and authorities, securing permits 2 months ahead of plan.',
      'Ran the owner’s house and store, cutting operating costs by 10% through vendor renegotiation.',
    ],
  },
  {
    id: 'teamout', name: 'TeamOut (Y Combinator)', role: 'Head of Event Planning', period: '2021 – 2024', place: 'United States, remote',
    points: [
      'Built the event planning function from scratch as the sole planner, scaling it to 60+ retreats a year.',
      'Planned company retreats for groups of 10 to 400 people across the United States, Europe and South America.',
      'Owned every part of each retreat except flights, with budgets up to $300K and 95% delivered on budget.',
      'Reached a 4.8/5 average client satisfaction score, using post-event feedback to improve the next retreats.',
      'Negotiated with an international network of 150+ vendors, cutting average event costs by 15%, and built the first vendor database in Airtable.',
      'Ran the customer journey with daily online support; managed social media and the newsletter.',
    ],
  },
  {
    id: 'property', name: 'Independent', role: 'Property Manager', period: '2020 – 2024', place: 'Costa Rica',
    points: [
      'Managed 20+ luxury villas for groups of 1 to 10+ guests, with a full luxury concierge service.',
      'Maintained 85% average occupancy and a 4.9/5 guest rating across rental platforms.',
      'Grew the portfolio from 3 to 20+ villas through networking and rental platforms.',
      'Supervised household staff and maintenance, and handled guest communication from booking to check-out.',
    ],
  },
  {
    id: 'finder', name: 'The Finder Global', role: 'Freelance Recruiter', period: '2019 – 2022', place: 'United States, remote',
    points: [
      'Recruited 40+ sales agents through online networking; organised interviews and selection tests.',
    ],
  },
  {
    id: 'believe', name: 'Believe Surf & Yoga', role: 'Hospitality Manager', period: '2018 – 2020', place: 'Costa Rica',
    points: [
      'Co-managed the retreat with the owner: 12 rooms plus dorms, hosting around 50 guests at a time.',
      'Led an international team of 20 with 90% staff retention; tracked finances and wrote management reports.',
      'Raised the average guest review score to 4.8/5.',
    ],
  },
  {
    id: 'opam', name: 'OPAM', role: 'Shop Manager', period: '2015 – 2018', place: 'Costa Rica',
    points: ['Ran the store single-handedly for the owner in three languages, growing sales by 20%.'],
  },
  {
    id: 'decathlon', name: 'Decathlon', role: 'Sales Associate', period: '2013 – 2015', place: 'France',
    points: ['Advised customers on equipment, handled sales and checkout, and kept the department stocked.'],
  },
];

/** One line under the jobs. */
export const EARLIER = 'Earlier: VIP Event Hostess, Charleston Agency (2014) · Sailing Instructor (2013 – 2014).';

/** Education, newest first. */
export const EDUCATION = [
  {
    id: 'school42', name: '42 Paris', role: 'Software Engineering', period: 'Apr 2026 – Jan 2027', place: 'In progress',
    points: [
      'Project-based, peer-reviewed curriculum in C, Python, Go and TypeScript: 15+ projects, most of those on this site.',
      'Selected as a student tutor to supervise and evaluate candidates during the 42 selection pool; built the Rush Tutor Tool for it, used live with 1000+ students.',
      '40+ peer code reviews and evaluations, and technical documentation for every project.',
      'Team projects of up to 5 (Transcendance, TAP, Pac-Man 42), working agile with weekly team calls and Git; led front-end design and AI features on Transcendance.',
    ],
  },
  { id: 'houdini', name: 'Houdini', role: 'Procedural 3D and VFX training', period: '', place: '' },
  { id: 'bubble', name: 'Udemy', role: 'No-code development with Bubble', period: '2024', place: 'Online' },
  { id: 'law', name: 'La Sorbonne / CNED', role: 'Law studies', period: '2016 – 2017', place: 'France' },
  { id: 'english', name: 'CNED', role: 'English diploma', period: '2015 – 2017', place: 'France' },
];

/* ---------------------------------------------------------------------------
 * Text in the page language. French comes from projects.fr.js, Spanish from projects.es.js;
 * anything not translated there falls back to the English above.
 * ------------------------------------------------------------------------- */

const TRANSLATIONS = {
  fr: { project: PROJECTS_FR, group: GROUPS_FR, job: { ...EXPERIENCE_FR, ...EDUCATION_FR }, earlier: EARLIER_FR },
  es: { project: PROJECTS_ES, group: GROUPS_ES, job: { ...EXPERIENCE_ES, ...EDUCATION_ES }, earlier: EARLIER_ES },
};
const localized = kind => (item, field) => TRANSLATIONS[lang]?.[kind][item.id]?.[field] || item[field];

/** projectText(project, 'desc') → the description in the page language. */
export const projectText = localized('project');
/** groupText(group, 'label') */
export const groupText = localized('group');
/** jobText(job, 'role'): works for EXPERIENCE and EDUCATION entries */
export const jobText = localized('job');

/** The "Earlier:" line in the page language. */
export const earlierText = () => TRANSLATIONS[lang]?.earlier || EARLIER;

/** The group's name, from its id. */
export const groupLabel = id => {
  const group = GROUPS.find(g => g.id === id);
  return group ? groupText(group, 'label') : id;
};

/** Where a project comes from: "42 Paris" or "Personal". */
export const originLabel = origin => t(`origin.${origin}`);

/**
 * How AI was used, shown on every card and in the detail view.
 *   ai: true   → "AI-assisted"
 *   ai: false  → "Written by hand"
 *   ai: null   → not stated: nothing is shown
 */
export const aiLabel = ai => (ai === true ? t('ai.yes') : ai === false ? t('ai.no') : null);
