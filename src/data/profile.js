// ✏️ Edita este archivo con tu información: toda la landing se alimenta de aquí.

export const profile = {
  name: 'Leodanny Polanco Garay',
  initials: 'LP',
  role: 'Ingeniero en Ciencias Informáticas',
  tagline:
    'Desarrollo plataformas web y de comercio electrónico con Vue.js / Quasar y .NET, ' +
    'con más de 10 años liderando equipos y operaciones tecnológicas.',
  location: 'La Habana, Cuba',
  email: 'polancogaray@gmail.com',
  phone: '+53 53587595', // Déjalo vacío ('') si no quieres mostrarlo en la web
  avatar: '', // URL o ruta en /public (ej. '/avatar.jpg'). Vacío = iniciales
  cvUrl: '', // ej. '/cv.pdf' (coloca el archivo en /public)
  about: [
    'Soy Ingeniero en Ciencias Informáticas con más de 10 años de experiencia. Hoy trabajo como ' +
      'desarrollador de software en La Nave, construyendo frontends con Vue.js / Quasar y ' +
      'desarrollando sobre NopCommerce (.NET Core / ASP.NET) para comercio electrónico.',
    'Antes de dedicarme de lleno al desarrollo, lideré áreas tecnológicas y administrativas en la ' +
      'Universidad de las Ciencias Informáticas: laboratorios, inventarios, presupuestos y equipos de ' +
      'hasta 27 personas. Esa experiencia me permite entender no solo el código, sino también los ' +
      'procesos de negocio (catálogo, inventario, pedidos y logística) que una plataforma debe resolver.'
  ],
  stats: [
    { value: '10+', label: 'Años de experiencia' },
    { value: '27', label: 'Personas lideradas' },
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
    company: 'La Nave · La Habana',
    period: 'Nov 2023 — Presente',
    description:
      'Desarrollo frontend con Vue.js / Quasar. Desarrollo y mantenimiento sobre NopCommerce ' +
      '(.NET Core / ASP.NET): catálogo, inventario, pedidos y flujo de compra en comercio electrónico. ' +
      'Integración de plataformas de venta con procesos logísticos y de inventario.',
    tags: ['Vue.js', 'Quasar', 'TypeScript', 'NopCommerce', '.NET', 'Azure', 'Docker', 'Mapbox']
  },
  {
    role: 'Vicedecano de Administración',
    company: 'Universidad de las Ciencias Informáticas (UCI)',
    period: 'Nov 2021 — Nov 2023',
    description:
      'Gestión de inventario de recursos tecnológicos, docentes y mobiliario de un edificio con 38 ' +
      'locales docentes y 21 oficinas. Procesos de adquisición, control de activos fijos, presupuesto ' +
      'de la facultad y un equipo de 27 trabajadores. Auditorías periódicas de hardware y software.',
    tags: ['Inventarios', 'Presupuesto', 'Liderazgo', 'Auditorías']
  },
  {
    role: 'Jefe de Departamento de Informática',
    company: 'Universidad de las Ciencias Informáticas (UCI)',
    period: 'Oct 2020 — Nov 2021',
    description:
      'Supervisión de 21 profesores y control de calidad de 15 asignaturas curriculares, con planes de ' +
      'trabajo y seguimiento de resultados reconocidos por la dirección universitaria.',
    tags: ['Docencia', 'Gestión académica']
  },
  {
    role: 'Vicedecano de Extensión y Residencia',
    company: 'Universidad de las Ciencias Informáticas (UCI)',
    period: '2018 — 2020',
    description:
      'Coordinación de proyectos extensionistas e intervenciones comunitarias con múltiples ' +
      'instituciones, y supervisión de procesos de calidad en residencias estudiantiles.',
    tags: ['Coordinación', 'Logística']
  },
  {
    role: 'Jefe de Departamento de Tecnología',
    company: 'Universidad de las Ciencias Informáticas (UCI)',
    period: 'Oct 2015 — Nov 2018',
    description:
      'Responsable de 12 laboratorios informáticos y 19 técnicos. Disponibilidad tecnológica del 97% ' +
      'gracias al mantenimiento preventivo y al control de activos, auditorías y gestión de riesgos.',
    tags: ['Infraestructura', 'Mantenimiento', 'Gestión de riesgos']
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
  { group: 'Frontend', icon: 'mdi-monitor', items: ['Vue.js', 'Quasar', 'JavaScript', 'TypeScript', 'PWA', 'Pinia', 'Mapbox'] },
  { group: 'Backend', icon: 'mdi-server', items: ['.NET / ASP.NET Core', 'NopCommerce', 'PHP', 'Java'] },
  { group: 'Datos y cloud', icon: 'mdi-cloud-outline', items: ['Supabase', 'PowerSync (offline-first)', 'Azure', 'Docker', 'Vercel'] },
  { group: 'Gestión', icon: 'mdi-account-group-outline', items: ['Liderazgo de equipos', 'Inventarios', 'Presupuestos', 'Auditorías'] }
]

export const projects = [
  {
    title: 'Modo Fitness (Gymentor)',
    description:
      'Plataforma SaaS multi-negocio para gimnasios y salones de belleza: clientes y grupos, ' +
      'asistencia por código QR, pagos y monedero, reservas, planes de suscripción, referidos y ' +
      'paneles por rol (superadmin, staff, coach y cliente). Funciona sin conexión (offline-first) como PWA.',
    image: '/projects/gymentor.jpg',
    tags: ['Vue 3', 'Quasar', 'TypeScript', 'Supabase', 'PowerSync', 'PWA'],
    demo: 'https://gymentor.vercel.app/',
    repo: ''
  },
  {
    title: 'Twins Towing',
    description:
      'Landing page para una empresa de grúas y asistencia en carretera en Houston, TX: servicios, ' +
      'cobertura, preguntas frecuentes y llamada o SMS en un toque. PWA con contenido centralizado en un archivo de configuración.',
    image: '/projects/twinstowing.jpg',
    tags: ['Vue 3', 'Quasar', 'TypeScript', 'PWA', 'i18n'],
    demo: 'https://twinstowing-nu.vercel.app/',
    repo: ''
  },
  {
    title: 'Iglesia Bautista Reformada del Vedado',
    description:
      'Sitio y app para una iglesia de La Habana: landing pública con horarios y confesión de fe, ' +
      'inicio de sesión de miembros y gestión del orden de los cultos (adoración, oración y clase dominical).',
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
