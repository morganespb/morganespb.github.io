/**
 * Spanish texts for src/data/projects.js, matched by `id` (same shape as projects.fr.js).
 * Only the words are here; everything else (images, links, tags, AI…) comes from the English file.
 * A missing field falls back to English, so you can translate gradually.
 * Job titles the industry uses in English (Head of Event Planning, Property Manager…) stay in English.
 */

export const GROUPS_ES = {
  algo:     { label: 'Algoritmos',                   intro: 'Búsqueda, rutas, ordenación y laberintos.' },
  systems:  { label: 'Sistemas',                     intro: 'Hilos, sockets, binarios y la CPU por debajo.' },
  ai:       { label: 'IA',                           intro: 'Modelos de lenguaje fiables: salidas restringidas y respuestas con fuentes.' },
  graphics: { label: 'Gráficos',                     intro: 'Partículas, shaders, cámaras y manos.' },
  school:   { label: 'Otros proyectos de la escuela', intro: 'Más proyectos del programa de 42 Paris.' },
  personal: { label: 'Proyectos personales',         intro: 'Productos que construyo para mí y para la gente de mi entorno.' },
};

export const PROJECTS_ES = {
  resonant: {
    short: 'Un millón de partículas en la GPU que se mueven con la música',
    desc: 'Un millón de partículas simuladas en la GPU se reúnen en siluetas ocultas y luego respiran, ruedan y se encienden al ritmo de la música. El humo se calcula con ray marching en una cuadrícula de densidad 3D, y la obra puede exportar una película en 4K de cualquier canción. El concepto y la dirección artística son míos; el código se generó con IA.',
    stats: [['1M', 'partículas en la GPU'], ['4K', 'exportación en película'], ['3D', 'humo con ray marching']],
    how: [
      'Las partículas se simulan en la GPU y se reúnen en siluetas ocultas.',
      'Respiran, ruedan y se encienden al ritmo de la canción.',
      'El humo se calcula con ray marching en una cuadrícula de densidad 3D.',
      'Cualquier canción se puede exportar como película en 4K.',
    ],
  },
  nodal: {
    short: 'Teoría de cuerdas y física cuántica, para tocar con las manos',
    desc: 'Laboratorios interactivos sobre teoría de cuerdas, física cuántica, dimensiones extra y redes neuronales, pensados para quien no tiene un título en física. Los labs gratuitos funcionan en el navegador; los labs Pro y las lecciones se desbloquean en el servidor, con inicio de sesión por enlace mágico y pagos a través de un merchant of record.',
    stats: [['4', 'labs interactivos'], ['En el servidor', 'paywall'], ['0', 'contraseñas (enlace mágico)']],
    how: [
      'Cada lab es una escena de three.js que se puede arrastrar, ajustar y romper.',
      'El texto de las lecciones está en Postgres; la seguridad a nivel de fila solo devuelve las lecciones de pago a las cuentas Pro.',
      'El código de los labs de pago no está en el bundle público: una Edge Function lo sirve desde un bucket privado.',
      'El plan de una cuenta solo cambia a través del webhook de pago, nunca desde el navegador.',
    ],
  },
  orbite: {
    short: 'Un seguimiento de patrimonio para inversores franceses',
    desc: 'Sigue las inversiones de una familia a través de los productos fiscales franceses (PEA, assurance-vie, CTO, PER, cripto). Las posiciones se reconstruyen a partir de las transacciones, se valoran cada día y se muestran como una órbita: el valor total en el centro, las cuentas en el anillo interior y las mayores posiciones en el exterior.',
    stats: [['7', 'tipos de cuenta'], ['Diario', 'cotizaciones + tipos de cambio'], ['Passkeys', 'acceso con Face ID']],
    how: [
      'Las transacciones introducidas a mano o importadas en CSV se convierten en posiciones con coste medio, plusvalías, dividendos y comisiones.',
      'Precios de cierre de Yahoo Finance o EODHD, tipos de cambio del BCE.',
      'Un screener detecta acciones que se mantuvieron estables durante meses y luego rompieron al alza con mucho volumen.',
      'Acceso con correo y contraseña, luego passkeys; el registro está limitado a una lista de invitados.',
    ],
  },
  callme: {
    short: 'Peticiones en lenguaje natural convertidas en datos estructurados útiles',
    desc: 'Convierte una petición en lenguaje cotidiano en una llamada a función válida. Un decodificador a medida enmascara los tokens no válidos en cada paso, así que el modelo solo puede producir JSON que cumple el esquema.',
    stats: [['Cada', 'paso de token restringido'], ['100 %', 'salidas válidas']],
    how: [
      'Lee una petición en lenguaje cotidiano y elige la función a la que llamar.',
      'Un decodificador a medida enmascara cada token que rompería el esquema.',
      'Así el modelo solo puede emitir un JSON válido para la llamada.',
    ],
  },
  rag: {
    short: 'Un asistente que busca en una gran base de documentos antes de responder',
    desc: 'Indexa el código fuente y la documentación de vLLM, recupera los fragmentos más relevantes para cada pregunta y basa la respuesta del modelo en esos fragmentos.',
    stats: [['vLLM', 'código + docs indexados'], ['Top-k', 'fragmentos por pregunta']],
    how: [
      'Divide e indexa el código fuente y la documentación de vLLM.',
      'Para cada pregunta, recupera los fragmentos más relevantes.',
      'El modelo responde a partir de esos fragmentos, no de memoria.',
    ],
  },
  agent: {
    short: 'Un agente autónomo que coordina varios modelos de IA',
    desc: 'Un agente autónomo que planifica una tarea, la divide en pasos y confía cada paso al modelo más adecuado (Gemini, OpenAI o Qwen), y sigue hasta que la tarea está terminada.',
    stats: [['3', 'familias de modelos'], ['Planificar', '→ actuar'], ['Python', 'orquestador']],
    how: [
      'El agente primero escribe un plan y luego lo ejecuta paso a paso.',
      'Cada paso va a Gemini, OpenAI o Qwen según lo que requiera.',
    ],
  },
  rewind: {
    short: 'Una caja de herramientas de ingeniería inversa legible para binarios nativos',
    desc: 'Inspecciona binarios ELF, PE y Mach-O (incluidos los archivos universales «fat») en x86, x86-64, ARM/Thumb y ARM64: cabeceras, secciones, imports y exports, cadenas, desensamblado y volcados hexadecimales. Pensada para leerse tanto como para usarse: cada comando puede explicar su propia salida, y el código está dividido en módulos pequeños y documentados que muestran cómo funciona cada parte de un binario.',
    stats: [['3', 'formatos de binario'], ['4', 'familias de CPU'], ['135', 'tests']],
    how: [
      'LIEF analiza el archivo; Capstone lo desensambla; Rich dibuja las tablas en la terminal.',
      'El desensamblado se anota con símbolos, stubs de PLT e imports, cadenas y saltos de bucle.',
      'Se señalan las secciones a la vez escribibles y ejecutables, o con una entropía sospechosa.',
      'La batería de tests compila sus propios programas pequeños para cada formato y CPU con clang y lld.',
    ],
  },
  abysses: {
    short: 'Aprender ensamblador x86-64 con una CPU que se ve funcionar',
    desc: 'Un compañero de curso interactivo para ensamblador x86-64, construido a partir de la primera lección de 42Assembly. En su centro hay un pequeño emulador didáctico que lee la sintaxis del curso y despliega cada instrucción en lo que realmente hace, con un lab para avanzar y retroceder paso a paso en los programas mirando la pila y los registros.',
    stats: [['8', 'niveles'], ['11', 'visualizaciones'], ['38', 'ejercicios']],
    how: [
      'Un mini emulador x86-64 despliega cada instrucción: push RBP ≡ sub RSP, 8 + mov [RSP], RBP.',
      'Aplica las reglas reales: una escritura de 32 bits borra los bits altos, un call exige una pila alineada a 16 bytes.',
      'El lab recorre 10 programas listos para usar hacia delante y hacia atrás, con la pila y los registros.',
      'Solo Python estándar (tkinter): nada que instalar.',
    ],
  },
  clouds: {
    short: '260 000 partículas en una nube de curl noise',
    desc: '260 000 partículas siguen un campo de flujo de curl noise dentro de una forma de nube, simuladas por completo en la GPU con shaders. Seis modos de color, controles deslizantes en directo y exportación en PNG o vídeo.',
    stats: [['260k', 'partículas'], ['6', 'modos de color'], ['PNG + vídeo', 'exportación']],
    how: [
      'Cada partícula sigue un campo de flujo de curl noise dentro de un volumen con forma de nube.',
      'Toda la simulación corre en la GPU, en los shaders.',
      'Los controles ajustan el movimiento en directo; las imágenes se exportan en PNG o en vídeo.',
    ],
  },
  portal: {
    short: 'Enmarca el mundo con las manos y filtra lo que hay dentro',
    desc: 'Levanta las dos manos frente a la webcam y forma un marco con los pulgares y los índices: todo lo que queda dentro del marco recibe un filtro en directo (boceto a lápiz, térmico, bordes de neón, cómic, pixelado, rayos X…) mientras el resto del vídeo sigue normal.',
    stats: [['8', 'filtros en directo'], ['2', 'manos seguidas'], ['Gesto', 'para cambiar de filtro']],
    how: [
      'MediaPipe sigue las dos manos; los pulgares y los índices definen el portal.',
      'El filtro solo se aplica dentro de esa forma, en cada fotograma.',
      'Junta las cinco puntas de los dedos para cambiar de filtro; el modo dividido muestra dos a la vez.',
      'Añadir un filtro es escribir una función de Python que recibe una imagen y devuelve otra.',
    ],
  },
  transcendence: {
    short: 'Encontrar, vigilar y borrar tu huella digital',
    status: 'En curso',
    role: 'AI & Front-end Lead',
    desc: 'Nuestro proyecto final en grupo en 42: una aplicación web que ayuda a cualquiera a encontrar, vigilar y borrar su huella digital (sitios web, filtraciones de datos, data brokers), con un enfoque europeo construido en torno a las solicitudes de supresión del RGPD y su plazo legal de 30 días.',
    stats: [['5', 'personas en el equipo'], ['4', 'contenedores'], ['RGPD', 'solicitudes de supresión']],
    how: [
      'Front end en React + TypeScript, back end en FastAPI, PostgreSQL con SQLAlchemy.',
      'Todo corre en Docker: front end, back end, base de datos y nginx con HTTPS.',
      'Cada miembro del equipo se encarga de una parte de principio a fin: pantalla → API → base de datos.',
      'Dirijo las funciones de IA y el front end.',
    ],
  },
  flyin: {
    short: 'Guiar una flota de drones por una red congestionada',
    desc: 'Hace pasar una flota de drones por una red de zonas de capacidad limitada, en el menor número de turnos. Cada dron se planifica con una búsqueda A* en espacio y tiempo sobre una tabla de reservas compartida, guiada por una heurística de Dijkstra inverso, así que ninguna zona ni ningún enlace se sobrecarga nunca.',
    stats: [['A*', 'en espacio y tiempo'], ['Dijkstra', 'heurística inversa'], ['0', 'zonas sobrecargadas']],
    how: [
      'Cada dron se planifica con una búsqueda A* en espacio y tiempo.',
      'Una tabla de reservas compartida impide que dos drones ocupen el mismo hueco.',
      'Una pasada de Dijkstra inverso da a A* una heurística exacta de la distancia al objetivo.',
      'Objetivo: que toda la flota llegue en el menor número de turnos.',
    ],
  },
  tap: {
    short: 'Un mundo de texto compartido sobre TCP puro',
    status: 'En curso',
    desc: 'Un servidor en Go que permite a muchos jugadores explorar un mundo de texto compartido sobre TCP puro, con un protocolo especificado por nuestro equipo y clientes de terminal y gráficos.',
    stats: [['Go', 'servidor'], ['TCP puro', 'protocolo propio'], ['2', 'tipos de cliente']],
    how: [
      'Un servidor en Go guarda el mundo compartido y a cada jugador conectado.',
      'Los clientes le hablan en TCP puro, con un protocolo especificado por el equipo.',
      'Se puede entrar desde una terminal o desde un cliente gráfico.',
    ],
  },
  codexion: {
    short: 'Hilos que compiten por recursos compartidos, de forma segura',
    desc: 'Una simulación multihilo en C: los hilos compiten por recursos compartidos bajo bloqueos mutex y un montículo decide su orden, mientras un hilo vigilante detecta los plazos vencidos y lo detiene todo limpiamente.',
    stats: [['POSIX', 'hilos + mutex'], ['Montículo', 'planificador'], ['1', 'hilo vigilante']],
    how: [
      'Los hilos de trabajo compiten por recursos compartidos bajo bloqueos mutex.',
      'Un montículo decide quién va después.',
      'Un hilo vigilante detecta los plazos vencidos y lo detiene todo limpiamente.',
    ],
  },
  idea: {
    short: 'Diecisiete bocetos interactivos, algunos controlados con las manos',
    desc: 'Diecisiete bocetos de diseño interactivo en una sola ventana, que se recorren con las flechas: humo y arena que se mueven con la mano a través de la webcam, tipografía cinética y variable, un visualizador musical, un espejo de humo que te sigue, un barómetro y una mascota de partículas.',
    stats: [['17', 'bocetos'], ['Webcam', 'seguimiento de manos'], ['1', 'ventana']],
    how: [
      'Todos los bocetos viven en una sola ventana de pygame y se cambian con las flechas.',
      'El seguimiento de manos (MediaPipe + OpenCV) permite empujar el humo y la arena.',
      'Con tipografía cinética, un visualizador musical, un espejo de humo y una mascota de partículas.',
    ],
  },
  pacman: {
    short: 'Laberintos procedurales y fantasmas que cazan con BFS',
    desc: 'Un Pac-Man de neón con laberintos generados proceduralmente por nuestra librería A-Maze-ing, cuatro fantasmas que te persiguen con búsqueda BFS (y a veces fallan a propósito), una dificultad progresiva, récords y un modo trampa.',
    stats: [['4', 'fantasmas con BFS'], ['∞', 'laberintos procedurales']],
    how: [
      'Los laberintos salen de nuestro propio generador A-Maze-ing.',
      'Los fantasmas te persiguen con BFS, y a veces fallan a propósito.',
      'La dificultad aumenta; incluye récords y modo trampa.',
    ],
  },
  amazeing: {
    short: 'Generar, resolver y dibujar laberintos',
    desc: 'Un generador, solucionador y visualizador de laberintos diseñado como paquete de Python reutilizable, que se muestra en la terminal o en una ventana de MiniLibX. Su generador alimentó después los laberintos procedurales de Pac-Man 42.',
    stats: [['2', 'motores de render'], ['1', 'paquete reutilizable']],
    how: [
      'La generación y la resolución viven en un paquete (mazegen) que otros programas importan.',
      'Los ajustes vienen de un archivo de configuración.',
      'El mismo laberinto se muestra en ASCII en la terminal o en una ventana de MiniLibX.',
    ],
  },
  pushswap: {
    short: 'Ordenar con dos pilas, en el menor número de movimientos',
    desc: 'Ordena una lista de enteros con dos pilas y un juego de instrucciones minúsculo (swap, push, rotate), contando cada operación. Un selector adaptativo mide el desorden de la entrada y elige la estrategia que necesita menos movimientos.',
    stats: [['11', 'operaciones de pila'], ['3', 'estrategias'], ['Adaptativo', 'según el desorden']],
    how: [
      'Primero valida la entrada: se rechazan los no números, los duplicados y los desbordamientos.',
      'Las estrategias van de una simple extracción mín/máx a una inserción por coste y un radix sort binario.',
      'Una puntuación de desorden de la entrada decide qué estrategia se ejecuta.',
    ],
  },
  inception: {
    short: 'Una infraestructura web multicontenedor con Docker Compose',
    desc: 'Una pequeña infraestructura web en la que cada servicio corre en su propio contenedor, construida desde cero: nginx como único punto de entrada con TLS, la aplicación y su base de datos detrás, conectadas con Docker Compose, volúmenes persistentes y una red privada.',
    stats: [['3+', 'contenedores'], ['TLS', 'entrada por nginx'], ['Volúmenes', 'datos persistentes']],
    how: [
      'Cada servicio tiene su propio Dockerfile, construido a partir de una imagen mínima.',
      'nginx es la única puerta de entrada, con TLS; todo lo demás está en una red privada.',
      'Los datos sobreviven a los reinicios en volúmenes con nombre; un solo comando levanta toda la stack.',
    ],
  },
  printf: {
    short: 'Funciones básicas de la librería de C, reescritas a mano',
    desc: 'Reimplementaciones de printf y de un lector de archivos línea a línea en C, con una gestión de memoria cuidadosa: argumentos variádicos y conversiones de formato por un lado, lecturas con buffer y una reserva estática por el otro, sin fugas.',
    stats: [['2', 'funciones reescritas'], ['0', 'fugas de memoria'], ['C', 'sin funciones estándar']],
    how: [
      'printf analiza la cadena de formato y convierte cada argumento por sí mismo (%d, %s, %x, %p…).',
      'Get Next Line lee con un buffer fijo y guarda el resto entre dos llamadas.',
      'Cada reserva de memoria se libera: ninguna fuga.',
    ],
  },
  rush: {
    short: 'Una herramienta didáctica en directo para los tutores de 42',
    desc: 'Una aplicación de terminal que los tutores de 42 usan en directo con los candidatos: simulador de argc/argv, un espacio para recorrer punteros paso a paso, descriptores de archivo, redirecciones de shell y ejercicios de «rompe este código».',
    stats: [['5', 'módulos didácticos'], ['1000+', 'estudiantes']],
    how: [
      'Simulador de argc / argv: escribe un comando y mira el array.',
      'Un espacio para los punteros, que avanza paso a paso por la memoria.',
      'Descriptores de archivo y redirecciones de shell, visualizados.',
      'Ejercicios de «rompe este código» para comentarlos juntos.',
    ],
  },
};

export const EXPERIENCE_ES = {
  neo: {
    role: 'Executive Assistant del propietario, Operaciones',
    points: [
      'Mano derecha del propietario en construcción, propiedades y comercio.',
      'Gestión de principio a fin de un proyecto de construcción de 500.000 $, dirigiendo un equipo de 5+ personas y entregado a tiempo.',
      'Punto de contacto único con propietarios y autoridades, con permisos obtenidos 2 meses antes de lo previsto.',
      'Gestión de la casa y la tienda del propietario, reduciendo los costes operativos un 10 % al renegociar con proveedores.',
    ],
  },
  teamout: {
    place: 'Estados Unidos, en remoto',
    points: [
      'Creé desde cero la función de Event Planning como única planner, hasta 60+ retiros al año.',
      'Organización de retiros de empresa para grupos de 10 a 400 personas en Estados Unidos, Europa y Sudamérica.',
      'Responsable de cada retiro de principio a fin (salvo los vuelos), con presupuestos de hasta 300.000 $ y el 95 % dentro del presupuesto.',
      'Satisfacción media de los clientes de 4,8/5, usando sus comentarios para mejorar los siguientes retiros.',
      'Negociación con una red internacional de 150+ proveedores (costes medios un 15 % más bajos) y creación de la primera base de proveedores en Airtable.',
      'Gestión del recorrido del cliente con soporte online diario; también a cargo de las redes sociales y la newsletter.',
    ],
  },
  property: {
    name: 'Independiente',
    role: 'Property Manager',
    points: [
      'Gestión de más de 20 villas de lujo para grupos de 1 a 10+ huéspedes, con un servicio de conserjería de lujo completo.',
      'Ocupación media del 85 % y valoración de 4,9/5 en las plataformas de alquiler.',
      'Cartera ampliada de 3 a más de 20 villas gracias a contactos y plataformas de alquiler.',
      'Supervisión del personal doméstico y del mantenimiento, y comunicación con los huéspedes de la reserva a la salida.',
    ],
  },
  finder: {
    role: 'Reclutadora freelance',
    place: 'Estados Unidos, en remoto',
    points: [
      'Reclutamiento de 40+ agentes comerciales a través de redes online; organización de entrevistas y pruebas de selección.',
    ],
  },
  believe: {
    role: 'Hospitality Manager',
    points: [
      'Co-gestión del retiro con el propietario: 12 habitaciones más dormitorios, unos 50 huéspedes a la vez.',
      'Dirección de un equipo internacional de 20 personas con un 90 % de retención; seguimiento financiero e informes de gestión.',
      'Valoración media de los huéspedes elevada a 4,8/5.',
    ],
  },
  opam: {
    role: 'Shop Manager',
    points: ['Gestión de la tienda en solitario para el propietario, en tres idiomas, con ventas un 20 % más altas.'],
  },
  decathlon: {
    role: 'Vendedora',
    place: 'Francia',
    points: ['Asesoramiento a clientes sobre el equipamiento, ventas y caja, y reposición de la sección.'],
  },
};

export const EARLIER_ES = 'Antes: azafata de eventos VIP, Charleston Agency (2014) · monitora de vela (2013 – 2014).';

export const EDUCATION_ES = {
  school42: {
    role: 'Software Engineering',
    period: 'abr. 2026 – ene. 2027',
    place: 'En curso',
    points: [
      'Programa por proyectos en C, Python, Go y TypeScript, con evaluación entre pares: 15+ proyectos, la mayoría de los de este sitio.',
      'Seleccionada como tutora estudiante para supervisar y evaluar a los candidatos durante la piscina de selección de 42; creé el Rush Tutor Tool para ese rol, usado en directo con 1000+ estudiantes.',
      '40+ revisiones de código y evaluaciones, y documentación técnica de cada proyecto.',
      'Proyectos en equipo de hasta 5 personas (Transcendance, TAP, Pac-Man 42), en agile con reuniones semanales y Git; responsable del diseño front-end y de las funciones de IA de Transcendance.',
    ],
  },
  houdini: { role: 'Formación en 3D procedural y VFX' },
  bubble: { role: 'Desarrollo no-code con Bubble', place: 'Online' },
  law: { role: 'Estudios de Derecho', place: 'Francia' },
  english: { role: 'Diploma de inglés', place: 'Francia' },
};
