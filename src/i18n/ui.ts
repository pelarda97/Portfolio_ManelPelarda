import type { Lang } from './index';

// UI strings for every component. Long-form profile text lives in data/profile.ts
// and per-entry content (projects / education) in src/content.
const es = {
  siteDescription: 'Desarrollador de videojuegos y Full-Stack — construyendo para la web y más allá.',
  switchLabel: 'Cambiar idioma a inglés',
  nav: {
    about: 'Sobre mí', projects: 'Proyectos', education: 'Formación', stack: 'Stack', contact: 'Contacto',
    main: 'Navegación principal', home: 'Inicio', openMenu: 'Abrir menú', mobileMenu: 'Menú móvil',
    cv: 'Descargar CV', cvAria: 'Descargar CV en PDF',
  },
  hero: {
    aria: 'Presentación', eyebrow: 'Disponible para proyectos', viewProjects: 'Ver Proyectos', scroll: 'Scroll',
  },
  about: {
    aria: 'Sobre mí', label: 'Sobre mí', title: 'Hola, soy Manel.', interests: 'Áreas de interés',
    emailAria: 'Enviar email a Manel', linkedinAria: 'Perfil de LinkedIn de Manel', githubAria: 'Perfil de GitHub de Manel',
    languages: 'Idiomas',
  },
  projects: {
    aria: 'Proyectos', label: 'Portfolio', title: 'Proyectos Personales',
    subtitle: 'De aplicaciones web de producción a experiencias jugables en el navegador.',
    filterAria: 'Filtrar proyectos', all: 'Todos', web: 'Web', games: 'Juegos',
    empty: 'No hay proyectos en esta categoría aún. ¡Vuelve pronto!',
    featured: '★ Destacado', repoAria: 'Repositorio GitHub de', demoOf: 'de',
  },
  education: {
    aria: 'Formación y educación', label: 'Trayectoria', title: 'Formación',
    subtitle: 'Aprendizaje continuo en desarrollo web y videojuegos.',
    present: 'Presente', program: 'Ver programa →',
    types: { degree: 'Grado', course: 'Curso', certification: 'Certificación', bootcamp: 'Bootcamp', 'self-taught': 'Autoaprendizaje' } as Record<string, string>,
  },
  stack: {
    aria: 'Stack técnico', label: 'Tecnologías', title: 'Stack Técnico',
    subtitle: 'Herramientas con las que construyo a diario — tanto en la web como en el juego.',
    level: (n: number) => `Nivel ${n} de 5`,
  },
  footer: {
    title: '¿Hablamos?', text: 'Abierto a oportunidades en Web Dev y Game Dev. Escríbeme y lo hablamos.', built: 'Hecho con',
  },
  cv: {
    print: 'Imprimir / Guardar como PDF', about: 'Sobre mí', projects: 'Proyectos', education: 'Formación',
    stack: 'Stack Técnico', languages: 'Idiomas',
  },
};

const en: typeof es = {
  siteDescription: 'Game Developer & Full-Stack Developer — building for the web and beyond.',
  switchLabel: 'Switch language to Spanish',
  nav: {
    about: 'About', projects: 'Projects', education: 'Education', stack: 'Stack', contact: 'Contact',
    main: 'Main navigation', home: 'Home', openMenu: 'Open menu', mobileMenu: 'Mobile menu',
    cv: 'Download CV', cvAria: 'Download CV as PDF',
  },
  hero: {
    aria: 'Introduction', eyebrow: 'Available for projects', viewProjects: 'View Projects', scroll: 'Scroll',
  },
  about: {
    aria: 'About me', label: 'About me', title: "Hi, I'm Manel.", interests: 'Areas of interest',
    emailAria: 'Send an email to Manel', linkedinAria: "Manel's LinkedIn profile", githubAria: "Manel's GitHub profile",
    languages: 'Languages',
  },
  projects: {
    aria: 'Projects', label: 'Portfolio', title: 'Personal Projects',
    subtitle: 'From production web apps to playable experiences in the browser.',
    filterAria: 'Filter projects', all: 'All', web: 'Web', games: 'Games',
    empty: 'No projects in this category yet. Check back soon!',
    featured: '★ Featured', repoAria: 'GitHub repository of', demoOf: 'of',
  },
  education: {
    aria: 'Education and training', label: 'Journey', title: 'Education',
    subtitle: 'Continuous learning in web and game development.',
    present: 'Present', program: 'View program →',
    types: { degree: 'Degree', course: 'Course', certification: 'Certification', bootcamp: 'Bootcamp', 'self-taught': 'Self-taught' },
  },
  stack: {
    aria: 'Tech stack', label: 'Technologies', title: 'Tech Stack',
    subtitle: 'Tools I build with every day — on the web and in games.',
    level: (n: number) => `Level ${n} of 5`,
  },
  footer: {
    title: "Let's talk", text: "Open to opportunities in Web Dev and Game Dev. Drop me a line and let's chat.", built: 'Built with',
  },
  cv: {
    print: 'Print / Save as PDF', about: 'About me', projects: 'Projects', education: 'Education',
    stack: 'Tech Stack', languages: 'Languages',
  },
};

export const ui = { es, en } satisfies Record<Lang, typeof es>;
