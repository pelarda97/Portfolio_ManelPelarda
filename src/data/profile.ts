// ── Shared profile data ──────────────────────────────────────────────────
// Single source of truth used by both the portfolio sections and the /cv page,
// so the CV always stays in sync with the site without duplicating content.

import type { Lang } from '../i18n';

const es = {
  name:        'Manel Pelarda',
  roleMain:    'Game Developer',
  roleAlt:     'Full-Stack Developer',
  heroDescription: 'Game Dev y Full-Stack autodidacta. Construyo aplicaciones web escalables y videojuegos con Unity. Calidad, pasión y mejora como principios.',
  cvDescription: 'Game Dev y Full-Stack Developer. Construyo aplicaciones web escalables y videojuegos con Unity. Calidad, pasión y mejora como principios.',
  email:       'pelardeveloper@gmail.com',
  linkedin:    'https://www.linkedin.com/in/manel-pelarda-011b263a4/',
  linkedinLabel: 'linkedin.com/in/manel-pelarda-011b263a4',
  github:      'https://github.com/pelarda97',
  githubLabel: 'github.com/pelarda97',
  // One entry per paragraph.
  bio: [
    'Antes de emprender mi camino hacia el código ya me fascinaba estar detrás de la pantalla. Desde que tengo uso de razón he sentido una curiosidad desmedida hacia las mecánicas de videojuegos y el funcionamiento de programas informáticos; no es difícil imaginar mi reacción eufórica al construir mis primeras mecánicas en proyectos personales. Disfruto jugando (y aprendiendo al jugar), leyendo sobre noticias de videojuegos y explorando de forma minuciosa los detalles de las nuevas tecnologías del mundo moderno. Construir, probar y validar es un flujo que me da energía, me reta y me ayuda a mejorar cada día. Un flujo en el que mi resiliencia (antes la llamaba testarudez) puede destacar.',
    'Cambiar de sector desde mi formación sanitaria supuso reinventarme, asumir riesgos (y mucho vértigo) y comprender que nunca es tarde para un cambio de vida a pesar de las dificultades del sector, ya que una de las armas más poderosas contra el miedo es la ilusión. Y en esa ilusión estoy basando mi aprendizaje, mis proyectos personales y mi certeza de que terminaré construyendo una carrera alineada con mi pasión en un sector que me ha acompañado toda la vida.',
    'A día de hoy busco dar mis primeros pasos dentro de un estudio o un equipo donde crecer, aportar y sumar desde el rol que sea necesario (ya sea en áreas técnicas, de desarrollo o más de soporte). Con disciplina, constancia, curiosidad, ganas de hacer las cosas bien y con cariño, sé que soy perfectamente capaz de ganarme mi sitio a base de trabajo y compromiso.',
  ],
  stats: [
    { value: '+12',  label: 'meses\nfreelance'         },
    { value: '2',    label: 'proyectos en\nproducción'  },
    { value: '5',    label: 'cursos\ncertificados'      },
    { value: '2',    label: 'proyectos en\ndesarrollo'   },
  ],
  interests: [
    { label: 'Game Dev',       color: 'text-neon-purple border-neon-purple/30 bg-neon-purple/10' },
    { label: 'IA & LLMs',     color: 'text-neon-cyan border-neon-cyan/30 bg-neon-cyan/10'       },
    { label: 'Ciberseguridad', color: 'text-neon-green border-neon-green/30 bg-neon-green/10'   },
    { label: 'Web Dev',        color: 'text-amber-400 border-amber-400/30 bg-amber-400/10'      },
  ],
  availability: {
    title:    'Disponible para oportunidades',
    subtitle: 'Remoto · Presencial · Abierto a reubicación',
  },
  // `level` (1–5) drives the dots shown next to each language.
  languages: [
    { name: 'Español', detail: 'Nativo',                  level: 5 },
    { name: 'Inglés',  detail: 'B2 certificado · fluido', level: 4 },
    { name: 'Catalán', detail: 'Conversacional',          level: 3 },
  ],
};

const en: typeof es = {
  ...es,
  heroDescription: 'Self-taught Game Dev and Full-Stack developer. I build scalable web applications and Unity games. Quality, passion and improvement as principles.',
  cvDescription: 'Game Dev and Full-Stack Developer. I build scalable web applications and Unity games. Quality, passion and improvement as principles.',
  bio: [
    "Before I set out on my path into code, I was already fascinated by what happens behind the screen. For as long as I can remember I've felt an overwhelming curiosity about game mechanics and how software works; it's not hard to imagine my euphoric reaction when I built my first mechanics in personal projects. I enjoy playing (and learning while I play), reading video game news, and digging meticulously into the details of the new technologies of the modern world. Building, testing and validating is a flow that gives me energy, challenges me and helps me improve every day. A flow where my resilience (I used to call it stubbornness) can really shine.",
    "Switching sectors from my healthcare background meant reinventing myself, taking risks (and feeling a lot of vertigo) and understanding that it's never too late for a life change despite the industry's difficulties, because one of the most powerful weapons against fear is enthusiasm. That enthusiasm is boosting my learning, my personal projects and my conviction that I will end up building a career aligned with my passion, in an industry that has been with me my whole life.",
    "Today I'm looking to take my first steps inside a studio or team where I can grow, contribute and add value from whichever role is needed (technical, development or more support-oriented). With discipline, perseverance, curiosity and care, I know I'm fully capable of earning my place through hard work and commitment.",
  ],
  stats: [
    { value: '+12', label: 'months\nfreelance'          },
    { value: '2',   label: 'projects in\nproduction'    },
    { value: '5',   label: 'certified\ncourses'         },
    { value: '2',   label: 'projects in\ndevelopment'   },
  ],
  interests: es.interests.map((i, n) => ({
    ...i,
    label: ['Game Dev', 'AI & LLMs', 'Cybersecurity', 'Web Dev'][n],
  })),
  availability: {
    title:    'Available for opportunities',
    subtitle: 'Remote · On-site · Open to relocation',
  },
  languages: [
    { name: 'Spanish', detail: 'Native',                    level: 5 },
    { name: 'English', detail: 'B2 certified · fluent',     level: 4 },
    { name: 'Catalan', detail: 'Conversational',            level: 3 },
  ],
};

export const getProfile = (lang: Lang) => (lang === 'en' ? en : es);

// ── Tech stack ────────────────────────────────────────────────────────────
// To add a new skill: just add an entry to the relevant category array.
export const techStack = [
  {
    id:    'frontend',
    label: 'Frontend',
    color: 'text-neon-cyan',
    icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>`,
    skills: [
      { name: 'HTML / CSS',   level: 4 },
      { name: 'JavaScript',   level: 4 },
      { name: 'TypeScript',   level: 4 },
      { name: 'React',        level: 4 },
      { name: 'Tailwind CSS', level: 4 },
      { name: 'React Router', level: 3 },
      { name: 'shadcn/ui',    level: 3 },
    ],
  },
  {
    id:    'backend',
    label: 'Backend',
    color: 'text-neon-green',
    icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2"/>
    </svg>`,
    skills: [
      { name: 'Node.js',      level: 3 },
      { name: 'Supabase',     level: 4 },
      { name: 'PostgreSQL',   level: 3 },
      { name: 'REST APIs',    level: 3 },
      { name: 'React Query',  level: 3 },
      { name: 'Vercel CI/CD', level: 3 },
    ],
  },
  {
    id:    'gamedev',
    label: 'Game Dev',
    color: 'text-neon-purple',
    icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>
    </svg>`,
    skills: [
      { name: 'Unity',              level: 4 },
      { name: 'C#',                 level: 4 },
      { name: 'ScriptableObjects',  level: 3 },
      { name: 'Unity UI Toolkit',   level: 3 },
      { name: 'Diseño de juego',    level: 4 },
    ],
  },
  {
    id:    'tools',
    label: 'Herramientas & IA',
    color: 'text-amber-400',
    icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>`,
    skills: [
      { name: 'Git / GitHub',    level: 4 },
      { name: 'VS Code',         level: 5 },
      { name: 'LLMs / IA',       level: 3 },
      { name: 'Prompt Engineering', level: 3 },
      { name: 'Ciberseguridad',  level: 2 },
      { name: 'Vite',            level: 3 },
    ],
  },
];

const enNames: Record<string, string> = {
  'Herramientas & IA': 'Tools & AI',
  'Diseño de juego':   'Game Design',
  'Ciberseguridad':    'Cybersecurity',
};

export const getTechStack = (lang: Lang) =>
  lang === 'es'
    ? techStack
    : techStack.map(cat => ({
        ...cat,
        label:  enNames[cat.label] ?? cat.label,
        skills: cat.skills.map(s => ({ ...s, name: enNames[s.name] ?? s.name })),
      }));
