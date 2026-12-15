// ✏️ Edita este archivo con tu información: toda la landing se alimenta de aquí.

export const profile = {
  name: 'Leodanny Polanco',
  initials: 'LP',
  role: 'Desarrollador Full Stack',
  tagline: 'Construyo aplicaciones web rápidas, accesibles y fáciles de mantener.',
  location: 'Tu ciudad, País',
  email: 'tu-correo@ejemplo.com',
  avatar: '', // URL o ruta en /public (ej. '/avatar.jpg'). Vacío = iniciales
  cvUrl: '', // ej. '/cv.pdf' (coloca el archivo en /public)
  about: [
    'Escribe aquí un párrafo breve sobre quién eres, qué haces y qué te motiva.',
    'Añade un segundo párrafo con tu enfoque de trabajo, los tipos de proyectos que disfrutas y lo que buscas a continuación.'
  ],
  stats: [
    { value: '5+', label: 'Años de experiencia' },
    { value: '20+', label: 'Proyectos entregados' },
    { value: '10+', label: 'Tecnologías' }
  ],
  socials: [
    { icon: 'mdi-github', label: 'GitHub', url: 'https://github.com/' },
    { icon: 'mdi-linkedin', label: 'LinkedIn', url: 'https://linkedin.com/' },
    { icon: 'mdi-email-outline', label: 'Email', url: 'mailto:tu-correo@ejemplo.com' }
  ]
}

export const experience = [
  {
    role: 'Desarrollador Senior',
    company: 'Empresa Actual',
    period: '2023 — Presente',
    description: 'Describe tu impacto: qué construiste, qué mejoraste y con qué resultados.',
    tags: ['Vue', 'Node.js', 'AWS']
  },
  {
    role: 'Desarrollador Full Stack',
    company: 'Empresa Anterior',
    period: '2020 — 2023',
    description: 'Logros principales en este puesto, idealmente con métricas.',
    tags: ['JavaScript', 'PostgreSQL', 'Docker']
  },
  {
    role: 'Desarrollador Junior',
    company: 'Primera Empresa',
    period: '2018 — 2020',
    description: 'Lo que aprendiste y aportaste en tus inicios.',
    tags: ['HTML', 'CSS', 'PHP']
  }
]

export const education = [
  {
    title: 'Ingeniería de Sistemas',
    place: 'Universidad',
    period: '2013 — 2018'
  }
]

export const skills = [
  { group: 'Frontend', icon: 'mdi-monitor', items: ['Vue 3', 'Quasar', 'TypeScript', 'HTML/CSS'] },
  { group: 'Backend', icon: 'mdi-server', items: ['Node.js', 'Express', 'REST', 'GraphQL'] },
  { group: 'Datos', icon: 'mdi-database', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
  { group: 'DevOps', icon: 'mdi-cloud-outline', items: ['Docker', 'CI/CD', 'AWS', 'Linux'] }
]

export const projects = [
  {
    title: 'Proyecto Uno',
    description: 'Una frase sobre el problema que resuelve y tu papel en él.',
    image: '',
    tags: ['Vue', 'Quasar'],
    demo: '',
    repo: ''
  },
  {
    title: 'Proyecto Dos',
    description: 'Una frase sobre el problema que resuelve y tu papel en él.',
    image: '',
    tags: ['Node.js', 'API'],
    demo: '',
    repo: ''
  },
  {
    title: 'Proyecto Tres',
    description: 'Una frase sobre el problema que resuelve y tu papel en él.',
    image: '',
    tags: ['Mobile', 'Capacitor'],
    demo: '',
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
