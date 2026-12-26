// Bilingual dictionary (ES default / EN). No external dependency.
// Hero title is stored as fragments so the italic accent spans are preserved.

export const dict = {
  es: {
    nav: { home: 'Inicio', projects: 'Proyectos', skills: 'Habilidades', certificates: 'Certificaciones', cv: 'CV', cvMenu: 'Elegir CV' },
    hero: {
      titleParts: [
        { t: 'Software ' },
        { t: 'de principio a fin', a: true },
        { t: ', con visión de ' },
        { t: 'negocio', a: true },
        { t: '.' },
      ],
      textPre: 'Soy ',
      name: 'Ismael Sallami Moreno',
      textPost:
        '. Estudio Informática y ADE en la UGR. Desarrollo aplicaciones, automatizo sistemas y trabajo con datos e IA. En 2026 hice Google Summer of Code con Mifos y ahora investigo el consumo energético de la IA en la Cátedra GPU Solutions.',
      contact: 'Contáctame',
      viewProjects: 'Ver proyectos',
      role: 'Informática y ADE',
      proyectsCount: 'Proyectos',
    },
    about: {
      kicker: 'Sobre mí',
      title: 'Dos carreras y una costumbre: buscar el mejor equilibrio.',
      p1: 'De la informática me interesa la parte que hace que las cosas funcionen: desplegar, medir y automatizar. Mi TFG estudia cómo servir modelos de lenguaje con menos energía sin perder velocidad.',
      p2: 'De ADE me llevo la otra mitad de la pregunta: cuánto cuesta y a quién le sirve. Me gusta trabajar en abierto, con código que otros puedan revisar, y por eso contribuyo a proyectos como Mifos.',
    },
    experience: {
      kicker: 'Trayectoria',
      title: 'Dónde he trabajado',
    },
    featured: {
      kicker: 'Trabajo seleccionado',
      title: 'Proyectos destacados',
      viewAll: 'Ver todos los proyectos',
    },
    skillsPreview: {
      kicker: 'Caja de herramientas',
      title: 'Con qué trabajo',
      viewAll: 'Ver todas las habilidades',
    },
    contact: {
      kicker: 'Hablemos',
      title: 'Escríbeme',
      text: '¿Tienes una duda, una propuesta o quieres reportar algo? Rellena el formulario y te responderé lo antes posible.',
      name: 'Tu nombre',
      email: 'Email',
      message: 'Mensaje',
      send: 'Enviar',
    },
    footer: { rights: 'Todos los derechos reservados.', terms: 'Términos', privacy: 'Privacidad' },
    projectsPage: {
      filterLabel: 'Filtrar por tema',
      areas: { all: 'Todos', ai: 'IA', systems: 'Sistemas', web: 'Web y 3D', algorithms: 'Algoritmos', data: 'Datos', tools: 'Herramientas' },
      showMore: 'Ver los {n} restantes',
      kicker: 'Portfolio',
      title: 'Mis trabajos',
      intro:
        'Lo que he construido, con lo que hay dentro de cada repositorio en lugar de la asignatura en la que salió: algoritmos y estructuras de datos, concurrencia, agentes de búsqueda, optimización, bases de datos y un servicio de finanzas en funcionamiento.',
    },
    contributions: {
      title: 'Contribuciones a proyectos abiertos',
      intro:
        'Proyectos de otras personas a los que he aportado código. No son repositorios míos, así que van aparte: cada enlace abre la lista de commits del proyecto original filtrada por mi autoría, que es la parte comprobable.',
      commit: 'commit',
      commits: 'commits',
      pr: 'PR',
      prs: 'PRs',
    },
    xerjRecognition: {
      kicker: 'Reconocimiento Open Source',
      title: 'Indexado en XERJ Corpus Hub',
      intro:
        'XERJ es un motor de búsqueda open-source nativo de IA para agentes de código. Su Corpus Hub público indexa implementaciones de referencia que los agentes consultan y reutilizan como ejemplos probados al enfrentarse a problemas de desarrollo.',
      cta: 'Ver perfil en XERJ Hub',
      detail:
        'Seleccionado el desarrollo de animaciones de scroll parallax y pipeline dinámico en el estudio web del repositorio murmur, como ejemplo de referencia para agentes de programación.',
      stats: '12 ficheros · ~1.200 líneas en TypeScript y JavaScript · Licencia MIT',
      selectedCommit: 'Commit seleccionado',
      verifiedContributor: 'Contribuidor verificado en XERJ Corpus Hub',
    },
    skillsPage: {
      kicker: 'Stack',
      title: 'Habilidades',
      intro:
        'Los lenguajes y herramientas que uso en mis proyectos, en las prácticas y en la carrera.',
      note:
        'Son {n}, agrupadas por tipo y sin puntuarme a mí mismo. En la página de proyectos se ve cómo las uso.',
    },
    certificatesPage: {
      kicker: 'Documentos',
      title: 'Certificaciones',
      intro: 'Títulos, premios y prácticas. Pulsa en cualquiera para verlo en grande o descárgalo en PDF.',
      download: 'Descargar',
      viewFull: 'Ver en detalle',
      openPdf: 'Abrir PDF original',
      close: 'Cerrar vista previa',
    },
    project: {
      back: 'Volver a proyectos',
      viewCode: 'Ver el código',
      repository: 'Repositorio',
      updated: 'Última actividad',
      // Shown when the README is in the other language, so nobody thinks the page
      // failed to translate.
      readmeOther: 'Este texto viene del repositorio y está en inglés.',
      readmeMissing: 'Este repositorio todavía no tiene README.',
      readmeFailed: 'No se ha podido cargar el README.',
      notFound: 'No existe ningún proyecto con esa dirección.',
      openOnGithub: 'Ábrelo en GitHub',
    },
    cv: {
      menuTitle: 'Crear uno a medida',
      menuNote: 'Eliges qué entra y lo exportas',
      kicker: 'Currículum',
      title: 'Monta el tuyo',
      intro:
        'Todo lo que hay en esta web, disponible para armar un CV. Sale todo marcado; quita lo que no venga a cuento para lo que estés buscando.',
      include: 'Qué incluir',
      preview: 'Vista previa',
      all: 'Todo',
      none: 'Nada',
      export: 'Exportar a PDF',
      exportNote:
        'Se abre el diálogo de impresión. Elige «Guardar como PDF», márgenes predeterminados y desactiva cabeceras y pies.',
      pages: 'páginas',
      page: 'página',
      approx: 'aprox.',
      language: 'Idioma del CV',
      paper: 'Papel',
      empty: 'No has dejado nada marcado.',
      sections: {
        education: 'Formación',
        experience: 'Experiencia',
        projects: 'Proyectos',
        recognitions: 'Reconocimiento Open Source',
        contributions: 'Contribuciones',
        certifications: 'Certificaciones',
        skills: 'Habilidades',
      },
    },
    common: { viewProject: 'Ver proyecto', demo: 'Demo en vivo' },
  },

  en: {
    nav: { home: 'Home', projects: 'Projects', skills: 'Skills', certificates: 'Certifications', cv: 'CV', cvMenu: 'Choose a CV' },
    hero: {
      titleParts: [
        { t: 'Software ' },
        { t: 'from start to finish', a: true },
        { t: ', with an eye for ' },
        { t: 'business', a: true },
        { t: '.' },
      ],
      textPre: "I'm ",
      name: 'Ismael Sallami Moreno',
      textPost:
        ". I study Computer Science and Business at the University of Granada. I build applications, automate systems and work with data and AI. In 2026 I did Google Summer of Code with Mifos, and I now research the energy use of AI at the GPU Solutions Chair.",
      contact: 'Contact me',
      viewProjects: 'View projects',
      role: 'Computer Science and Business',
      proyectsCount: 'Projects',
    },
    about: {
      kicker: 'About me',
      title: 'Two degrees, one habit: finding the best trade-off.',
      p1: 'What draws me to computer science is the part that makes things run: deploying, measuring and automating. My thesis looks at how to serve language models with less energy without losing speed.',
      p2: 'Business gives me the other half of the question: what it costs and who it helps. I like working in the open, with code other people can review, which is why I contribute to projects like Mifos.',
    },
    experience: {
      kicker: 'Track record',
      title: 'Where I have worked',
    },
    featured: {
      kicker: 'Selected work',
      title: 'Featured projects',
      viewAll: 'View all projects',
    },
    skillsPreview: {
      kicker: 'Toolbox',
      title: 'What I work with',
      viewAll: 'View all skills',
    },
    contact: {
      kicker: "Let's talk",
      title: 'Write to me',
      text: "Got a question, a proposal or something to report? Fill out the form and I'll reply as soon as possible.",
      name: 'Your name',
      email: 'Email',
      message: 'Message',
      send: 'Send',
    },
    footer: { rights: 'All rights reserved.', terms: 'Terms', privacy: 'Privacy' },
    projectsPage: {
      filterLabel: 'Filter by topic',
      areas: { all: 'All', ai: 'AI', systems: 'Systems', web: 'Web & 3D', algorithms: 'Algorithms', data: 'Data', tools: 'Tools' },
      showMore: 'Show the other {n}',
      kicker: 'Portfolio',
      title: 'My work',
      intro:
        'What I have built, described by what is inside each repository rather than the course it came out of: algorithms and data structures, concurrency, search agents, optimisation, databases and a finance service in use.',
    },
    contributions: {
      title: 'Contributions to open source',
      intro:
        "Other people's projects I have contributed code to. They are not my repositories, so they sit apart: each link opens the upstream commit list filtered to my commits, which is the checkable part.",
      commit: 'commit',
      commits: 'commits',
      pr: 'PR',
      prs: 'PRs',
    },
    xerjRecognition: {
      kicker: 'Open Source Recognition',
      title: 'Indexed in XERJ Corpus Hub',
      intro:
        'XERJ is an open-source AI-native search engine for coding agents. Its public Corpus Hub indexes reference implementations that AI agents search and retrieve as worked examples when solving programming tasks.',
      cta: 'View profile on XERJ Hub',
      detail:
        'Selected for the scroll parallax animations and dynamic pipeline implementation in the murmur web studio, serving as a worked reference example for AI coding agents.',
      stats: '12 files · ~1,200 lines in TypeScript & JavaScript · MIT License',
      selectedCommit: 'Selected commit',
      verifiedContributor: 'Verified contributor on XERJ Corpus Hub',
    },
    skillsPage: {
      kicker: 'Stack',
      title: 'Skills',
      intro:
        'The languages and tools I use in my projects, at work and in my degree.',
      note:
        'There are {n}, grouped by type, with no scores I gave myself. The projects page shows how I use them.',
    },
    certificatesPage: {
      kicker: 'Documents',
      title: 'Certifications',
      intro: 'Qualifications, awards and placements. Open any of them full size or download the PDF.',
      download: 'Download',
      viewFull: 'View full certificate',
      openPdf: 'Open original PDF',
      close: 'Close preview',
    },
    project: {
      back: 'Back to projects',
      viewCode: 'View the code',
      repository: 'Repository',
      updated: 'Last activity',
      readmeOther: 'This text comes from the repository and is in Spanish.',
      readmeMissing: 'This repository has no README yet.',
      readmeFailed: 'The README could not be loaded.',
      notFound: 'No project lives at that address.',
      openOnGithub: 'Open it on GitHub',
    },
    cv: {
      menuTitle: 'Build one to fit',
      menuNote: 'Pick what goes in, then export',
      kicker: 'Résumé',
      title: 'Build your own',
      intro:
        'Everything on this site, ready to assemble into a CV. It starts with everything ticked; take out whatever does not belong in the one you are sending.',
      include: 'What to include',
      preview: 'Preview',
      all: 'All',
      none: 'None',
      export: 'Export to PDF',
      exportNote:
        'This opens the print dialog. Choose "Save as PDF", keep the default margins and turn headers and footers off.',
      pages: 'pages',
      page: 'page',
      approx: 'about',
      language: 'CV language',
      paper: 'Paper',
      empty: 'Nothing is ticked.',
      sections: {
        education: 'Education',
        experience: 'Experience',
        projects: 'Projects',
        recognitions: 'Open Source Recognition',
        contributions: 'Contributions',
        certifications: 'Certifications',
        skills: 'Skills',
      },
    },
    common: { viewProject: 'View project', demo: 'Live demo' },
  },
}
