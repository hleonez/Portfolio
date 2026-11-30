// Edita este archivo para actualizar el contenido sin modificar los componentes.
// El orden de los elementos en cada lista es el orden en el que se muestran.

export interface ContentLink {
  label: string;
  href: string;
}

export interface HeroContent {
  name: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  links: ContentLink[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  label?: string;
}

export interface Project {
  id: string;
  name: string;
  context: string;
  role: string;
  period: string;
  need: string;
  summary: string;
  technologies: string[];
  images: ProjectImage[];
  githubUrl: string | null;
  sources: ContentLink[];
  productUrl: string | null;
  architectureDiagram: ProjectImage | null;
  contributions: string[];
  results: string[];
}

export interface ApproachStage {
  id: string;
  number: string;
  name: string;
  description: string;
  facets?: string[];
}

export interface ApproachContent {
  introduction: string;
  aiLabel: string;
  aiNote: string;
  practiceNote: string;
  stages: ApproachStage[];
  principles: { title: string; description: string }[];
  technologies: { category: string; items: string[] }[];
}

export interface TimelineEntry {
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface TrajectoryContent {
  experience: TimelineEntry[];
  recognition: TimelineEntry[];
  education: TimelineEntry[];
}

export interface AboutContent {
  photo: { src: string; alt: string } | null;
  paragraphs: string[];
  motivations: string[];
  focusAreas: { title: string; description: string }[];
  languages: string[];
}

export interface ContactContent {
  introduction: string;
  email: string;
  linkedin: string;
  links: ContentLink[];
}

export const site = {
  title: 'Héctor Andrés León Pérez | Backend y arquitectura de software',
  description:
    'Portafolio de Héctor Andrés León Pérez, estudiante de Ingeniería de Sistemas con enfoque en backend e interés en arquitectura de software y AWS.',
};

export const hero: HeroContent = {
  name: 'Héctor Andrés León Pérez',
  eyebrow: 'Estudiante de Ingeniería de Sistemas',
  title: 'Pienso en sistemas.',
  subtitle: 'Construyo productos.',
  links: [
    { label: 'Ver proyectos', href: '#proyectos' },
    { label: 'Contactar', href: '#contacto' },
  ],
};

export const projects: Project[] = [
  {
    id: 'brota',
    name: 'Brota',
    context: 'EcoConecta · Hackathon Villas de San Pablo · Equipo de 4',
    role: 'Desarrollador backend principal',
    period: 'Noviembre de 2026',
    need:
      'Plataforma del piloto EcoConecta en Villas de San Pablo. Conecta hogares y comercios con colectivos de reciclaje y huertas, y sigue cada solicitud hasta el cierre. La API y Brisa quedaron suspendidas en Render al acabarse el plan gratuito.',
    summary:
      'Mi contribución principal fue el backend. El panel del proyecto usa React, TypeScript y Vite, y sigue publicado en Cloudflare Pages.',
    technologies: ['FastAPI', 'PostgreSQL', 'WhatsApp', 'Gemini'],
    images: [
      {
        src: '/projects/brota/portada.jpg',
        alt: 'Pantalla de acceso de Brota para coordinar recolecciones, huerta e impacto comunitario en EcoConecta.',
      },
    ],
    githubUrl: 'https://github.com/hleonez/Brota-EcoHackathon',
    sources: [],
    productUrl: 'https://brota-panel.pages.dev',
    architectureDiagram: null,
    contributions: [
      'Diseñé la API REST de solicitudes, perfiles, permisos, asignaciones, programación, cierres, puntos, reportes y la configuración del piloto.',
      'Modelé PostgreSQL con migraciones en Alembic, reglas de negocio y acceso según el perfil operativo.',
      'Integré Brisa (WhatsApp) y Gemini para interpretar mensajes y materiales, y cubrí con pruebas los recorridos, permisos, migraciones e integraciones.',
    ],
    results: ['1.er lugar en la Hackathon Villas de San Pablo.'],
  },
  {
    id: 'rest-app',
    name: 'REST APP',
    context: 'Semillero de investigación · Universidad Libre · Equipo de 6',
    role: 'Líder de desarrollo backend',
    period: 'Segundo semestre de 2026 – Actualidad',
    need:
      'Plataforma de bienestar emocional para estudiantes: semáforo, registro emocional, chat de apoyo y contacto con psicólogos. Está contenedorizada con Docker Compose; no hay una instancia productiva verificada.',
    summary:
      'Mi contribución principal fue el backend y la coordinación del equipo. La interfaz vive en el repositorio de la aplicación.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Socket.IO'],
    images: [
      {
        src: '/projects/rest-app/inicio.png',
        label: 'Inicio',
        alt: 'Inicio de REST APP con una actividad recomendada, el acceso al chat y las últimas sesiones.',
      },
      {
        src: '/projects/rest-app/chat.png',
        label: 'Chat de apoyo',
        alt: 'Conversación de apoyo entre un estudiante y un profesional en REST APP.',
      },
      {
        src: '/projects/rest-app/actividades.png',
        label: 'Actividades y diario',
        alt: 'Actividades de bienestar y el diario emocional de REST APP.',
      },
    ],
    githubUrl: null,
    sources: [
      { label: 'Backend', href: 'https://github.com/hleonez/Backend_APP_REST-2026_2' },
      { label: 'App', href: 'https://github.com/Jenny1416/RESTAPP' },
    ],
    productUrl: null,
    architectureDiagram: null,
    contributions: [
      'Coordiné un equipo de seis personas, organicé las tareas y facilité la integración entre backend y frontend.',
      'Desarrollé las APIs de registro emocional, encuestas adaptativas y onboarding, y la puntuación del semáforo.',
      'Integré el análisis de sentimiento con un microservicio Python y corregí la inicialización de datos y servicios.',
    ],
    results: [],
  },
];

export const approach: ApproachContent = {
  introduction:
    'El proceso empieza por el problema, sigue por descomponerlo y cierra en ciclos de construir, validar y mejorar.',
  aiLabel: 'AI-Assisted Engineering',
  aiNote: 'La IA explora, investiga y revisa; el criterio sigue siendo de la persona.',
  practiceNote:
    'Validar y evolucionar son prácticas que estoy consolidando, no un proceso cerrado en cada proyecto.',
  stages: [
    {
      id: 'discover',
      number: '01',
      name: 'Discover',
      description: 'comprender el problema, el contexto y quién lo necesita.',
    },
    {
      id: 'model',
      number: '02',
      name: 'Model',
      description: 'separar dominios, módulos y responsabilidades antes de elegir herramientas.',
    },
    {
      id: 'architect',
      number: '03',
      name: 'Architect',
      description:
        'comparar coste, complejidad y lo que el problema pide. En Brota pesaron la conectividad y el coste; en Movafy, los límites de un sistema con varios inquilinos.',
      facets: ['Backend', 'Data', 'Cloud', 'Security'],
    },
    {
      id: 'build',
      number: '04',
      name: 'Build',
      description: 'definir módulos, implementar y revisar. En REST-APP, coordinar al equipo y el código.',
    },
    {
      id: 'validate',
      number: '05',
      name: 'Validate',
      description: 'comprobar que sea coherente, seguro y mantenible.',
    },
    {
      id: 'evolve',
      number: '06',
      name: 'Evolve',
      description: 'corregir, simplificar y adaptar el sistema cuando cambian las necesidades.',
    },
  ],
  principles: [
    { title: 'Primero el problema', description: 'Entiendo la necesidad antes.' },
    { title: 'Modularidad', description: 'Separo dominios y responsabilidades.' },
    { title: 'Ingeniería pragmática', description: 'Elijo lo que el problema pide.' },
    { title: 'Criterio humano con apoyo de IA', description: 'Decido yo; la IA apoya.' },
    { title: 'Calidad desde el diseño', description: 'Coherente, seguro y mantenible.' },
    { title: 'Mejora continua', description: 'Corrijo, simplifico y adapto.' },
  ],
  technologies: [
    { category: 'Lenguajes', items: ['Python', 'Go', 'TypeScript', 'JavaScript', 'Java'] },
    { category: 'Backend', items: ['FastAPI', 'Flask', 'Django', 'Node.js', 'Express'] },
    { category: 'Datos', items: ['PostgreSQL', 'MySQL', 'SQL', 'Drizzle', 'Power BI'] },
    { category: 'Herramientas', items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'Linux'] },
    { category: 'Cloud e IA', items: ['Fundamentos de AWS', 'API de Gemini', 'Chatbots'] },
  ],
};

export const trajectory: TrajectoryContent = {
  experience: [
    {
      title: 'Liderazgo de desarrollo backend · REST APP',
      organization: 'Semillero de investigación · Universidad Libre',
      period: 'Segundo semestre de 2026 – Actualidad',
      description:
        'Coordinación de un equipo de seis integrantes, integración con la aplicación y decisiones técnicas del backend.',
    },
    {
      title: 'Vicepresidente de IEEE Computer Society',
      organization: 'Universidad Libre, Barranquilla',
      period: '', // Añade el periodo cuando quieras publicarlo.
      description:
        'Coordinación de actividades y colaboración con la comunidad académica y tecnológica.',
    },
  ],
  recognition: [
    {
      title: 'Primer lugar · Hackathon Villas de San Pablo',
      organization: 'Proyecto Brota',
      period: 'Noviembre de 2026',
      description: 'Plataforma EcoConecta para la gestión de recolección, reciclaje y huertas.',
    },
    {
      title: 'Primer lugar · DataBridge Hack 2026',
      organization: 'Equipo Triple Query',
      period: 'Junio de 2026',
      description:
        'Resolución de un caso simulado mediante análisis de datos y un dashboard en Power BI.',
    },
    {
      title: 'Ponente · Encuentro de semilleros RedCOLSI',
      organization: 'Riohacha, La Guajira',
      period: '6 de junio de 2026',
      description:
        'Presentación de investigación sobre análisis emocional y acompañamiento en salud mental.',
    },
    {
      title: 'Ponente · XXIII Encuentro Departamental RedCOLSI',
      organization: 'Nodo Atlántico · Universidad Libre, Barranquilla',
      period: '20–22 de mayo de 2026',
      description:
        'Presentación de investigación sobre IA para análisis emocional y acompañamiento en salud mental de estudiantes universitarios.',
    },
  ],
  education: [
    {
      title: 'Ingeniería de Sistemas · En curso',
      organization: 'Universidad Libre, Barranquilla',
      period: '2024 – Actualidad',
      description: 'Formación universitaria.',
    },
    {
      title: 'Fundamentos de AWS: Cloud, Serverless y Operación',
      organization: 'Commit Academy',
      period: 'Septiembre de 2026',
      description: 'Formación complementaria en AWS.',
    },
    {
      title: 'AWS Academy Graduate – Cloud Foundations',
      organization: 'AWS Academy',
      period: 'Abril de 2026',
      description: 'Insignia de formación · 20 horas.',
    },
  ],
};

export const about: AboutContent = {
  photo: null, // Cuando tengas la foto: { src: '/images/perfil.jpg', alt: 'Retrato de Héctor Andrés León Pérez' }.
  paragraphs: [
    'Estudio Ingeniería de Sistemas en la Universidad Libre de Barranquilla. Desarrollo backend en proyectos universitarios, investigación y hackatones; actualmente lidero un equipo de seis integrantes en un semillero de investigación.',
  ],
  motivations: [
    'Entender cómo funcionan los sistemas.',
    'Explicar ideas mediante diagramas.',
    'Profundizar en arquitectura y AWS.',
  ],
  focusAreas: [
    {
      title: 'Desarrollo backend',
      description: 'APIs, lógica de negocio e integración de servicios.',
    },
    {
      title: 'Arquitectura de software',
      description: 'Componentes, responsabilidades y sus relaciones.',
    },
    {
      title: 'AWS y cloud',
      description: 'Un área de interés y formación continua.',
    },
  ],
  languages: [
    'Inglés B2 · Oxford Online Placement Test (2023).',
  ],
};

export const contact: ContactContent = {
  introduction: 'Puedes contactarme por correo para conversar sobre oportunidades profesionales y mi trabajo.',
  email: 'handreslperez@gmail.com',
  linkedin: 'https://www.linkedin.com/in/héctor-andrés-león-pérez-71a051239',
  links: [],
};
