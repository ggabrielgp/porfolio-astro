export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail";
}

export interface ExperienceHighlight {
  label?: string;
  text: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary?: string;
  highlights?: ExperienceHighlight[];
  stack: string[];
}

export interface ProjectEntry {
  name: string;
  tagline: string;
  category: string;
  year: string;
  url: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: "Gabriel Gómez",
  fullName: "Gabriel David Gómez Piña",
  role: "Ingeniero en Informática · Desarrollador Fullstack, Frontend & Mobile",
  yearsExperience: "+5 años de experiencia",
  location: "Quilpué, Valparaíso, Chile",
  status: "Abierto a proyectos y colaboraciones",
  email: "gaabriel.gomezp@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabrielgomezp",
  github: "https://github.com/ggabrielgp",
  avatar: "/avatar.webp",
  heroSummary:
    "Construyo productos digitales en web, mobile y backend con React, React Native, Next.js, TypeScript y Node.js.",
  aboutParagraphs: [
    "Soy Ingeniero en Informática con más de 5 años construyendo productos digitales en web, mobile y backend. La experiencia en equipos de producto y proyectos propios me ha formado un enfoque práctico: entender bien el problema antes de escribir código, cuidar la experiencia de usuario y entregar software mantenible y bien probado.",
    "Incorporo agentes de IA en mi flujo diario con criterio técnico, usándolos para acelerar la implementación y contrastar revisiones sin perder el control sobre la arquitectura ni la calidad final.",
  ],
  seoTitle:
    "Gabriel Gómez — Ingeniero en Informática | Fullstack, Frontend & Mobile",
  seoDescription:
    "Portafolio de Gabriel Gómez, Ingeniero en Informática con más de 5 años de experiencia en React, React Native, Next.js, TypeScript y Node.js.",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: PROFILE.linkedin,
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: PROFILE.github,
    icon: "github",
  },
  {
    label: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: "mail",
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Desarrollador Frontend & Mobile",
    company: "Starken",
    period: "Abril 2024 – Actualidad",
    current: true,
    highlights: [
      {
        label: "Web Frontend",
        text: "Desarrollo y evolución del portal web a partir de diseños en Figma: flujos de envíos online, pasarelas de pago (Fintoc, Webpay y Etpay), cotizador, mapas interactivos, perfil de usuario y editor visual CMS, colaborando con API Gateway, microservicios Node.js/NestJS y SQL Server.",
      },
      {
        label: "Mobile — App para Transportistas",
        text: "Desarrollo en paralelo de una nueva aplicación móvil operativa con autenticación y almacenamiento cifrado, gestión de rutas de entrega, mapas, geolocalización e integración con APIs REST y SimpliRoute, respaldada por pruebas unitarias y de integración con MSW, Jest y React Native Testing Library.",
      },
    ],
    stack: [
      "React",
      "React Native",
      "Expo SDK 58",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Ant Design",
      "Node.js / NestJS",
      "SQL Server",
      "Jest & MSW",
    ],
  },
  {
    role: "Analista / Desarrollador Fullstack",
    company: "Kabeli (Cliente: Itaú)",
    period: "Julio 2023 – Diciembre 2023",
    summary:
      "Participación en proyectos de marcaje digital con Google Analytics 4. Desarrollo y mantención de funcionalidades en Modyo, automatización de marcas, documentación técnica y despliegues a QA y Producción.",
    stack: ["Modyo", "Liquid", "JavaScript", "Google Analytics 4"],
  },
  {
    role: "Desarrollador Fullstack",
    company: "Consultora Tecnológica Aligare",
    period: "Febrero 2022 – Febrero 2023",
    summary:
      "Desarrollo frontend y fullstack bajo metodologías ágiles en proyectos para clientes como Nueva Más Vida, Saesa, Blue Express, INE y Claro. Construcción, mantención y mejora continua de aplicaciones web, microservicios y visualización de datos.",
    stack: [
      "React",
      "Angular",
      "Node.js",
      "Express",
      "Sequelize",
      "PostgreSQL",
      "SASS",
    ],
  },
  {
    role: "Desarrollador Frontend / Fullstack",
    company: "Ingeniería Wiseconn S.A.",
    period: "Noviembre 2020 – Enero 2022",
    summary:
      "Desarrollo de plataformas web para gestión documental, versionado de documentos, monitoreo de información y automatización de procesos internos. Participación en proyecto de gestión de campos y control de riego automatizado a gran escala.",
    stack: ["React", "Angular", "Node.js", "AWS"],
  },
  {
    role: "Desarrollador Fullstack (Prácticas)",
    company: "Masterkey S.A.",
    period: "2018 – 2019",
    summary:
      "Desarrollo y mantención frontend y backend de sistemas clínicos para el área de salud: integración IMED, módulo de ficha materna y sistema de gestión de citas médicas.",
    stack: ["Frontend", "Backend", "Sistemas Clínicos", "IMED"],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    name: "SocraDent",
    tagline: "Chatbot educativo socrático con RAG para Odontología",
    category: "Consultoría · Estudio Universitario",
    year: "2026",
    url: "https://chat.socradent.cl/",
    description:
      "Diseño end-to-end, desarrollo fullstack y despliegue productivo en VPS para un estudio universitario de Odontología enfocado en aprendizaje guiado con método socrático.",
    highlights: [
      "Arquitectura multi-subdominio: Dify autoalojado (RAG y Chatflow socrático), app de chat estudiantil y panel docente de aprobación con auditoría.",
      "Seguridad y operación: sesiones HttpOnly revocables con bcrypt, rate limiting, idempotencia de mensajes, Caddy 2 con TLS automático y CI/CD con GitHub Actions.",
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Prisma",
      "PostgreSQL 16",
      "Dify (RAG)",
      "Docker",
      "Caddy 2",
      "GitHub Actions",
    ],
  },
  {
    name: "Zach Servicios",
    tagline: "Sitio corporativo y panel administrativo autogestionable",
    category: "Consultoría · Fullstack",
    year: "2026",
    url: "https://www.zachservicios.com/",
    description:
      "Construcción colaborativa del sitio corporativo público (servicios, equipos, proyectos, testimonios y contacto) junto a un panel de administración privado con mantenedores completos.",
    highlights: [
      "Gestión autónoma de contenido mediante panel privado con autenticación por sesión cifrada.",
      "Modelado de datos con Prisma, validación estricta con Zod, contenedorización con Docker y manual de administrador.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Prisma",
      "Turso / libSQL",
      "Zod",
      "iron-session",
      "Docker",
    ],
  },
  {
    name: "Gastos Controlados",
    tagline: "Finanzas personales privacy-first con Gmail API",
    category: "Proyecto personal",
    year: "2026",
    url: "https://www.gastoscontrolados.cl/",
    description:
      "Aplicación web de control de gastos personales integrada con Gmail (OAuth 2.0 solo lectura) que procesa comprobantes bancarios de Banco de Chile en tiempo de ejecución sin persistir montos ni ingresos en servidor.",
    highlights: [
      "Dashboard analítico interactivo con Apache ECharts, gestión de ciclos financieros y reglas automáticas de categorización.",
      "Incluye correcciones manuales, modo demo sin conexión de cuenta y respaldo de pruebas automatizadas.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Node.js",
      "Turso / libSQL",
      "Gmail API (OAuth 2.0)",
      "Apache ECharts",
      "Vercel",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend & Mobile",
    items: [
      "React",
      "React Native",
      "Expo (SDK 58, Router, EAS)",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit / RTK Query",
      "Tailwind CSS",
      "SASS / LESS",
      "Ant Design",
      "Gluestack UI",
      "Vite",
    ],
  },
  {
    title: "Backend & Datos",
    items: [
      "Node.js",
      "NestJS",
      "Prisma ORM",
      "Sequelize",
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "Turso / libSQL",
      "SQLite",
      "APIs REST",
      "Microservicios",
      "Zod",
    ],
  },
  {
    title: "Infraestructura, Cloud & Calidad",
    items: [
      "Docker",
      "Docker Compose",
      "Caddy (TLS)",
      "GitHub Actions (CI/CD)",
      "Vercel",
      "AWS (API Gateway, Amplify, CloudWatch, SQS)",
      "Git",
      "Jest",
      "Testing Library",
      "MSW",
    ],
  },
];

export const AI_ENGINEERING = {
  title: "Ingeniería Asistida por IA y Orquestación de Agentes",
  items: [
    "Orquestación multi-agente (coordinador y subagentes de exploración, implementación y verificación)",
    "Descomposición en tareas acotadas por especificación y superficies de edición controladas",
    "Gestión de contexto y memoria persistente entre sesiones",
    "Revisión técnica independiente multi-criterio (riesgo, resiliencia, legibilidad y confiabilidad)",
    "Desarrollo guiado por pruebas (TDD) y entregas incrementales con control humano",
    "Dify (RAG y Chatflows socráticos)",
  ],
} as const;

export const EDUCATION = {
  degree: "Ingeniería en Informática",
  institution: "Duoc UC, Sede Viña del Mar",
  period: "2016 – 2020",
} as const;
