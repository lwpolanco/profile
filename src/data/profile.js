// ✏️ Edita este archivo con tu información: toda la landing se alimenta de aquí.

export const profile = {
  name: 'Leodanny Polanco Garay',
  initials: 'LP',
  role: 'Ingeniero en Ciencias Informáticas',
  tagline:
    'Desarrollo apps móviles con Flutter, plataformas de comercio electrónico sobre NopCommerce (.NET) ' +
    'y aplicaciones web con Vue.js / Quasar, con más de 15 años construyendo software.',
  location: 'La Habana, Cuba',
  email: 'polancogaray@gmail.com',
  phone: '+53 53587595', // Déjalo vacío ('') si no quieres mostrarlo en la web
  avatar: '', // URL o ruta en /public (ej. '/avatar.jpg'). Vacío = iniciales
  cvUrl: '', // ej. '/cv.pdf' (coloca el archivo en /public)
  about: [
    'Soy Ingeniero en Ciencias Informáticas y llevo más de 15 años construyendo software. Hoy trabajo ' +
      'en Dast desarrollando un ecosistema de movilidad: la app Flutter de viajes para usuarios, la app ' +
      'Flutter para conductores, la web de administración de viajes y la tienda en línea sobre NopCommerce ' +
      '(.NET) integrada dentro de la app.',
    'Empecé como arquitecto de datos en el proyecto ERP Cuba de la Universidad de las Ciencias ' +
      'Informáticas, y después trabajé en el proyecto Inventario del Centro de Desarrollo de Gestión de ' +
      'Entidades. Esa base en modelado de datos y en procesos de negocio (catálogo, inventario, pedidos y ' +
      'logística) es la que hoy aplico en cada producto que desarrollo.'
  ],
  stats: [
    { value: '15+', label: 'Años de experiencia' },
    { value: '4', label: 'Productos en Dast' },
    { value: '3', label: 'Apps propias en producción' }
  ],
  // Añade GitHub, LinkedIn, etc. con { icon: 'mdi-github', label: 'GitHub', url: 'https://github.com/tu-usuario' }
  socials: [
    { icon: 'mdi-github', label: 'GitHub', url: 'https://github.com/lwpolanco' },
    { icon: 'mdi-email-outline', label: 'Email', url: 'mailto:polancogaray@gmail.com' }
  ]
}

export const experience = [
  {
    role: 'Desarrollador de Software',
    company: 'Dast',
    period: '2023 — Presente',
    description:
      'Desarrollo de varios productos de una plataforma de viajes: la app Flutter para usuarios, la app ' +
      'Flutter para conductores y la web de administración de los viajes. Desarrollo de la tienda en línea ' +
      'sobre NopCommerce (.NET) que se integra dentro de la app de viajes: catálogo, inventario, pedidos y ' +
      'flujo de compra.',
    tags: ['Flutter', 'Dart', 'NopCommerce', '.NET', 'Entity Framework', 'Linq2DB', 'Vue.js', 'Quasar', 'Azure', 'Docker', 'Mapbox']
  },
  {
    role: 'Profesor y responsable de áreas tecnológicas',
    company: 'Universidad de las Ciencias Informáticas (UCI)',
    period: '2015 — 2023',
    description:
      'Docencia en Ingeniería Informática y responsabilidad sobre los laboratorios e infraestructura ' +
      'tecnológica de la facultad: mantenimiento, control de activos y auditorías de hardware y software. ' +
      'Ocupé cargos de jefe de departamento y vicedecano.',
    tags: ['Docencia', 'Infraestructura', 'Auditorías']
  },
  {
    role: 'Adiestrado — Proyecto Inventario',
    company: 'Centro de Desarrollo de Gestión de Entidades · UCI',
    period: '2014 — 2015',
    description:
      'Desarrollo del sistema de Inventario para la gestión de entidades: modelado de datos y ' +
      'funcionalidades de control de inventario.',
    tags: ['Inventarios', 'Modelado de datos']
  },
  {
    role: 'Arquitecto de Datos — Proyecto ERP Cuba',
    company: 'Universidad de las Ciencias Informáticas (UCI)',
    period: '2010 — 2014',
    description:
      'Diseño y mantenimiento del modelo de datos del ERP Cuba, sistema de planificación de recursos ' +
      'empresariales para entidades cubanas.',
    tags: ['Arquitectura de datos', 'Modelado de datos', 'ERP']
  }
]

export const education = [
  {
    title: 'Ingeniero en Ciencias Informáticas',
    place: 'Universidad de las Ciencias Informáticas (UCI)',
    period: '2013'
  },
  {
    title: 'Profesor Auxiliar',
    place: 'Universidad de las Ciencias Informáticas (UCI)',
    period: '2022'
  }
]

export const postgrads = [
  'Gestión de proyectos informáticos',
  'Sistemas Informáticos Inteligentes',
  'Métodos de evaluación de criterios de expertos'
]

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Intermedio' }
]

export const skills = [
  { group: 'Mobile', icon: 'mdi-cellphone', items: ['Flutter', 'Dart'] },
  { group: 'Frontend', icon: 'mdi-monitor', items: ['Vue.js', 'Quasar', 'JavaScript', 'TypeScript', 'PWA', 'Pinia', 'Mapbox'] },
  { group: 'Backend', icon: 'mdi-server', items: ['C# / ASP.NET Core', 'NopCommerce', 'Entity Framework', 'Linq2DB', 'PHP', 'Java'] },
  { group: 'Datos y cloud', icon: 'mdi-cloud-outline', items: ['Modelado de datos', 'Supabase', 'PowerSync (offline-first)', 'Azure', 'Docker', 'Vercel'] }
]

// Proyecto profesional destacado: se muestra a todo el ancho con mockups genéricos (sin capturas reales)
export const featuredProject = {
  title: 'Plataforma de movilidad',
  client: 'Dast',
  period: '2023 — Presente',
  caseStudy: {
    problem:
      'Una plataforma de viajes necesitaba conectar a usuarios, conductores y operadores, y vender ' +
      'productos sin que el usuario saliera de la app.',
    role:
      'Desarrollador en todo el ecosistema: apps móviles, web de administración y tienda en línea.',
    solution:
      'App Flutter para usuarios, app Flutter para conductores, web de administración de los viajes y ' +
      'una tienda sobre NopCommerce (.NET) integrada dentro de la app de viajes.',
    result:
      'Cuatro productos conectados: el usuario viaja y compra desde la misma app, y los viajes se ' +
      'gestionan desde la web de administración.'
  },
  tags: ['Flutter', 'Dart', 'NopCommerce', '.NET', 'Entity Framework', 'Linq2DB', 'Vue.js', 'Quasar']
}

// Proyectos propios
export const projects = [
  {
    title: 'Modo Fitness (Gymentor)',
    status: 'En producción',
    description:
      'SaaS multi-negocio para gimnasios y salones de belleza: asistencia por QR, pagos y monedero, ' +
      'reservas, suscripciones, referidos y paneles por rol.',
    caseStudy: {
      problem: 'Los negocios gestionaban clientes, pagos y asistencia de forma manual y dispersa.',
      result: 'Una sola plataforma por negocio que funciona sin conexión (offline-first) como PWA.'
    },
    image: '/projects/gymentor.jpg',
    tags: ['Vue 3', 'Quasar', 'TypeScript', 'Supabase', 'PowerSync', 'PWA'],
    demo: 'https://gymentor.vercel.app/',
    repo: ''
  },
  {
    title: 'Twins Towing',
    status: 'En producción',
    description:
      'Landing page para una empresa de grúas y asistencia en carretera en Houston, TX: servicios, ' +
      'cobertura y preguntas frecuentes.',
    caseStudy: {
      problem: 'Los clientes necesitaban contactar a la empresa rápido y desde el móvil.',
      result: 'Llamada o SMS en un toque y contenido editable desde un único archivo de configuración.'
    },
    image: '/projects/twinstowing.jpg',
    tags: ['Vue 3', 'Quasar', 'TypeScript', 'PWA', 'i18n'],
    demo: 'https://twinstowing-nu.vercel.app/',
    repo: ''
  },
  {
    title: 'Iglesia Bautista Reformada del Vedado',
    status: 'En producción',
    description:
      'Sitio y app para una iglesia de La Habana: landing pública con horarios y confesión de fe, ' +
      'y área privada para miembros.',
    caseStudy: {
      problem: 'La iglesia necesitaba publicar sus horarios y organizar el orden de los cultos.',
      result: 'Miembros con inicio de sesión que gestionan adoración, oración y clase dominical.'
    },
    image: '/projects/ibrv1689.jpg',
    tags: ['Vue 3', 'Quasar', 'Supabase', 'PWA'],
    demo: 'https://vedado1689.vercel.app/#/',
    repo: ''
  }
]

export const navLinks = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' }
]
