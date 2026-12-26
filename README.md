# Ismael Sallami Moreno · personal site

Source of <https://ismael-sallami.github.io>. Vite, React Router, Tailwind and
framer-motion, with a three.js background scene. Everything is bilingual from a
single dictionary.

## Running it

```bash
npm ci
npm run dev     # http://localhost:5173
npm run build   # into dist/
```

## Where the content lives

All of it is data, not markup. Editing these files is enough; no component needs
touching.

| File | Holds |
| --- | --- |
| `src/data/projects.js` | the 42 projects, with their Spanish and English copy |
| `src/data/contributions.js` | descriptions of the open source work; the numbers come from the API |
| `src/data/experience.json` | the roles in the Home timeline |
| `src/data/documents.js` | the titles of the CVs and certifications under `docs/` |
| `src/data/skills.json` | the 30 skills, grouped by what each one is |
| `src/i18n/strings.js` | every other string, in both languages |

A role with an empty end date is still open, which is what draws the hollow dot at
the end of the timeline. The roles overlap on purpose, so each one prints its own
date range. The Mifos figure is never typed as a number: the file holds `{prs} PRs`
and the repository it comes from, and the count is read out of
`contributions.generated.json` when the page renders, so it cannot disagree with the
contributions table.

How to add a project, a role, a skill or a CV is in [MAINTAINING.md](MAINTAINING.md).

The `featured` flag in `projects.js` picks what the front page shows. Five are set, at the top of the
array, after the Google Summer of Code card in `src/data/highlight.js`. `src/data/project-areas.json` files each repository under one of the filters
on the projects page.

## Figures quoted from other repositories

Some project descriptions quote a count that lives in another repository: the size
of the catalogue in `algorithms-and-patterns`, the page count of the 3-Partition
proof, my share of the commits in a teammate's repository.

`scripts/check-numbers.mjs` reads each of those out of what the owning repository
publishes and fails the build when the site no longer matches. The wording on the
site is deliberately rounded ("almost 200"), so the checks are ranges: the claim
stays true while the repository grows and only fails when the rounding itself goes
stale.

This is worth having because it already went wrong. The site said 183
implementations for months while the catalogue had reached 198, and it went
unnoticed because the repository's own GitHub description also still said 183, so
checking one against the other agreed and both were wrong.

```bash
npm run check:numbers        # needs gh, or GITHUB_TOKEN
```

## Contribution numbers

`src/data/contributions.generated.json` holds the merged pull request and commit
counts, written by `scripts/sync-contributions.mjs` from the GitHub API. A weekly
workflow runs it and commits the file when the numbers move, so they cannot go
stale by being forgotten. The descriptions stay hand-written in
`contributions.js`, and `contributions.exclude.json` lists what to leave out and
why.

The tables further down quote the same numbers, so the workflow regenerates the
README too. Both tables come out of the data files, so edit `projects.js` or
`contributions.js` and rerun rather than editing the tables by hand.

```bash
npm run sync:contributions   # needs gh, or GITHUB_TOKEN
npm run gen:readme           # rewrites the tables below
```

## Projects

### Featured

- **[Puleva Health](https://github.com/Ismael-Sallami/puleva-health)** — Three.js · React · Remotion. Propuesta ganadora del Hackathon UGR × Lactalis Puleva 2026. Plataforma web interactiva con renderizado 3D de monodosis en Three.js, simulación de fluidos lácteos, spot audiovisual de 67 segundos programado con Remotion y recorrido interactivo por las rutinas del consumidor.
- **[Agent Desktop para Linux](https://github.com/Ismael-Sallami/agent-desktop-linux-cursor)** — Python · Linux · AI Agents. Entorno de escritorio Linux aislado para agentes de IA con pantalla privada Xephyr, sesión D-Bus restringida, motor propio de accesibilidad AT-SPI (snapshot, click, type, select, wait sobre GTK 3/4, Qt, Chrome y Electron), cursor de agente visible con etiquetas de intención, transferencia segura al usuario para 2FA/captchas y grabación en MP4. Disponible como skill, plugin de Claude Code y edición Pro en Agensi.
- **[Personal Finance Manager](https://github.com/Ismael-Sallami/personal-finance-manager)** — Full-stack. Servicio de finanzas autoalojado: importa extractos de varios brókeres, calcula rentabilidad en aritmética decimal, agrega los informes y expone un bot de Telegram. FastAPI y PostgreSQL.
- **[Optimización de carteras](https://github.com/Ismael-Sallami/metaheuristics)** — Metaheurística. Dieciséis algoritmos de optimización sobre el mismo problema de cartera, del greedy y la búsqueda local al enfriamiento simulado, genéticos, meméticos y evolución diferencial. Cada uno se mide con repeticiones y desviación típica, no con una sola ejecución.
- **[English C1 Suite](https://github.com/Ismael-Sallami/english-c1-suite)** — Web · Idiomas. Simulador de examen de inglés C1 para Trinity ISE Digital y Aptis ESOL, en el navegador y sin registro. Proyecto independiente, no oficial.

### Everything else

- **[agentop · Monitor de agentes de IA](https://github.com/Ismael-Sallami/agentop)** — Rust · TUI · AI Agents
- **[ASUS TUF A15 · Despiece 3D e inventario Knolling](https://github.com/Ismael-Sallami/asus-tuf-a15-3d)** — 3D · WebGL · Three.js
- **[Laboratorio de infraestructura con Ansible](https://github.com/Ismael-Sallami/ansible-infra-lab)** — DevOps · Ansible
- **[Muestreo de GPU en OpenCost · Estudio](https://github.com/Ismael-Sallami/opencost-gpu-sampling-study)** — GPU · Python · Investigación
- **[Interview Studio · Entrevistas técnicas en local](https://github.com/Ismael-Sallami/interview-studio)** — Python · TypeScript · IA
- **[PodVanguard · Centro de mando de contenedores y pods](https://github.com/Ismael-Sallami/pod-vanguard)** — Linux · Contenedores · Web
- **[GitVanguard · Controlador Git TUI en Rust](https://github.com/Ismael-Sallami/git-vanguard)** — Rust · Git · TUI
- **[AETHER NOVA PRO · Telemetría acústica 3D](https://github.com/Ismael-Sallami/gaming-headset-3d)** — 3D · WebGL · Audio API
- **[Murmur · Transcripción y notas Cornell con MCP](https://github.com/Ismael-Sallami/murmur)** — Python · Whisper · MCP
- **[Diffchecker · Comparador y fusión en navegador](https://github.com/Ismael-Sallami/diffchecker)** — JavaScript · Algoritmos
- **[gittomd · Repositorio a Markdown para contexto LLM](https://github.com/Ismael-Sallami/gittomd)** — CLI · Markdown · LLM
- **[Algorithms and Patterns](https://github.com/Ismael-Sallami/algorithms-and-patterns)** — Algoritmos · C++
- **[Concurrencia y sistemas distribuidos](https://github.com/Ismael-Sallami/concurrency-mpi)** — C++ · MPI
- **[Parchís · IA con adversario](https://github.com/Ismael-Sallami/parchis-ai)** — IA · C++
- **[Sistema de información sobre Oracle](https://github.com/Ismael-Sallami/oracle-dbms-project)** — Oracle · SQL
- **[pdf2md](https://github.com/Ismael-Sallami/pdf2md)** — Python · CLI
- **[Esta web](https://github.com/Ismael-Sallami/Ismael-Sallami.github.io)** — React
- **[Prácticas de aprendizaje automático](https://github.com/Ismael-Sallami/machine-learning-practices)** — Machine Learning
- **[3-Partition · Demostración NP-completo](https://github.com/Ismael-Sallami/3-Partition-NP-Completeness)** — Complejidad
- **[Blog del doble grado Informática + ADE](https://elblogdeismael.github.io/)** — Web
- **[md2html · Test Generator](https://github.com/Ismael-Sallami/md2html)** — Tooling
- **[Media Manager](https://github.com/Ismael-Sallami/media-manager)** — App
- **[TDA · Tratamiento de Imagen](https://github.com/Ismael-Sallami/image-adt)** — C++
- **[Agentes reactivos y deliberativos](https://github.com/Ismael-Sallami/rescue-agents)** — IA · C++
- **[Irrgarten](https://github.com/Ismael-Sallami/irrgarten)** — Java · Ruby
- **[Arch Linux · Dotfiles](https://github.com/Ismael-Sallami/Arch_Configuration)** — Linux
- **[Técnicas de diseño de algoritmos](https://github.com/Ismael-Sallami/algorithm-design-techniques)** — C++ · Algoritmia
- **[Air Lines Project](https://github.com/Ismael-Sallami/airline-routes-adt)** — C++
- **[Modelo Econométrico · Obesidad](https://github.com/Ismael-Sallami/econometric-model)** — Econometría
- **[Modelos Complejos y Dinámicos](https://github.com/Leonin04/ModelosComplejosModelosDinamicos)** — Modelos
- **[Informática gráfica en Godot](https://github.com/Ismael-Sallami/godot-graphics-exercises)** — Gráficos · GDScript
- **[Ejercicios de SQL sobre Oracle](https://github.com/Ismael-Sallami/oracle-sql-exercises)** — Oracle · SQL
- **[Especificación de un sistema de gestión turística](https://github.com/Ismael-Sallami/software-engineering-practices)** — Ingeniería del software
- **[NeetCode · problemas resueltos](https://github.com/Ismael-Sallami/neetcode-submissions)** — Algoritmos · C++
- **[Cursos de 2024](https://github.com/Ismael-Sallami/early-courses)** — Formación
- **[German Suite](https://github.com/Ismael-Sallami/german-suite)** — Web · Idiomas
- **[French Suite](https://github.com/Ismael-Sallami/french-suite)** — Web · Idiomas

## Contributions to open source

Other people's projects, kept apart from my own. The bar is a merged pull
request: a fork with none is a clone. Each link opens the upstream commit list
filtered to my commits. The numbers come from the API, refreshed weekly.

| Project | Upstream | Language | Merged PRs | My commits |
| --- | --- | --- | ---: | ---: |
| [mifos-gazelle](https://github.com/openMF/mifos-gazelle/pulls?q=is%3Apr+author%3AIsmael-Sallami) | openMF | Shell | 22 | 51 |
| [mifos-x-reporting-plugin-birt](https://github.com/openMF/mifos-x-reporting-plugin-birt/pulls?q=is%3Apr+author%3AIsmael-Sallami) | openMF | Java | 2 | 5 |
| [mifos-reporting-plugin](https://github.com/openMF/mifos-reporting-plugin/pulls?q=is%3Apr+author%3AIsmael-Sallami) | openMF | Java | 2 | 2 |

## Skills

**Languages** — C++ · Python · C · Java · JavaScript · Bash · Ruby

**Infrastructure & deployment** — Kubernetes · Helm · Docker · Ansible · Linux · Git · GitHub Actions · Grafana · Prometheus · YAML

**Web** — React · HTML · CSS · Tailwind · FastAPI

**Data & computation** — Oracle SQL · PostgreSQL · scikit-learn · MPI

**Technical writing** — LaTeX · Markdown

**Spoken** — Español · Inglés

## Licence

MIT. See [`LICENSE`](LICENSE).

## Author

Ismael Sallami Moreno
