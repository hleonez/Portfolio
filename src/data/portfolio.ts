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
  image: ProjectImage | null;
  githubUrl: string | null;
  productUrl: string | null;
  architectureDiagram: ProjectImage | null;
  contributions: string[];
  results: string[];
}

export interface ApproachContent {
  introduction: string;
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
  links: ContentLink[];
}

export interface FocusArea {
  id: 'architecture' | 'backend' | 'cloud';
  label: string;
  title: string;
  description: string;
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
  subtitle: 'Construyo backend.',
  links: [
    { label: 'Ver proyectos', href: '#proyectos' },
    { label: 'Contactar', href: '#contacto' },
  ],
};

export const projects: Project[] = [
  {
    id: 'brota',
    name: 'Brota',
    context: 'Hackathon Villas de San Pablo · Equipo de cuatro personas',
    role: 'Desarrollador backend principal',
    period: 'Noviembre de 2026',
    need:
      'Centralizar la información de los procesos de recolección, reciclaje y huertas de la Fundación Santo Domingo para apoyar su gestión.',
    summary:
      'Prototipo para centralizar procesos de recolección, reciclaje y huertas gestionados por la Fundación Santo Domingo, a partir de necesidades identificadas en campo.',
    technologies: ['FastAPI', 'API de Gemini', 'WhatsApp'],
    image: null,
    githubUrl: null,
    productUrl: null,
    architectureDiagram: null,
    contributions: [
      'Desarrollé el backend del prototipo con FastAPI.',
      'Integré un chatbot de WhatsApp con la API de Gemini.',
      'Desarrollé servicios para un panel de gestión y registro de información.',
    ],
    results: ['Primer lugar en la Hackathon Villas de San Pablo.'],
  },
  {
    id: 'rest-app',
    name: 'REST APP',
    context: 'Semillero de investigación · Universidad Libre, Barranquilla',
    role: 'Líder de desarrollo backend',
    period: 'Segundo semestre de 2026 – Actualidad',
    need:
      'Apoyar el acompañamiento en salud mental de estudiantes universitarios mediante herramientas de seguimiento emocional y apoyo.',
    summary:
      'Aplicación móvil en desarrollo para el acompañamiento en salud mental de estudiantes universitarios. La solución contempla un semáforo emocional y un chatbot de apoyo.',
    technologies: ['APIs REST'],
    image: null,
    githubUrl: null,
    productUrl: null,
    architectureDiagram: null,
    contributions: [
      'Coordino un equipo de seis integrantes, organizando tareas y revisando código.',
      'Evalúo propuestas técnicas y de arquitectura a partir de los requisitos del proyecto.',
      'Desarrollo funcionalidades y APIs REST y coordino su integración con frontend.',
    ],
    results: [],
  },
];

export const approach: ApproachContent = {
  introduction:
    'Me gusta interpretar los sistemas mediante diagramas: entender sus componentes, sus relaciones y las decisiones que les dan forma.',
  principles: [
    {
      title: 'Backend e integración',
      description:
        'Desarrollo de APIs REST, webhooks e integración de servicios externos, incluyendo servicios de inteligencia artificial.',
    },
    {
      title: 'Decisiones de arquitectura',
      description:
        'Interés en representar sistemas y evaluar propuestas técnicas a partir de los requisitos de cada proyecto.',
    },
    {
      title: 'Cloud',
      description:
        'Formación en fundamentos de AWS e interés en profundizar en arquitectura e infraestructura cloud.',
    },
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
        'Coordinación de un equipo de seis integrantes, revisión de código y participación en decisiones técnicas.',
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
      description: 'Prototipo para apoyar la gestión de recolección, reciclaje y huertas.',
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
  links: [], // Añade aquí tus URLs reales de GitHub, LinkedIn o tu CV público.
};

export const focusAreas: FocusArea[] = [
  {
    id: 'architecture',
    label: 'Arquitectura',
    title: 'Entender las piezas y sus relaciones.',
    description:
      'Me interesa representar sistemas con diagramas y explicar las decisiones que les dan forma.',
  },
  {
    id: 'backend',
    label: 'Backend',
    title: 'Construir lo que hace funcionar un sistema.',
    description:
      'Mi enfoque principal es el backend: APIs, lógica de negocio y la forma en que se conectan los datos.',
  },
  {
    id: 'cloud',
    label: 'AWS / Cloud',
    title: 'Pensar también en dónde vive el software.',
    description:
      'AWS es una de mis áreas de interés: infraestructura y servicios para llevar un sistema a la nube.',
  },
];
