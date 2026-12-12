// ---------------------------------------------------------------------------
// Your projects. Add one object to the array and it shows up in the grid, in
// the modal and in the filters — nothing else to touch.
//
// Field reference:
//   id          string   unique, used for links and React keys
//   title       {es,en}  project name
//   tagline     {es,en}  one short line, shown on the card
//   description {es,en}  array of paragraphs, shown in the modal
//   type        'web' | 'android' | 'desktop' | 'other'  -> drives the filters
//   status      'completed' | 'wip' | 'planned'
//   year        number
//   stack       string[] technologies used
//   image       string   path under /public, e.g. 'images/projects/stocksys.png'
//                        leave null to get the free placeholder for that type
//   links       { repo, demo, app }   app = Play Store / APK / release page
//   highlights  {es,en}  array of bullet points, shown in the modal
//   featured    boolean  pins the project to the front (optional)
//
// TODO markers below: paste the real URLs when you have them.
// ---------------------------------------------------------------------------

export const PROJECTS = [
  {
    id: 'undticket',
    title: { es: 'undTicket', en: 'undTicket' },
    tagline: {
      es: 'Webapp de entradas para la escena under, en Android y iPhone',
      en: 'Ticketing web app for the underground scene, on Android and iPhone',
    },
    description: {
      es: [
        'undTicket es una plataforma de entradas para fechas de bandas de la escena under: cada banda publica su show, define los tipos de entrada y cobra directo, y el público compra desde el navegador.',
        'Es una webapp pensada para el celular: corre igual en Android y en iPhone, sin instalar nada. Comprás, pagás y mostrás el QR en la puerta desde la pantalla del teléfono.',
        'La API (Django REST Framework, con JWT y documentación OpenAPI) cubre el catálogo de eventos, las órdenes con reserva temporal, las entradas con QR y el panel del organizador. El pago puede ser gratis, por transferencia con comprobante revisado por la banda, o con MercadoPago.',
        'El código fuente es privado; el sitio y la API están públicos para poder probarlos.',
      ],
      en: [
        'undTicket is a ticketing platform for underground band shows: each band publishes its gig, sets the ticket types and gets paid directly, and fans buy from the browser.',
        'It is a web app built for the phone: it runs the same on Android and iPhone, with nothing to install. You buy, pay and show the QR at the door from your screen.',
        'The API (Django REST Framework, with JWT and OpenAPI docs) covers the event catalogue, orders with temporary reservation, QR tickets and the organiser panel. Payment can be free, bank transfer with a receipt the band approves, or MercadoPago.',
        'The source code is private; the site and the API are public so you can try them.',
      ],
    },
    type: 'web',
    status: 'completed',
    year: 2026,
    stack: ['Django', 'Django REST Framework', 'JWT', 'MercadoPago', 'JavaScript'],
    image: 'images/projects/undticket.png',
    links: {
      repo: null, // private repo: no public link
      demo: 'https://undticket-api.onrender.com/',
      app: null,
    },
    highlights: {
      es: [
        'Compra en el navegador, sin instalar nada: funciona igual en Android y iPhone',
        'Entradas con QR listas en el celular para mostrar en la puerta',
        'Órdenes con reserva temporal y emisión automática al acreditarse el pago',
        'Pagos: gratis, transferencia con comprobante o MercadoPago',
        'Panel de banda para publicar eventos, subir imágenes y cancelar fechas',
        'API REST documentada con OpenAPI y autenticación JWT',
        'Cobro directo a la banda: undTicket no organiza ni mueve el dinero',
      ],
      en: [
        'Buy in the browser, nothing to install: same experience on Android and iPhone',
        'QR tickets ready on the phone to show at the door',
        'Orders with temporary reservation and automatic issue once payment clears',
        'Payments: free, bank transfer with receipt, or MercadoPago',
        'Band panel to publish events, upload images and cancel shows',
        'REST API documented with OpenAPI and JWT authentication',
        'Bands get paid directly: undTicket neither organises nor moves the money',
      ],
    },
    featured: true,
  },

  {
    id: 'stocksys',
    title: { es: 'StockSys', en: 'StockSys' },
    tagline: {
      es: 'Sistema de gestión de stock e inventario',
      en: 'Stock and inventory management system',
    },
    description: {
      es: [
        'StockSys es un sistema de inventario que uso para llevar el control real de un almacén: entradas y salidas, movimientos de stock y el estado de cada producto en un único sitio.',
        'La parte interesante no es solo el CRUD, sino el modelo de datos: los productos tienen atributos dinámicos (por ejemplo, talla y color) definidos por el usuario, así que el mismo sistema sirve para una tienda de ropa, una ferretería o un almacén de repuestos sin tocar el código.',
        'Incluye un panel con métricas, exportación de informes en PDF y un modo invitado para consultar el stock sin necesidad de crear cuentas.',
      ],
      en: [
        'StockSys is an inventory system I use to keep track of a real warehouse: stock in and out, movements and the current state of every product in one place.',
        'The interesting part is not just the CRUD, it is the data model: products carry dynamic attributes (size, colour and so on) defined by the user, so the same system works for a clothing shop, a hardware store or a spare parts warehouse without touching the code.',
        'It includes a metrics dashboard, PDF report exports and a guest mode so you can check stock levels without creating accounts.',
      ],
    },
    type: 'web',
    status: 'completed',
    year: 2025,
    stack: ['Django 6', 'Python', 'SQLite', 'ReportLab', 'WhiteNoise', 'Gunicorn'],
    image: 'https://i.imgur.com/iUvv6f3.png', // TODO: 'images/projects/stocksys.png'
    links: {
      repo: 'https://github.com/El-Tabernero/stocksys',
      demo: 'https://dojas325.pythonanywhere.com/dashboard/',
      app: 'https://dojas325.pythonanywhere.com/dashboard/',
    },
    highlights: {
      es: [
        'Productos, categorías y atributos dinámicos configurables',
        'Registro de movimientos de stock con historial',
        'Panel de control con métricas clave',
        'Informes en PDF generados con ReportLab',
        'Modo invitado para consultar sin registro',
        'Desplegado con WhiteNoise y Gunicorn',
      ],
      en: [
        'Products, categories and configurable dynamic attributes',
        'Stock movement tracking with history',
        'Dashboard with key metrics',
        'PDF reports generated with ReportLab',
        'Guest mode for looking things up without signing up',
        'Deployed with WhiteNoise and Gunicorn',
      ],
    },
    featured: true,
  },

  {
    id: 'stocksys-mobile',
    title: { es: 'StockSys Mobile', en: 'StockSys Mobile' },
    tagline: {
      es: 'Versión mobile de la base de datos multiuso: stock y turnos',
      en: 'Mobile version of the multi-purpose database: stock and appointments',
    },
    description: {
      es: [
        'La versión mobile de StockSys lleva el sistema al celular como webapp: se abre desde el navegador y se puede instalar en la pantalla de inicio, así que funciona en Android y iPhone sin pasar por una tienda de apps.',
        'StockSys es, ante todo, una base de datos multiuso. Hoy se usa de dos maneras: para llevar el stock y los movimientos de un negocio, y como gestor de turnos para negocios que trabajan con agenda.',
        'Cada negocio configura sus propios datos, categorías y horarios, y el mismo sistema se adapta al rubro sin tocar el código. Incluye panel con métricas, historial de movimientos e informes en PDF.',
        'Comparte la API y el modelo de datos con la versión de escritorio, con una interfaz pensada para pantallas chicas y para el uso diario desde el celular.',
      ],
      en: [
        'The mobile version of StockSys brings the system to the phone as a web app: it opens in the browser and can be installed on the home screen, so it works on Android and iPhone without going through an app store.',
        'StockSys is, above all, a multi-purpose database. Today it is used in two ways: to track a business stock and movements, and as an appointment manager for businesses that work on a schedule.',
        'Each business configures its own data, categories and hours, and the same system adapts to the trade without touching the code. It includes a metrics dashboard, movement history and PDF reports.',
        'It shares the API and data model with the desktop version, with an interface built for small screens and daily use from the phone.',
      ],
    },
    type: 'web',
    status: 'completed',
    year: 2025,
    stack: ['React', 'Vite', 'PWA', 'JavaScript'],
    image: 'images/projects/stocksys-mobile.png',
    links: {
      repo: null,
      demo: 'https://stocksys-lt.vercel.app/login',
      app: 'https://stocksys-lt.vercel.app/login',
    },
    highlights: {
      es: [
        'Webapp mobile: se abre en el navegador y se instala en la pantalla de inicio (Android y iPhone)',
        'Base de datos multiuso: el mismo sistema sirve para stock y para turnos',
        'Gestor de turnos para negocios que trabajan con agenda',
        'Control de stock con categorías, atributos y movimientos',
        'Datos y horarios configurables por negocio, sin tocar código',
        'Panel con métricas e informes en PDF',
      ],
      en: [
        'Mobile web app: opens in the browser and installs to the home screen (Android and iPhone)',
        'Multi-purpose database: the same system works for stock and for appointments',
        'Appointment manager for businesses that run on a schedule',
        'Stock control with categories, attributes and movements',
        'Per-business data and hours, configurable without touching code',
        'Metrics dashboard and PDF reports',
      ],
    },
    featured: true,
  },

  {
    id: 'carrete',
    title: { es: 'Carrete', en: 'Carrete' },
    tagline: {
      es: 'App de películas en React',
      en: 'Movies app built with React',
    },
    description: {
      es: [
        'Carrete es una aplicación web para pelis: buscador, fichas, trailers y listas de seguimiento, construida en React.',
        'La idea era practicar el consumo de APIs externas y el manejo de estados en una interfaz con datos reales en lugar de mocks: paginación, estados de carga, errores y cacheo.',
      ],
      en: [
        'Carrete is a web app for movies: search, details, trailers and watchlists, built with React.',
        'The goal was to practice consuming third party APIs and state management in an interface with real data instead of mocks: pagination, loading states, errors and caching.',
      ],
    },
    type: 'web',
    status: 'wip',
    year: 2025,
    stack: ['React', 'JavaScript', 'CSS', 'TMDB API'],
    image: 'https://i.imgur.com/pGciRkm.png',
    links: {
      repo: 'https://github.com/El-Tabernero/carrete-tp1',
      demo: 'https://carrete-tp1.vercel.app/',
      app: 'https://carrete-tp1.vercel.app/',
    },
    highlights: {
      es: [
        'Búsqueda y filtrado de películas con la API de TMDB',
        'Ficha de película con trailers',
        'Listas de seguimiento guardadas en el navegador',
        'Estados de carga y de error',
      ],
      en: [
        'Movie search and filtering with the TMDB API',
        'Movie detail view with trailers',
        'Watchlists saved in the browser',
        'Loading and error states',
      ],
    },
    featured: true,
  },

  {
    id: 'portraits',
    title: { es: 'Retratos', en: 'Portraits' },
    tagline: {
      es: 'Portafolio web de fotografía de retrato',
      en: 'Web portfolio for portrait photography',
    },
    description: {
      es: [
        'Un portafolio de fotos de retrato pensado para que las imágenes manden: galería rápida, fichas por sesión y una navegación que no estorba.',
        'Lo monté como escaparate de trabajo photography, pero la estructura (gallerías, categorías, lightbox) es la misma que uso como base de otras cosas.',
      ],
      en: [
        'A portrait photography portfolio built so the images lead: a fast gallery, per session pages and navigation that stays out of the way.',
        'I set it up as a photography showcase, but the structure (galleries, categories, lightbox) is the same base I reuse for other things.',
      ],
    },
    type: 'web',
    status: 'completed',
    year: 2024,
    stack: ['React', 'JavaScript', 'CSS'],
    image: 'https://i.imgur.com/Vkb6y4D.png', // TODO: 'images/projects/portraits.png'
    links: {
      repo: null, // TODO: paste the GitHub URL
      demo: 'https://rd-portfolio-8lbn.onrender.com/', // TODO: paste the live URL
      app: 'https://rd-portfolio-8lbn.onrender.com/',
    },
    highlights: {
      es: [
        'Galería con lightbox y navegación por teclado',
        'Organización por sesión y categoría',
        'Imágenes optimizadas y carga progresiva',
      ],
      en: [
        'Gallery with lightbox and keyboard navigation',
        'Organised by session and category',
        'Optimised images with progressive loading',
      ],
    },
    featured: false,
  },

  // --- Future Android / other work. Copy this block, fill it in, it just works.
  // {
  //   id: 'mi-app-android',
  //   title: { es: 'Mi App Android', en: 'My Android App' },
  //   tagline: { es: 'Corta descripción', en: 'Short description' },
  //   description: { es: ['...'], en: ['...'] },
  //   type: 'android',
  //   status: 'wip',
  //   year: 2026,
  //   stack: ['Kotlin', 'Jetpack Compose', 'Room'],
  //   image: null,
  //   links: { repo: 'https://github.com/El-Tabernero/...', demo: null, app: null },
  //   highlights: { es: ['...'], en: ['...'] },
  //   featured: false,
  // },
]

// Filters offered above the grid, in this order.
export const PROJECT_FILTERS = ['all', 'web', 'android', 'desktop', 'other']

// Free placeholder art per project type, used when `image` is null.
const PLACEHOLDERS = {
  web: 'images/projects/placeholder-web.svg',
  android: 'images/projects/placeholder-mobile.svg',
  desktop: 'images/projects/placeholder-web.svg',
  other: 'images/projects/placeholder-photo.svg',
}

export function getProjectImage(project) {
  return project.image || PLACEHOLDERS[project.type] || PLACEHOLDERS.web
}
