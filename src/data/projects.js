import aaPractices from '../../assets/images/aa_practices.svg'
import mhPractices from '../../assets/images/mh_practices.svg'
import modDinamicos from '../../assets/images/modelos_dinamicos.jpg'
import libros from '../../assets/images/libros_apilados.jpg'
import testGen from '../../assets/images/test-generator.svg'
import saveImage from '../../assets/images/save-image.png'
import tda from '../../assets/images/tda.png'
import agente from '../../assets/images/agente-reactivo.jpg'
import parchis from '../../assets/images/parchis.jpg'
import irgarten from '../../assets/images/irgarten.jpg'
import arch from '../../assets/images/arch.jpg'
import rutas from '../../assets/images/rutas.png'
import eco from '../../assets/images/eco.jpg'
import scdCluster from '../../assets/images/scd_concurrency_mpi.jpg'
import threePartition from '../../assets/images/three_partition_np.jpg'
import algorithmsPatterns from '../../assets/images/algorithms_patterns.svg'
import financeManager from '../../assets/images/cover_finance.webp'
import ddsi from '../../assets/images/ddsi.svg'
import pdfToMd from '../../assets/images/pdf_to_md.svg'
import personalSite from '../../assets/images/personal_site.svg'
import ansibleLab from '../../assets/images/ansible_infra_lab.svg'
import godotGraphics from '../../assets/images/godot_graphics.svg'
import oracleSql from '../../assets/images/oracle_sql.svg'
import softwareEngineering from '../../assets/images/software_engineering.svg'
import neetcode from '../../assets/images/neetcode.svg'
import earlyCourses from '../../assets/images/early_courses.svg'
import algorithmDesign from '../../assets/images/algorithm_design.svg'
import projectDefault from '../../assets/images/project-default.svg'
import asusTufA15 from '../../assets/images/asus_tuf_a15.png'
import gamingHeadset3d from '../../assets/images/gaming_headset_3d.png'
import pulevaHealth from '../../assets/images/cover_puleva.webp'
import murmurImg from '../../assets/images/murmur.svg'
import diffcheckerImg from '../../assets/images/diffchecker.svg'
import gittomdImg from '../../assets/images/gittomd.svg'
import agentDesktopImg from '../../assets/images/cover_agent_desktop.webp'
import podVanguardImg from '../../assets/images/pod_vanguard.svg'
import gitVanguardImg from '../../assets/images/git_vanguard.svg'

import agentopImg from '../../assets/images/cover_agentop.webp'
import interviewStudioImg from '../../assets/images/interview_studio.svg'
import germanSuiteImg from '../../assets/images/cover_german.webp'
import frenchSuiteImg from '../../assets/images/cover_french.webp'
import englishSuiteImg from '../../assets/images/cover_english_c1.webp'
import opencostStudyImg from '../../assets/images/opencost_gpu_sampling_study.svg'

import generated from './projects.generated.json'
import areas from './project-areas.json'

// Covers drawn by scripts/render-covers.mjs for repositories that have no card here and
// no image uploaded to GitHub. Eager, because the grid shows them all at once.
const covers = import.meta.glob('./project-images/*.svg', {
  query: '?url', import: 'default', eager: true,
})

export const projects = [
  {
    title: 'Puleva Health',
    desc: 'Propuesta ganadora del Hackathon UGR × Lactalis Puleva 2026. Plataforma web interactiva con renderizado 3D de monodosis en Three.js, simulación de fluidos lácteos, spot audiovisual de 67 segundos programado con Remotion y recorrido interactivo por las rutinas del consumidor.',
    tag: 'Three.js · React · Remotion',
    url: 'https://github.com/Ismael-Sallami/puleva-health',
    img: pulevaHealth,
    featured: true,
    short: 'Propuesta ganadora del hackathon UGR × Lactalis Puleva, hecha en equipo: una gama de salud en monodosis, contada con una web en 3D y un spot programado.',
    badge: '1.er premio',
    en: {
      title: 'Puleva Health',
      desc: 'Winning innovation proposal for the UGR × Lactalis Puleva 2026 Hackathon. Interactive web platform featuring Three.js 3D single-dose packaging, fluid simulation, a 67-second programmatic video spot built with Remotion, and an interactive daily routine walkthrough.',
      tag: 'Three.js · React · Remotion',
      short: 'Winning team proposal at the UGR × Lactalis Puleva hackathon: a range of single-dose health drinks, told through a 3D site and a video ad written in code.',
      badge: '1st prize',
    },
  },
  {
    title: 'Agent Desktop para Linux',
    desc: 'Entorno de escritorio Linux aislado para agentes de IA con pantalla privada Xephyr, sesión D-Bus restringida, motor propio de accesibilidad AT-SPI (snapshot, click, type, select, wait sobre GTK 3/4, Qt, Chrome y Electron), cursor de agente visible con etiquetas de intención, transferencia segura al usuario para 2FA/captchas y grabación en MP4. Disponible como skill, plugin de Claude Code y edición Pro en Agensi.',
    tag: 'Python · Linux · AI Agents',
    url: 'https://github.com/Ismael-Sallami/agent-desktop-linux-cursor',
    img: agentDesktopImg,
    featured: true,
    short: 'Un escritorio aparte para los agentes de IA. Abren programas, hacen clic y escriben sin tocar tu ratón, y te avisan cuando hace falta una persona.',
    en: {
      title: 'Agent Desktop for Linux',
      desc: 'Isolated Linux desktop environment for AI agents featuring a private Xephyr display, restricted D-Bus session, built-in AT-SPI accessibility engine (snapshot, click, type, select, wait across GTK 3/4, Qt, Chrome, and Electron), visible agent cursor with intent labels, user hand-off for 2FA/captchas, and MP4 session recording. Available as an agent skill, Claude Code plugin, and Pro edition on Agensi.',
      tag: 'Python · Linux · AI Agents',
      short: 'A separate desktop for AI agents. They open programs, click and type without touching your mouse, and call you when a person is needed.',
    },
  },
  {
    title: 'Personal Finance Manager',
    desc: 'Servicio de finanzas autoalojado: importa extractos de varios brókeres, calcula rentabilidad en aritmética decimal, agrega los informes y expone un bot de Telegram. FastAPI y PostgreSQL.',
    tag: 'Full-stack',
    url: 'https://github.com/Ismael-Sallami/personal-finance-manager',
    img: financeManager,
    featured: true,
    short: 'Todo tu dinero en un sitio y en tu propio servidor: cuentas, gastos e inversiones de varios brókeres, con un bot de Telegram.',
    en: {
      title: 'Personal Finance Manager',
      desc: 'Self-hosted finance service: imports statements from several brokers, computes returns in decimal arithmetic, aggregates the reports and exposes a Telegram bot. FastAPI and PostgreSQL.',
      tag: 'Full-stack',
      short: 'All your money in one place, on your own server: accounts, spending and investments from several brokers, with a Telegram bot.',
    },
  },
  {
    title: 'Optimización de carteras',
    desc: 'Dieciséis algoritmos de optimización sobre el mismo problema de cartera, del greedy y la búsqueda local al enfriamiento simulado, genéticos, meméticos y evolución diferencial. Cada uno se mide con repeticiones y desviación típica, no con una sola ejecución.',
    tag: 'Metaheurística',
    url: 'https://github.com/Ismael-Sallami/metaheuristics',
    img: mhPractices,
    featured: true,
    short: 'Dieciséis algoritmos compiten por repartir la misma cartera. Cada uno se mide con varias repeticiones, no con su mejor día.',
    en: {
      title: 'Portfolio optimisation',
      desc: 'Sixteen optimisation algorithms on one portfolio problem, from greedy and local search to simulated annealing, genetic, memetic and differential evolution. Each is measured over repeated runs with a standard deviation, not a single run.',
      tag: 'Metaheuristics',
      short: 'Sixteen algorithms compete to split the same portfolio. Each is measured over repeated runs, not on its best day.',
    },
  },
  {
    title: 'English C1 Suite',
    desc: 'Simulador de examen de inglés C1 para Trinity ISE Digital y Aptis ESOL, en el navegador y sin registro. Proyecto independiente, no oficial.',
    tag: 'Web · Idiomas',
    url: 'https://github.com/Ismael-Sallami/english-c1-suite',
    img: englishSuiteImg,
    featured: true,
    short: 'Simulador del examen de inglés C1 con reloj, audios y corrección. Gratis y sin registro, desde el navegador.',
    en: {
      title: 'English C1 Suite',
      desc: 'A C1 English exam simulator for Trinity ISE Digital and Aptis ESOL, in the browser and with no sign-up. Independent, not official.',
      tag: 'Web · Languages',
      short: 'A C1 English exam simulator with a clock, audio and marking. Free and with no sign-up, in the browser.',
    },
  },
  {
    title: 'agentop · Monitor de agentes de IA',
    desc: 'Panel de terminal en Rust, al estilo de btop, para agentes de programación como Claude, Copilot o Codex: cuotas, ritmo de consumo y procesos en marcha con su CPU y memoria. Lee ficheros locales y no envía telemetría.',
    tag: 'Rust · TUI · AI Agents',
    url: 'https://github.com/Ismael-Sallami/agentop',
    img: agentopImg,
    en: {
      title: 'agentop · Monitor for AI agents',
      desc: 'A btop-style terminal dashboard in Rust for coding agents such as Claude, Copilot and Codex: quotas, usage pace and live processes with their CPU and memory. It reads local files and sends no telemetry.',
      tag: 'Rust · TUI · AI Agents',
    },
  },
  {
    title: 'ASUS TUF A15 · Despiece 3D e inventario Knolling',
    desc: 'Desmontaje interactivo en 3D del ASUS TUF Gaming A15 (FA507) construido con Three.js, React 18 y TypeScript. Descomposición paramétrica de 16 subsistemas modulares desde el chasis sellado (0%), pasando por la apertura mecánica por capas explicada en vivo (1–65%), hasta una cuadrícula ortonormalizada Knolling 4 × 4 (100%) con ficha técnica bajo cada pieza y explorador 3D de placa base con 8 bloques funcionales.',
    tag: '3D · WebGL · Three.js',
    url: 'https://github.com/Ismael-Sallami/asus-tuf-a15-3d',
    img: asusTufA15,
    en: {
      title: 'ASUS TUF A15 · 3D Teardown & Knolling Explorer',
      desc: 'Interactive 3D hardware teardown and knolling inventory for the ASUS TUF Gaming A15 (FA507) built with Three.js, React 18, and TypeScript. Decomposes 16 modular subsystems from a flush sealed chassis (0%), through layered mechanical extraction with live explanations (1–65%), into an orthonormalized 4 × 4 Knolling Grid (100%) with component explanations and an 8-block 3D Logic Board explorer.',
      tag: '3D · WebGL · Three.js',
    },
  },
  {
    title: 'Laboratorio de infraestructura con Ansible',
    desc: 'Aprovisionamiento de un laboratorio Rocky Linux: playbooks que crean usuarios y servidores web, Prometheus y Grafana midiéndolos, y un plan de JMeter que los somete a carga. Las claves no viven en el repositorio, las genera un script.',
    tag: 'DevOps · Ansible',
    url: 'https://github.com/Ismael-Sallami/ansible-infra-lab',
    img: ansibleLab,
    en: {
      title: 'Infrastructure lab with Ansible',
      desc: 'Provisioning of a small Rocky Linux lab: playbooks that create users and web servers, Prometheus and Grafana measuring them, and a JMeter plan that puts them under load. The keys do not live in the repository, a script generates them.',
      tag: 'DevOps · Ansible',
    },
  },
  {
    title: 'Muestreo de GPU en OpenCost · Estudio',
    desc: 'Estudio reproducible sobre cuánta información se pierde al resumir el uso de una GPU cada diez minutos, con series sintéticas y trazas públicas de inferencia de LLM. Hecho para una propuesta abierta de OpenCost.',
    tag: 'GPU · Python · Investigación',
    url: 'https://github.com/Ismael-Sallami/opencost-gpu-sampling-study',
    img: opencostStudyImg,
    en: {
      title: 'GPU sampling in OpenCost · Study',
      desc: 'A reproducible study of how much is lost when GPU usage is summarised every ten minutes, using synthetic series and public LLM inference traces. Made for an open OpenCost proposal.',
      tag: 'GPU · Python · Research',
    },
  },
  {
    title: 'Interview Studio · Entrevistas técnicas en local',
    desc: 'Simulador de entrevistas técnicas que corre en tu ordenador: problemas que se compilan y ejecutan en seis lenguajes, simulacros con reloj y un entrevistador opcional con voz, sin cuentas ni servidor externo.',
    tag: 'Python · TypeScript · IA',
    url: 'https://github.com/Ismael-Sallami/interview-studio',
    img: interviewStudioImg,
    en: {
      title: 'Interview Studio · Local technical interviews',
      desc: 'A technical interview simulator that runs on your own machine: problems compiled and executed in six languages, timed mock interviews and an optional voice interviewer, with no accounts and no external server.',
      tag: 'Python · TypeScript · AI',
    },
  },
  {
    title: 'PodVanguard · Centro de mando de contenedores y pods',
    desc: 'Panel de control web de alto rendimiento para la gestión y observabilidad de contenedores y pods en Linux. Supervisión en tiempo real de recursos por cgroups, topología de redes CNI, inspección de logs en streaming y control del ciclo de vida de servicios.',
    tag: 'Linux · Contenedores · Web',
    url: 'https://github.com/Ismael-Sallami/pod-vanguard',
    img: podVanguardImg,
    en: {
      title: 'PodVanguard · Container & Pod Command Center',
      desc: 'High-performance web command center for managing and observing Linux containers and pods. Real-time cgroups resource telemetry, CNI network topology inspection, live log streaming, and service lifecycle orchestration.',
      tag: 'Linux · Containers · Web',
    },
  },
  {
    title: 'GitVanguard · Controlador Git TUI en Rust',
    desc: 'Interfaz de terminal (TUI) de alto rendimiento escrita en Rust para flujos avanzados de Git en Linux: grafo DAG interactivo, Time Machine sobre el reflog con restauración instantánea de instantáneas, escudo pre-commit Sentinel Secret Shield por análisis de entropía y gestión paralela de Worktrees.',
    tag: 'Rust · Git · TUI',
    url: 'https://github.com/Ismael-Sallami/git-vanguard',
    img: gitVanguardImg,
    en: {
      title: 'GitVanguard · High-Performance Rust Git TUI',
      desc: 'High-performance terminal UI (TUI) written in Rust for advanced Git workflows on Linux: interactive commit DAG, reflog Time Machine with instant snapshot recovery, entropy-based Sentinel Secret Shield pre-commit scanner, and parallel Worktree management.',
      tag: 'Rust · Git · TUI',
    },
  },
  {
    title: 'AETHER NOVA PRO · Telemetría acústica 3D',
    desc: 'Inspección de ingeniería acústica en 3D de unos auriculares magnéticos planares de 90 mm. Modelado paramétrico de 7 estratos y 28 piezas, cinemática de despiece sincronizada con GSAP ScrollTrigger, propagación holográfica de frentes de onda en tiempo real, modos PBR/Wireframe/Rayos X y analizador FFT interactivo con Web Audio API.',
    tag: '3D · WebGL · Audio API',
    url: 'https://github.com/Ismael-Sallami/gaming-headset-3d',
    img: gamingHeadset3d,
    en: {
      title: 'AETHER NOVA PRO · 3D Acoustic Telemetry Lab',
      desc: 'Interactive 3D acoustic engineering lab for 90mm planar magnetic headphones. Parametric assembly with 7 strata and 28 decoupled components, cinematic scroll-linked explosion via GSAP ScrollTrigger, real-time holographic acoustic wavefront propagation, PBR/Wireframe/X-Ray inspection modes, and live Web Audio API FFT analyzer.',
      tag: '3D · WebGL · Audio API',
    },
  },
  {
    title: 'Murmur · Transcripción y notas Cornell con MCP',
    desc: 'Captura de audio resiliente en el aula con ingesta en streaming por chunks, transcripción acelerada con Whisper (Groq Cloud y local con CTranslate2 + Silero-VAD), síntesis estructurada de apuntes mediante LLMs y sincronización bidireccional por Model Context Protocol (MCP) hacia Obsidian, LaTeX y Notion. Seleccionado en XERJ Corpus Hub como corpus de referencia para agentes de programación.',
    tag: 'Python · Whisper · MCP',
    url: 'https://github.com/Ismael-Sallami/murmur',
    img: murmurImg,
    en: {
      title: 'Murmur · Lecture Transcription & Cornell Notes via MCP',
      desc: 'Resilient lecture audio capture with chunk streaming, accelerated Whisper transcription (Groq Cloud and local CTranslate2 + Silero-VAD), structured LLM Cornell note synthesis, and multi-channel Model Context Protocol (MCP) synchronization to Obsidian, LaTeX, and Notion. Selected for XERJ Corpus Hub as an AI reference corpus for coding agents.',
      tag: 'Python · Whisper · MCP',
    },
  },
  {
    title: 'Diffchecker · Comparador y fusión en navegador',
    desc: 'Herramienta de comparación de texto y fusión bloque a bloque que corre íntegramente en el navegador bajo el algoritmo de Myers. Cero dependencias externas y privacidad absoluta sin envío de datos al servidor.',
    tag: 'JavaScript · Algoritmos',
    url: 'https://github.com/Ismael-Sallami/diffchecker',
    img: diffcheckerImg,
    en: {
      title: 'Diffchecker · In-Browser Diff & Merge Tool',
      desc: 'Client-side text diff and block-by-block merge utility powered by the Myers difference algorithm. Zero dependencies and complete privacy with all operations executing locally on the browser engine.',
      tag: 'JavaScript · Algorithms',
    },
  },
  {
    title: 'gittomd · Repositorio a Markdown para contexto LLM',
    desc: 'Empaqueta repositorios completos de GitHub o directorios locales en un único archivo Markdown estructurado con árbol de ficheros y código fuente listo para alimentar ventanas de contexto de modelos de lenguaje. Disponible como CLI y herramienta web.',
    tag: 'CLI · Markdown · LLM',
    url: 'https://github.com/Ismael-Sallami/gittomd',
    img: gittomdImg,
    en: {
      title: 'gittomd · Repo-to-Markdown for LLM Context',
      desc: 'Packs full GitHub repositories or local directories into a single structured Markdown file with file tree and highlighted source code, optimized for LLM context windows. Available both as CLI and browser tool without external dependencies.',
      tag: 'CLI · Markdown · LLM',
    },
  },
  {
    title: 'Algorithms and Patterns',
    desc: 'Casi 200 implementaciones organizadas por patrón. Más de 140 son extractos de mi trabajo previo, cada uno con enlace al fichero y las líneas de las que sale; el resto están escritas para el repositorio y se verifican solas al compilar.',
    tag: 'Algoritmos · C++',
    url: 'https://github.com/Ismael-Sallami/algorithms-and-patterns',
    img: algorithmsPatterns,
    en: {
      title: 'Algorithms and Patterns',
      desc: 'Almost 200 implementations organised by pattern. Over 140 are extracts from my earlier work, each linking to the file and lines it came from; the rest were written for the repository and verify themselves when compiled.',
      tag: 'Algorithms · C++',
    },
  },
  {
    title: 'Concurrencia y sistemas distribuidos',
    desc: 'Programación concurrente y distribuida desde primitivas: semáforos, monitores, paso de mensajes con MPI y planificadores de tiempo real (~8.500 líneas de C++).',
    tag: 'C++ · MPI',
    url: 'https://github.com/Ismael-Sallami/concurrency-mpi',
    img: scdCluster,
    en: {
      title: 'Concurrency and distributed systems',
      desc: 'Concurrent and distributed programming from primitives: semaphores, monitors, MPI message passing and real-time schedulers (~8,500 lines of C++).',
      tag: 'C++ · MPI',
    },
  },
  {
    title: 'Parchís · IA con adversario',
    desc: 'Agente para un parchís de cuatro jugadores con dados, así que el árbol tiene nodos de azar. Minimax, minimax con límite de profundidad, cuatro variantes de poda alfa-beta con ordenación de movimientos y corte probabilístico, búsqueda de quietud y cinco funciones de evaluación comparadas entre sí.',
    tag: 'IA · C++',
    url: 'https://github.com/Ismael-Sallami/parchis-ai',
    img: parchis,
    en: {
      title: 'Parcheesi · Adversarial search',
      desc: 'An agent for a four-player dice game, so the tree has chance nodes. Minimax, depth-limited minimax, four alpha-beta variants with move ordering and probabilistic cutoff, quiescence search, and five evaluation functions played against each other.',
      tag: 'AI · C++',
    },
  },
  {
    title: 'Sistema de información sobre Oracle',
    desc: 'Esquema relacional en Oracle con la integridad dentro de la base de datos: disparadores para el estado derivado y la auditoría, procedimientos en el servidor y escrituras transaccionales que confirman o revierten como una unidad. Trabajo de un equipo de cinco, con un subsistema por persona.',
    tag: 'Oracle · SQL',
    url: 'https://github.com/Ismael-Sallami/oracle-dbms-project',
    img: ddsi,
    en: {
      title: 'Information system on Oracle',
      desc: 'Relational schema in Oracle with the integrity kept inside the database: triggers for derived state and auditing, server-side procedures, and transactional writes that commit or roll back as one unit. Built by a team of five, one subsystem each.',
      tag: 'Oracle · SQL',
    },
  },
  {
    title: 'pdf2md',
    desc: 'Conversor de PDF a Markdown por línea de órdenes. La extracción va en cascada: primero la capa de texto, luego el análisis de disposición y sólo al final OCR, que es órdenes de magnitud más lento y sobra en los documentos que no lo necesitan.',
    tag: 'Python · CLI',
    url: 'https://github.com/Ismael-Sallami/pdf2md',
    img: pdfToMd,
    en: {
      title: 'pdf2md',
      desc: 'A command-line PDF to Markdown converter. Extraction is layered: the text layer first, then layout analysis, and OCR only at the end, since it is orders of magnitude slower and wasted on documents that do not need it.',
      tag: 'Python · CLI',
    },
  },
  {
    title: 'Esta web',
    desc: 'El sitio que estás leyendo: Vite, React Router, Tailwind, framer-motion y una escena en three.js, con todo el contenido en español e inglés desde un único fichero de textos.',
    tag: 'React',
    url: 'https://github.com/Ismael-Sallami/Ismael-Sallami.github.io',
    img: personalSite,
    en: {
      title: 'This website',
      desc: 'The site you are reading: Vite, React Router, Tailwind, framer-motion and a three.js scene, with every string in Spanish and English from a single file.',
      tag: 'React',
    },
  },
  {
    title: 'Prácticas de aprendizaje automático',
    desc: 'Aprendizaje automático de principio a fin: comparación de clasificadores bajo validación cruzada, agrupamiento eligiendo el número de grupos y el radio de vecindad a partir de los datos, y redes neuronales con regularización sobre texto.',
    tag: 'Machine Learning',
    url: 'https://github.com/Ismael-Sallami/machine-learning-practices',
    img: aaPractices,
    en: {
      title: 'Machine learning practices',
      desc: 'Machine learning end to end: classifier comparison under cross-validation, clustering with the cluster count and neighbourhood radius chosen from the data, and regularised neural networks over text.',
      tag: 'Machine Learning',
    },
  },
  {
    title: '3-Partition · Demostración NP-completo',
    desc: 'Prueba formal en LaTeX (16 páginas) de la NP-completitud fuerte del problema 3-Partition, reproduciendo la cadena de reducción de Garey & Johnson.',
    tag: 'Complejidad',
    url: 'https://github.com/Ismael-Sallami/3-Partition-NP-Completeness',
    img: threePartition,
    en: {
      title: '3-Partition · NP-Completeness Proof',
      desc: 'A 16-page formal LaTeX proof of the strong NP-completeness of 3-Partition, reproducing Garey & Johnson\'s reduction chain.',
      tag: 'Complexity',
    },
  },
  {
    title: 'Blog del doble grado Informática + ADE',
    desc: 'Web con contenido y recursos del doble grado de Ingeniería Informática y Administración y Dirección de Empresas.',
    tag: 'Web',
    url: 'https://elblogdeismael.github.io/',
    img: libros,
    en: {
      title: 'Computer Science + Business Double Degree Blog',
      desc: 'Website with content and resources from the double degree in Computer Science and Business Administration.',
      tag: 'Web',
    },
  },
  {
    title: 'md2html · Test Generator',
    desc: 'Convierte preguntas escritas en Markdown en un test HTML que se corrige solo: baraja, califica y muestra la explicación de cada respuesta. El resultado es un único fichero que funciona sin servidor, y sus doce temas son los mismos que usa la versión web.',
    tag: 'Tooling',
    url: 'https://github.com/Ismael-Sallami/md2html',
    img: testGen,
    en: {
      title: 'md2html · Test Generator',
      desc: 'Turns questions written in Markdown into a self-marking HTML quiz: it shuffles them, marks them and shows an explanation per answer. The result is a single file that runs with no server, and its twelve themes are the ones the browser version uses.',
      tag: 'Tooling',
    },
  },
  {
    title: 'Media Manager',
    desc: 'Libera espacio en el móvil trasladando las fotos al ordenador y detecta las duplicadas por hash del contenido, no por nombre ni tamaño: al moverse entre dispositivos los nombres cambian y los bytes no. El archivo final se cifra con AES-256.',
    tag: 'App',
    url: 'https://github.com/Ismael-Sallami/media-manager',
    img: saveImage,
    en: {
      title: 'Media Manager',
      desc: 'Frees space on the phone by moving photos to the computer, and finds duplicates by hashing contents rather than comparing names or sizes: names change when files move between devices and the bytes do not. The resulting archive is encrypted with AES-256.',
      tag: 'App',
    },
  },
  {
    title: 'TDA · Tratamiento de Imagen',
    desc: 'Un tipo abstracto de dato para imágenes con la memoria gestionada a mano: matriz de punteros sobre un bloque contiguo, regla de tres para que copiar no acabe en doble liberación, y las operaciones construidas encima.',
    tag: 'C++',
    url: 'https://github.com/Ismael-Sallami/image-adt',
    img: tda,
    en: {
      title: 'ADT · Image Processing',
      desc: 'An image abstract data type with the memory managed by hand: a pointer array over one contiguous block, the rule of three so copying does not end in a double free, and the operations built on top.',
      tag: 'C++',
    },
  },
  {
    title: 'Agentes reactivos y deliberativos',
    desc: 'Agentes que exploran un mapa que no conocen. Cuando no hay mapa sobre el que planificar actúan por reglas; cuando lo hay, planifican con Dijkstra sobre una rejilla con coste y estado compuesto, y con A* usando distancia Manhattan. La proyección del sensor al mapa global es lo que une las dos capas.',
    tag: 'IA · C++',
    url: 'https://github.com/Ismael-Sallami/rescue-agents',
    img: agente,
    en: {
      title: 'Reactive and Deliberative Agents',
      desc: 'Agents exploring a map they do not know. With no map to plan over they act on rules; once there is one they plan with Dijkstra over a weighted grid with composite state, and with A* using a Manhattan heuristic. Projecting the sensor reading onto the global map is what joins the two layers.',
      tag: 'AI · C++',
    },
  },
  {
    title: 'Irrgarten',
    desc: 'Juego de monstruos desarrollado en Java y Ruby como proyecto de POO.',
    tag: 'Java · Ruby',
    url: 'https://github.com/Ismael-Sallami/irrgarten',
    img: irgarten,
    en: {
      title: 'Irrgarten',
      desc: 'A monster game built in Java and Ruby as an OOP project.',
      tag: 'Java · Ruby',
    },
  },
  {
    title: 'Arch Linux · Dotfiles',
    desc: 'Mi escritorio de Arch: Hyprland sobre Wayland, Waybar, kitty y los scripts que llevan batería, brillo y volumen a las notificaciones. El árbol es un espejo de ~/.config, así que se instala con enlaces simbólicos y lo que corre es el fichero del repositorio.',
    tag: 'Linux',
    url: 'https://github.com/Ismael-Sallami/Arch_Configuration',
    img: arch,
    en: {
      title: 'Arch Linux · Dotfiles',
      desc: 'My Arch desktop: Hyprland on Wayland, Waybar, kitty and the scripts that put battery, brightness and volume into notifications. The tree mirrors ~/.config, so it installs as symlinks and the file that runs is the one in the repository.',
      tag: 'Linux',
    },
  },
  {
    title: 'Técnicas de diseño de algoritmos',
    desc: 'Diecinueve problemas resueltos con las cuatro técnicas clásicas: divide y vencerás, voraz, backtracking con ramificación y poda, y programación dinámica. Dos enunciados se repiten a propósito, resueltos primero de forma voraz y luego explorando, que es donde se ve cuándo el voraz se conforma demasiado pronto. Trabajo de un equipo de cinco.',
    tag: 'C++ · Algoritmia',
    url: 'https://github.com/Ismael-Sallami/algorithm-design-techniques',
    img: algorithmDesign,
    en: {
      title: 'Algorithm design techniques',
      desc: 'Nineteen problems solved with the four classic techniques: divide and conquer, greedy, backtracking with branch and bound, and dynamic programming. Two statements are set twice on purpose, solved greedily and then by search, which is where you see the greedy answer settling too early. Team of five.',
      tag: 'C++ · Algorithms',
    },
  },
  {
    title: 'Air Lines Project',
    desc: 'Contenedores escritos a mano en C++ sobre un dominio de rutas aéreas: un almacén ordenado por clave, iteradores bidireccionales, semántica de copia profunda y lectura y escritura de imágenes PPM y PGM en binario.',
    tag: 'C++',
    url: 'https://github.com/Ismael-Sallami/airline-routes-adt',
    img: rutas,
    en: {
      title: 'Air Lines Project',
      desc: 'Hand-written C++ containers over an air routes domain: a key-ordered store, bidirectional iterators, deep copy semantics, and binary PPM and PGM image reading and writing.',
      tag: 'C++',
    },
  },
  {
    title: 'Modelo Econométrico · Obesidad',
    desc: 'Modelo econométrico sobre series reales, con las pruebas de las que dependen los coeficientes: normalidad de los residuos, heterocedasticidad, multicolinealidad y autocorrelación. Sin ellas los errores estándar no significan nada. Trabajo de un equipo de tres.',
    tag: 'Econometría',
    url: 'https://github.com/Ismael-Sallami/econometric-model',
    img: eco,
    en: {
      title: 'Econometric Model · Obesity',
      desc: 'An econometric model on real series, with the tests its coefficients depend on: residual normality, heteroskedasticity, multicollinearity and autocorrelation. Without them the standard errors mean nothing. Written by a team of three.',
      tag: 'Econometrics',
    },
  },
  {
    title: 'Modelos Complejos y Dinámicos',
    desc: 'Seminario sobre modelos complejos y dinámicos. Trabajo en grupo: el repositorio está en la cuenta de un compañero y 29 de sus 35 commits son míos.',
    tag: 'Modelos',
    url: 'https://github.com/Leonin04/ModelosComplejosModelosDinamicos',
    img: modDinamicos,
    en: {
      title: 'Complex and Dynamic Models',
      desc: 'Seminar on complex and dynamic models. Group work: the repository lives under a teammate\'s account and 29 of its 35 commits are mine.',
      tag: 'Models',
    },
  },
  {
    title: 'Informática gráfica en Godot',
    desc: 'Sesenta y siete ejercicios de gráficos: mallas por revolución y extrusión, modelos jerárquicos, iluminación, animación paramétrica e intersección rayo-esfera. Cuarenta y siete estaban dentro del documento LaTeX de la asignatura; un extractor los saca a ficheros que ya se pueden ejecutar.',
    tag: 'Gráficos · GDScript',
    url: 'https://github.com/Ismael-Sallami/godot-graphics-exercises',
    img: godotGraphics,
    en: {
      title: 'Computer graphics in Godot',
      desc: 'Sixty-seven graphics exercises: meshes by revolution and extrusion, hierarchical models, lighting, parametric animation and ray-sphere intersection. Forty-seven of them lived inside the LaTeX write-up; an extractor pulls them into files that can actually be run.',
      tag: 'Graphics · GDScript',
    },
  },
  {
    title: 'Ejercicios de SQL sobre Oracle',
    desc: 'Base de datos de una liga de baloncesto: esquema, datos y veinte consultas, más el temario entero extraído de los apuntes en Markdown. El CI levanta un Oracle de verdad y las ejecuta, porque parsear una consulta no demuestra que la base de datos la acepte.',
    tag: 'Oracle · SQL',
    url: 'https://github.com/Ismael-Sallami/oracle-sql-exercises',
    img: oracleSql,
    en: {
      title: 'SQL exercises on Oracle',
      desc: 'A basketball league database: schema, seed data and twenty queries, plus the whole syllabus extracted from the Markdown notes. The CI starts a real Oracle and runs them, because parsing a query does not prove the database accepts it.',
      tag: 'Oracle · SQL',
    },
  },
  {
    title: 'Especificación de un sistema de gestión turística',
    desc: 'Requisitos, actores, casos de uso, diagrama de paquetes y glosario de una plataforma de gestión turística, en LaTeX y a cuatro manos. El CI compila los siete informes y publica los PDF.',
    tag: 'Ingeniería del software',
    url: 'https://github.com/Ismael-Sallami/software-engineering-practices',
    img: softwareEngineering,
    en: {
      title: 'Specification of a tourism management system',
      desc: 'Requirements, actors, use cases, package diagram and glossary of a tourism management platform, in LaTeX and written by a team of four. The CI compiles the seven reports and publishes the PDFs.',
      tag: 'Software engineering',
    },
  },
  {
    title: 'NeetCode · problemas resueltos',
    desc: 'Mis soluciones a los problemas de NeetCode, agrupadas por patrón. Es el cuaderno de práctica del que salieron después las implementaciones de referencia del catálogo.',
    tag: 'Algoritmos · C++',
    url: 'https://github.com/Ismael-Sallami/neetcode-submissions',
    img: neetcode,
    en: {
      title: 'NeetCode submissions',
      desc: 'My solutions to the NeetCode problems, grouped by pattern. It is the practice notebook the reference implementations of the catalogue came out of.',
      tag: 'Algorithms · C++',
    },
  },
  {
    title: 'Cursos de 2024',
    desc: 'Apuntes y ejercicios de los cursos que hice por mi cuenta en 2024: desarrollo web, introducción al aprendizaje automático y Python, con el código de las prácticas y los certificados.',
    tag: 'Formación',
    url: 'https://github.com/Ismael-Sallami/early-courses',
    img: earlyCourses,
    en: {
      title: 'Courses from 2024',
      desc: 'Notes and exercises from the online courses I took on my own in 2024: web development, an introduction to machine learning and Python, with the practice code and the certificates.',
      tag: 'Learning',
    },
  },
  {
    title: 'German Suite',
    desc: 'Alemán de cero a B1 con vídeos, gramática, tarjetas de repaso espaciado y simulacros con el formato del Goethe-Zertifikat. Gratis y sin registro.',
    tag: 'Web · Idiomas',
    url: 'https://github.com/Ismael-Sallami/german-suite',
    img: germanSuiteImg,
    en: {
      title: 'German Suite',
      desc: 'German from zero to B1 with videos, grammar, spaced repetition cards and mock exams in the Goethe-Zertifikat format. Free, with no sign-up.',
      tag: 'Web · Languages',
    },
  },
  {
    title: 'French Suite',
    desc: 'Francés de cero a B1 con vídeos, gramática, tarjetas de repaso espaciado y simulacros con el formato del DELF. Gratis y sin registro.',
    tag: 'Web · Idiomas',
    url: 'https://github.com/Ismael-Sallami/french-suite',
    img: frenchSuiteImg,
    en: {
      title: 'French Suite',
      desc: 'French from zero to B1 with videos, grammar, spaced repetition cards and mock exams in the DELF format. Free, with no sign-up.',
      tag: 'Web · Languages',
    },
  },
]

// Returns the project view for the active language (falls back to ES fields).
export function localizeProject(p, lang) {
  if (lang === 'en' && p.en) {
    return { ...p, ...p.en }
  }
  return p
}

// --- the generated half ------------------------------------------------------------
//
// scripts/sync-projects.mjs writes projects.generated.json and one README per
// repository. The cards above stay the source of truth for anything written by hand;
// the generated record only fills what they do not say, and carries the slug that the
// /projects/:slug route and the README file are named after.
//
// A repository that carries the `portfolio` topic and has no card here appears on its
// own, at the end, with whatever GitHub knows about it.

const keyOf = (url) => url.toLowerCase().replace(/\/+$/, '')

const generatedByUrl = new Map(generated.map((g) => [keyOf(g.url), g]))

// Turns "personal-finance-manager" into "Personal Finance Manager", for a repository
// whose README has no title to borrow.
const titleFromSlug = (slug) =>
  slug.replace(/[-_]+/g, ' ').replace(/\b\p{Ll}/gu, (c) => c.toUpperCase())

function buildRecognition(g, manualRec) {
  const auto = g?.recognition
  if (!auto && !manualRec) return null

  const source = manualRec?.source ?? auto?.source ?? 'XERJ Corpus Hub'
  const files = manualRec?.files ?? auto?.files ?? 12
  const lines = manualRec?.lines ?? auto?.lines ?? 1193
  const languages = manualRec?.languages ?? auto?.languages ?? 'TypeScript & JavaScript'
  const license = manualRec?.license ?? auto?.license ?? 'MIT'
  const commit = manualRec?.commit ?? auto?.commit ?? null
  const commitUrl = manualRec?.commitUrl ?? auto?.commitUrl ?? null
  const corpusSlug = manualRec?.corpusSlug ?? auto?.corpusSlug ?? (g?.slug ? `ismael-sallami--${g.slug}` : null)
  const corpusUrl = manualRec?.corpusUrl ?? auto?.corpusUrl ?? (corpusSlug ? `https://hub.xerj.org/corpus/${corpusSlug}` : null)
  const url = manualRec?.url ?? auto?.url ?? 'https://hub.xerj.org/contributors/Ismael-Sallami'
  const badgeUrl = manualRec?.badgeUrl ?? auto?.badgeUrl ?? 'https://hub.xerj.org/contributors/Ismael-Sallami/badge.svg'
  const summary = auto?.commitSummary
    ? auto.commitSummary.replace(/^feat:\s*/i, '').replace(/…$/, '').trim()
    : null

  const autoDescEs = summary
    ? `Implementación seleccionada como corpus de referencia de IA para agentes de código: ${summary} (${files} ficheros, ~${lines.toLocaleString('es-ES')} líneas en ${languages}).`
    : `Implementación seleccionada en ${source} como corpus de referencia de IA para agentes de programación (${files} ficheros, ~${lines.toLocaleString('es-ES')} líneas en ${languages}).`

  const autoDescEn = summary
    ? `Implementation selected as an AI reference corpus for coding agents (${files} files, ~${lines.toLocaleString('en-US')} lines in ${languages}).`
    : `Implementation selected in ${source} as a reference corpus for AI coding agents (${files} files, ~${lines.toLocaleString('en-US')} lines in ${languages}).`

  return {
    id: `${source.toLowerCase().replace(/\s+/g, '-')}:${g?.slug ?? manualRec?.commit ?? 'repo'}`,
    source,
    role: manualRec?.role ?? auto?.role ?? 'Corpus Hub Contributor',
    project: g?.name ?? manualRec?.project ?? 'murmur',
    fullName: g?.fullName ?? manualRec?.fullName ?? 'Ismael-Sallami/murmur',
    badge: manualRec?.badge ?? `Indexado en ${source}`,
    badgeEn: manualRec?.badgeEn ?? `Indexed in ${source}`,
    title: manualRec?.title ?? `Contribuidor seleccionado · ${source}`,
    titleEn: manualRec?.titleEn ?? `Selected Contributor · ${source}`,
    desc: manualRec?.desc ?? autoDescEs,
    descEn: manualRec?.descEn ?? autoDescEn,
    stats: manualRec?.stats ?? `${files} ficheros · ~${lines.toLocaleString('es-ES')} líneas en ${languages} · Licencia ${license}`,
    statsEn: manualRec?.statsEn ?? `${files} files · ~${lines.toLocaleString('en-US')} lines in ${languages} · ${license} License`,
    languages,
    files,
    lines,
    license,
    date: manualRec?.date ?? auto?.date ?? g?.pushedAt ?? null,
    url,
    badgeUrl,
    commit,
    commitUrl,
    corpusSlug,
    corpusUrl,
  }
}

// The address set as the repository's website on GitHub. This site has one too, and a
// demo button leading to the page it sits on would be silly.
const demoOf = (g) => (g?.homepage && g.slug !== 'ismael-sallami.github.io' ? g.homepage : null)

function fromGenerated(g) {
  const recognition = buildRecognition(g, null)
  return {
    title: g.headline || titleFromSlug(g.name),
    desc: g.description ?? '',
    tag: g.language ?? g.topics[0] ?? 'Código',
    url: g.url,
    // In order: an image uploaded to the repository under Settings, Social preview;
    // then one drawn for it; then the plain placeholder. The first is linked straight
    // from GitHub's CDN rather than committed, since they run to about 600 KB each.
    img: g.cover ?? covers[`./project-images/${g.slug}.svg`] ?? projectDefault,
    featured: false,
    slug: g.slug,
    hasReadme: g.hasReadme,
    language: g.language,
    pushedAt: g.pushedAt,
    topics: g.topics,
    demo: demoOf(g),
    ...(recognition ? { recognition } : {}),
    // The card text is GitHub's own description, which is written in English. Saying so
    // lets the page label it instead of passing it off as a translation.
    autoGenerated: true,
  }
}

// The hand-written value wins whenever there is one, so an empty string in a card never
// silently reopens the generated text.
const pick = (manual, fallback) => (manual === undefined || manual === '' ? fallback : manual)

export function mergeProjects() {
  const seen = new Set()
  const merged = []

  for (const p of projects) {
    const key = keyOf(p.url)
    seen.add(key)
    const g = generatedByUrl.get(key)
    const recognition = buildRecognition(g, p.recognition)
    merged.push({
      ...p,
      slug: g?.slug ?? null,
      hasReadme: g?.hasReadme ?? false,
      language: g?.language ?? null,
      pushedAt: g?.pushedAt ?? null,
      topics: g?.topics ?? [],
      demo: demoOf(g),
      desc: pick(p.desc, g?.description ?? ''),
      ...(recognition ? { recognition } : {}),
      autoGenerated: false,
    })
  }

  // Appended rather than merged in place, so the featured cards stay at the top.
  for (const g of generated) {
    if (!seen.has(keyOf(g.url))) merged.push(fromGenerated(g))
  }

  return merged
}

// The filter on /projects. Each repository is filed by hand in project-areas.json; one the
// sync brings in on its own lands in "tools" until somebody files it.
export const AREAS = ['ai', 'systems', 'web', 'algorithms', 'data', 'tools']

export function areaOf(p) {
  return areas[keyOf(p.url).split('/').pop()] ?? 'tools'
}

const allProjects = mergeProjects()

export function findProject(slug) {
  return allProjects.find((p) => p.slug === slug) ?? null
}

// Auto-collects every project that carries an open-source recognition (either synced
// automatically from XERJ Corpus Hub in projects.generated.json or declared in projects.js).
export function getRecognitions(lang = 'es') {
  return mergeProjects()
    .filter((p) => Boolean(p.recognition))
    .map((p) => {
      const r = p.recognition
      const isEn = lang === 'en'
      return {
        ...r,
        badge: isEn ? r.badgeEn : r.badge,
        title: isEn ? r.titleEn : r.title,
        desc: isEn ? r.descEn : r.desc,
        stats: isEn ? r.statsEn : r.stats,
      }
    })
}
