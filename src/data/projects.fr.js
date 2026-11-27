/**
 * French texts for src/data/projects.js, matched by `id`.
 * Only the words are here; everything else (images, links, tags, AI…) comes from the English file.
 * A missing field falls back to English, so you can translate gradually.
 */

export const GROUPS_FR = {
  algo:     { label: 'Algorithmes',            intro: 'Recherche, routage, tri et labyrinthes.' },
  systems:  { label: 'Systèmes',               intro: 'Threads, sockets, binaires et le CPU en dessous.' },
  ai:       { label: 'IA',                     intro: 'Rendre les modèles de langage fiables : sorties contraintes et réponses sourcées.' },
  graphics: { label: 'Graphisme',              intro: 'Particules, shaders, caméras et mains.' },
  school:   { label: 'Autres projets d’école', intro: 'D’autres projets du cursus de 42 Paris.' },
  personal: { label: 'Projets personnels',     intro: 'Des produits que je construis pour moi et mon entourage.' },
};

export const PROJECTS_FR = {
  resonant: {
    short: 'Un million de particules GPU qui bougent avec la musique',
    desc: 'Un million de particules simulées sur le GPU se rassemblent en silhouettes cachées, puis respirent, roulent et s’embrasent au rythme de la musique. La fumée est calculée par ray marching dans une grille de densité 3D, et l’œuvre peut exporter un film 4K de n’importe quel morceau. Concept et direction artistique de ma part, code généré avec l’IA.',
    stats: [['1M', 'particules sur le GPU'], ['4K', 'export en film'], ['3D', 'fumée en ray marching']],
    how: [
      'Les particules sont simulées sur le GPU et se rassemblent en silhouettes cachées.',
      'Elles respirent, roulent et s’embrasent au rythme du morceau.',
      'La fumée est calculée par ray marching dans une grille de densité 3D.',
      'N’importe quel morceau peut être exporté en film 4K.',
    ],
  },
  nodal: {
    short: 'Théorie des cordes et physique quantique, à manipuler',
    desc: 'Des laboratoires interactifs sur la théorie des cordes, la physique quantique, les dimensions supplémentaires et les réseaux de neurones, pensés pour qui n’a pas de diplôme de physique. Les labs gratuits tournent dans le navigateur ; les labs Pro et les leçons sont débloqués côté serveur, avec connexion par lien magique et paiements via un merchant of record.',
    stats: [['4', 'labs interactifs'], ['Côté serveur', 'paywall'], ['0', 'mot de passe (lien magique)']],
    how: [
      'Chaque lab est une scène three.js qu’on peut tirer, régler et casser.',
      'Le texte des leçons est dans Postgres ; la sécurité au niveau des lignes ne renvoie les leçons payantes qu’aux comptes Pro.',
      'Le code des labs payants n’est pas dans le bundle public : une Edge Function le sert depuis un bucket privé.',
      'Le forfait d’un compte ne change que via le webhook de paiement, jamais depuis le navigateur.',
    ],
  },
  orbite: {
    short: 'Un suivi de patrimoine pour investisseurs français',
    desc: 'Suit les placements d’une famille à travers les enveloppes fiscales françaises (PEA, assurance-vie, CTO, PER, crypto). Les positions sont reconstruites à partir des transactions, valorisées chaque jour et affichées comme une orbite : la valeur totale au centre, les comptes sur l’anneau intérieur, les plus grosses lignes sur l’anneau extérieur.',
    stats: [['7', 'types de comptes'], ['Quotidien', 'cours + taux de change'], ['Passkeys', 'connexion Face ID']],
    how: [
      'Les transactions saisies ou importées en CSV deviennent des positions avec prix de revient, plus-values, dividendes et frais.',
      'Cours de clôture depuis Yahoo Finance ou EODHD, taux de change de la BCE.',
      'Un screener repère les actions restées stables pendant des mois, puis sorties par le haut sur gros volume.',
      'Connexion par e-mail et mot de passe, puis passkeys ; l’inscription est limitée à une liste blanche.',
    ],
  },
  callme: {
    short: 'Des demandes en langage naturel transformées en données structurées exploitables',
    desc: 'Transforme une demande en langage courant en appel de fonction valide. Un décodeur sur mesure masque les tokens invalides à chaque étape, si bien que le modèle ne peut produire que du JSON conforme au schéma.',
    stats: [['Chaque', 'étape de token contrainte'], ['100 %', 'de sorties conformes']],
    how: [
      'Lit une demande en langage courant et choisit la fonction à appeler.',
      'Un décodeur sur mesure masque chaque token qui casserait le schéma.',
      'Le modèle ne peut donc émettre qu’un JSON valide pour l’appel.',
    ],
  },
  rag: {
    short: 'Un assistant qui cherche dans une large base documentaire avant de répondre',
    desc: 'Indexe le code source et la documentation de vLLM, retrouve les passages les plus pertinents pour chaque question, et appuie la réponse du modèle sur ces passages.',
    stats: [['vLLM', 'code + docs indexés'], ['Top-k', 'passages par question']],
    how: [
      'Découpe et indexe le code source et la documentation de vLLM.',
      'Pour chaque question, retrouve les passages les plus pertinents.',
      'Le modèle répond à partir de ces passages, pas de sa mémoire.',
    ],
  },
  agent: {
    short: 'Un agent autonome qui orchestre plusieurs modèles d’IA',
    desc: 'Un agent autonome qui planifie une tâche, la découpe en étapes et confie chaque étape au modèle le plus adapté (Gemini, OpenAI ou Qwen), et continue jusqu’à ce que la tâche soit terminée.',
    stats: [['3', 'familles de modèles'], ['Planifier', '→ agir'], ['Python', 'orchestrateur']],
    how: [
      'L’agent écrit d’abord un plan, puis l’exécute étape par étape.',
      'Chaque étape est confiée à Gemini, OpenAI ou Qwen selon ce qu’elle demande.',
    ],
  },
  rewind: {
    short: 'Une boîte à outils de rétro-ingénierie lisible pour binaires natifs',
    desc: 'Inspecte les binaires ELF, PE et Mach-O (y compris les fichiers universels « fat ») sur x86, x86-64, ARM/Thumb et ARM64 : en-têtes, sections, imports et exports, chaînes, désassemblage et dumps hexadécimaux. Pensé pour être lu autant qu’utilisé : chaque commande peut expliquer sa propre sortie, et le code est découpé en petits modules documentés qui montrent comment fonctionne chaque partie d’un binaire.',
    stats: [['3', 'formats de binaires'], ['4', 'familles de CPU'], ['135', 'tests']],
    how: [
      'LIEF analyse le fichier ; Capstone le désassemble ; Rich dessine les tableaux dans le terminal.',
      'Le désassemblage est annoté avec les symboles, les stubs PLT et d’import, les chaînes et les sauts de boucle.',
      'Les sections à la fois inscriptibles et exécutables, ou d’entropie suspecte, sont signalées.',
      'La suite de tests compile ses propres petits programmes pour chaque format et chaque CPU avec clang et lld.',
    ],
  },
  abysses: {
    short: 'Apprendre l’assembleur x86-64 avec un CPU qu’on voit tourner',
    desc: 'Un compagnon de cours interactif pour l’assembleur x86-64, construit à partir de la première leçon de 42Assembly. Au cœur : un petit émulateur pédagogique qui lit la syntaxe du cours et déplie chaque instruction en ce qu’elle fait vraiment, avec un lab pour avancer et reculer pas à pas dans les programmes en observant la pile et les registres.',
    stats: [['8', 'niveaux'], ['11', 'visualisations'], ['38', 'exercices']],
    how: [
      'Un mini-émulateur x86-64 déplie chaque instruction : push RBP ≡ sub RSP, 8 + mov [RSP], RBP.',
      'Il applique les vraies règles : une écriture 32 bits efface les bits de poids fort, un call exige une pile alignée sur 16 octets.',
      'Le lab parcourt 10 programmes prêts à l’emploi en avant et en arrière, avec la pile et les registres.',
      'Python standard uniquement (tkinter) : rien à installer.',
    ],
  },
  clouds: {
    short: '260 000 particules dans un nuage en curl noise',
    desc: '260 000 particules suivent un champ de flux en curl noise à l’intérieur d’une forme de nuage, simulées entièrement sur le GPU avec des shaders. Six modes de couleur, des curseurs en direct et un export PNG ou vidéo.',
    stats: [['260k', 'particules'], ['6', 'modes de couleur'], ['PNG + vidéo', 'export']],
    how: [
      'Chaque particule suit un champ de flux en curl noise dans un volume en forme de nuage.',
      'Toute la simulation tourne sur le GPU, dans les shaders.',
      'Des curseurs règlent le mouvement en direct ; les images s’exportent en PNG ou en vidéo.',
    ],
  },
  portal: {
    short: 'Cadrez le monde avec vos mains, filtrez ce qu’il y a dedans',
    desc: 'Levez les deux mains devant la webcam et formez un cadre avec vos pouces et vos index : tout ce qui est dans le cadre reçoit un filtre en direct (croquis au crayon, thermique, contours néon, cartoon, pixelisé, rayons X…) tandis que le reste de la vidéo reste normal.',
    stats: [['8', 'filtres en direct'], ['2', 'mains suivies'], ['Geste', 'pour changer de filtre']],
    how: [
      'MediaPipe suit les deux mains ; pouces et index définissent le portail.',
      'Le filtre n’est appliqué qu’à l’intérieur de cette forme, à chaque image.',
      'Rassemblez les cinq bouts des doigts pour changer de filtre ; le mode partagé en montre deux à la fois.',
      'Ajouter un filtre, c’est écrire une fonction Python qui prend une image et en renvoie une.',
    ],
  },
  transcendence: {
    short: 'Trouver, suivre et effacer son empreinte numérique',
    status: 'En cours',
    role: 'Lead IA & front-end',
    desc: 'Notre projet de groupe final à 42 : une application web qui aide chacun à trouver, surveiller et effacer son empreinte numérique (sites web, fuites de données, courtiers en données), avec un angle européen construit autour des demandes d’effacement RGPD et de leur délai légal de 30 jours.',
    stats: [['5', 'personnes dans l’équipe'], ['4', 'conteneurs'], ['RGPD', 'demandes d’effacement']],
    how: [
      'Front end React + TypeScript, back end FastAPI, PostgreSQL via SQLAlchemy.',
      'Tout tourne dans Docker : front end, back end, base de données et nginx en HTTPS.',
      'Chaque membre de l’équipe porte une tranche de bout en bout : écran → API → base de données.',
      'Je pilote les fonctionnalités d’IA et le front end.',
    ],
  },
  flyin: {
    short: 'Faire circuler une flotte de drones dans un réseau encombré',
    desc: 'Fait passer une flotte de drones à travers un réseau de zones à capacité limitée, en un minimum de tours. Chaque drone est planifié par une recherche A* spatio-temporelle sur une table de réservation partagée, guidée par une heuristique de Dijkstra inversé, si bien qu’aucune zone ni aucun lien n’est jamais surchargé.',
    stats: [['A*', 'dans l’espace et le temps'], ['Dijkstra', 'heuristique inversée'], ['0', 'zone surchargée']],
    how: [
      'Chaque drone est planifié par une recherche A* spatio-temporelle.',
      'Une table de réservation partagée empêche deux drones de prendre le même créneau.',
      'Une passe de Dijkstra inversé donne à A* une heuristique de distance exacte jusqu’au but.',
      'Objectif : faire passer toute la flotte en un minimum de tours.',
    ],
  },
  tap: {
    short: 'Un monde textuel partagé sur TCP brut',
    status: 'En cours',
    desc: 'Un serveur Go qui permet à de nombreux joueurs d’explorer un monde textuel partagé sur TCP brut, via un protocole spécifié par notre équipe, avec des clients en terminal et graphiques.',
    stats: [['Go', 'serveur'], ['TCP brut', 'protocole maison'], ['2', 'types de clients']],
    how: [
      'Un serveur Go garde le monde partagé et chaque joueur connecté.',
      'Les clients lui parlent en TCP brut, avec un protocole spécifié par l’équipe.',
      'On peut se connecter depuis un terminal ou depuis un client graphique.',
    ],
  },
  codexion: {
    short: 'Des threads qui se disputent des ressources partagées, en toute sécurité',
    desc: 'Une simulation multithread en C : des threads se disputent des ressources partagées sous verrous mutex et sont ordonnancés par un tas, tandis qu’un thread chien de garde détecte les dépassements de délai et arrête tout proprement.',
    stats: [['POSIX', 'threads + mutex'], ['Tas', 'ordonnanceur'], ['1', 'thread chien de garde']],
    how: [
      'Des threads de travail se disputent des ressources partagées sous verrous mutex.',
      'Un tas décide qui passe ensuite.',
      'Un thread chien de garde détecte les dépassements de délai et arrête tout proprement.',
    ],
  },
  idea: {
    short: 'Dix-sept esquisses interactives, certaines pilotées par vos mains',
    desc: 'Dix-sept esquisses de design interactives dans une seule fenêtre, qu’on parcourt avec les flèches : fumée et sable qu’on déplace de la main via la webcam, typographie cinétique et variable, visualiseur musical, miroir de fumée qui vous suit, baromètre et animal de compagnie en particules.',
    stats: [['17', 'esquisses'], ['Webcam', 'suivi des mains'], ['1', 'fenêtre']],
    how: [
      'Toutes les esquisses vivent dans une seule fenêtre pygame, qu’on change avec les flèches.',
      'Le suivi des mains (MediaPipe + OpenCV) permet de pousser la fumée et le sable.',
      'Avec de la typographie cinétique, un visualiseur musical, un miroir de fumée et un animal en particules.',
    ],
  },
  pacman: {
    short: 'Labyrinthes procéduraux et fantômes qui chassent en BFS',
    desc: 'Un Pac-Man néon aux labyrinthes générés procéduralement par notre bibliothèque A-Maze-ing, avec quatre fantômes qui vous traquent par recherche BFS (et se trompent parfois exprès), une difficulté progressive, des meilleurs scores et un mode triche.',
    stats: [['4', 'fantômes en BFS'], ['∞', 'labyrinthes procéduraux']],
    how: [
      'Les labyrinthes viennent de notre propre générateur A-Maze-ing.',
      'Les fantômes vous poursuivent en BFS, et ratent parfois exprès.',
      'La difficulté augmente ; meilleurs scores et mode triche inclus.',
    ],
  },
  amazeing: {
    short: 'Générer, résoudre et dessiner des labyrinthes',
    desc: 'Un générateur, solveur et visualiseur de labyrinthes conçu comme un package Python réutilisable, affiché dans le terminal ou dans une fenêtre MiniLibX. Son générateur a ensuite alimenté les labyrinthes procéduraux de Pac-Man 42.',
    stats: [['2', 'moteurs de rendu'], ['1', 'package réutilisable']],
    how: [
      'La génération et la résolution vivent dans un package (mazegen) que d’autres programmes importent.',
      'Les réglages viennent d’un fichier de configuration.',
      'Le même labyrinthe s’affiche en ASCII dans le terminal ou dans une fenêtre MiniLibX.',
    ],
  },
  pushswap: {
    short: 'Trier avec deux piles, en un minimum de coups',
    desc: 'Trie une liste d’entiers avec deux piles et un jeu d’instructions minuscule (swap, push, rotate), en comptant chaque opération. Un sélecteur adaptatif mesure le désordre de l’entrée et choisit la stratégie qui demande le moins de coups.',
    stats: [['11', 'opérations de pile'], ['3', 'stratégies'], ['Adaptatif', 'selon le désordre']],
    how: [
      'Valide d’abord l’entrée : non-nombres, doublons et dépassements sont rejetés.',
      'Les stratégies vont d’une simple extraction min/max à une insertion par coût et un tri radix binaire.',
      'Un score de désordre de l’entrée décide de la stratégie lancée.',
    ],
  },
  inception: {
    short: 'Une infrastructure web multi-conteneurs avec Docker Compose',
    desc: 'Une petite infrastructure web où chaque service tourne dans son propre conteneur, construite de zéro : nginx comme unique point d’entrée en TLS, l’application et sa base de données derrière, reliés par Docker Compose, des volumes persistants et un réseau privé.',
    stats: [['3+', 'conteneurs'], ['TLS', 'entrée nginx'], ['Volumes', 'données persistantes']],
    how: [
      'Chaque service a son propre Dockerfile, construit à partir d’une image minimale.',
      'nginx est la seule porte d’entrée, en TLS ; tout le reste est sur un réseau privé.',
      'Les données survivent aux redémarrages dans des volumes nommés ; une commande lance toute la stack.',
    ],
  },
  printf: {
    short: 'Des fonctions de base de la librairie C, réécrites à la main',
    desc: 'Réimplémentations de printf et d’un lecteur de fichier ligne par ligne en C, avec une gestion mémoire soignée : arguments variadiques et conversions de format d’un côté, lectures bufferisées avec une réserve statique de l’autre, sans fuite.',
    stats: [['2', 'fonctions réécrites'], ['0', 'fuite mémoire'], ['C', 'sans fonctions standard']],
    how: [
      'printf analyse la chaîne de format et convertit lui-même chaque argument (%d, %s, %x, %p…).',
      'Get Next Line lit avec un buffer fixe et garde le reste entre deux appels.',
      'Chaque allocation est libérée : aucune fuite.',
    ],
  },
  rush: {
    short: 'Un outil pédagogique en direct pour les tuteurs de 42',
    desc: 'Une application terminal que les tuteurs de 42 utilisent en direct avec les candidats : simulateur argc/argv, terrain de jeu pas à pas pour les pointeurs, descripteurs de fichiers, redirections shell et exercices « cassez ce code ».',
    stats: [['5', 'modules pédagogiques'], ['1\u00a0000+', 'étudiants accompagnés']],
    how: [
      'Simulateur argc / argv : tapez une commande, voyez le tableau.',
      'Un terrain de jeu pour les pointeurs, qui avance pas à pas dans la mémoire.',
      'Descripteurs de fichiers et redirections shell, visualisés.',
      'Des exercices « cassez ce code » pour en discuter.',
    ],
  },
};

export const EXPERIENCE_FR = {
  neo: {
    role: 'Executive Assistant du propriétaire, Opérations',
    points: [
      'Bras droit du propriétaire sur la construction, l’immobilier et le commerce.',
      'Gestion d’un projet de construction de 500\u00a0000\u00a0$ de bout en bout\u00a0: encadrement d’une équipe de 5+ personnes, livré dans les délais.',
      'Point de contact unique des propriétaires et des autorités, avec des permis obtenus 2\u00a0mois avant l’échéance prévue.',
      'Gestion de la maison et de la boutique du propriétaire, avec des coûts d’exploitation réduits de 10\u00a0% grâce à la renégociation des fournisseurs.',
    ],
  },
  teamout: {
    place: 'États-Unis, à distance',
    points: [
      'Création de la fonction Event Planning de zéro, seule planner, jusqu’à 60+ séminaires par an.',
      'Organisation de séminaires d’entreprise de 10 à 400 personnes aux États-Unis, en Europe et en Amérique du Sud.',
      'Responsable de chaque séminaire de A à Z (hors vols), avec des budgets jusqu’à 300\u00a0000\u00a0$ et 95\u00a0% des événements dans le budget.',
      'Satisfaction client moyenne de 4,8/5, avec les retours après chaque événement pour améliorer les suivants.',
      'Négociation avec un réseau international de 150+ prestataires (coûts moyens réduits de 15\u00a0%) et création de la première base de prestataires sur Airtable.',
      'Gestion du parcours client avec un support en ligne quotidien\u00a0; également en charge des réseaux sociaux et de la newsletter.',
    ],
  },
  property: {
    name: 'Indépendante',
    role: 'Property Manager',
    points: [
      'Gestion de plus de 20 villas de luxe pour des groupes de 1 à 10+ personnes, avec un service de conciergerie haut de gamme complet.',
      'Taux d’occupation moyen de 85\u00a0% et note clients de 4,9/5 sur les plateformes de location.',
      'Portefeuille passé de 3 à plus de 20 villas grâce au réseau et aux plateformes de location.',
      'Encadrement du personnel de maison et de la maintenance, et communication avec les clients de la réservation au départ.',
    ],
  },
  finder: {
    role: 'Recruteuse freelance',
    place: 'États-Unis, à distance',
    points: [
      'Recrutement de 40+ agents commerciaux via le réseautage en ligne\u00a0; organisation des entretiens et des tests de sélection.',
    ],
  },
  believe: {
    role: 'Hospitality Manager',
    points: [
      'Co-gestion de la retraite avec le propriétaire\u00a0: 12 chambres plus des dortoirs, environ 50 clients à la fois.',
      'Management d’une équipe internationale de 20 personnes avec 90\u00a0% de rétention\u00a0; suivi financier et rapports de gestion.',
      'Note moyenne des avis clients portée à 4,8/5.',
    ],
  },
  opam: {
    role: 'Shop Manager',
    points: ['Gestion de la boutique en autonomie pour le propriétaire, en trois langues, avec des ventes en hausse de 20\u00a0%.'],
  },
  decathlon: {
    role: 'Vendeuse',
    points: ['Conseil client sur l’équipement, vente et encaissement, mise en rayon du département.'],
  },
};

export const EARLIER_FR = 'Expériences antérieures : hôtesse événementielle VIP, Charleston Agency (2014) · monitrice de voile (2013 – 2014).';

export const EDUCATION_FR = {
  school42: {
    role: 'Software Engineering',
    period: 'avr. 2026 – janv. 2027',
    place: 'En cours',
    points: [
      'Cursus par projets en C, Python, Go et TypeScript, évalué par les pairs\u00a0: 15+ projets, dont la plupart de ceux de ce site.',
      'Sélectionnée comme tutrice étudiante pour encadrer et évaluer les candidats pendant la piscine de sélection de 42\u00a0; création du Rush Tutor Tool pour ce rôle, utilisé en direct avec 1\u00a0000+ étudiants.',
      '40+ revues de code et évaluations, et documentation technique pour chaque projet.',
      'Projets d’équipe jusqu’à 5 personnes (Transcendance, TAP, Pac-Man 42), en agile avec des points hebdomadaires et Git\u00a0; responsable du design front-end et des fonctions IA de Transcendance.',
    ],
  },
  houdini: { role: 'Formation 3D procédurale et VFX' },
  bubble: { role: 'Développement no-code avec Bubble', place: 'En ligne' },
  law: { role: 'Études de droit' },
  english: { role: 'Diplôme d’anglais' },
};
