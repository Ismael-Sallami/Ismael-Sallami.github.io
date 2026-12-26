// The card that opens the featured projects: Google Summer of Code. It is not in
// projects.js because the repository is not mine, and that list feeds the project count,
// the grid and the CV, where this work already appears as a role and a contribution.
import cover from '../../assets/images/cover_gsoc_openspp.webp'

export const highlight = {
  title: 'OpenSPP en Mifos Gazelle',
  short: 'Llevé un sistema de ayudas sociales a la herramienta que despliega Mifos en Kubernetes. Lo que se montaba a mano ahora se instala con una sola orden. 20 pull requests aceptados durante el programa.',
  tag: 'Kubernetes · Helm · Python',
  badge: 'Google Summer of Code 2026',
  cta: 'Ver el trabajo',
  url: 'https://summerofcode.withgoogle.com/programs/2026/projects/RppPk6jU',
  img: cover,
  en: {
    title: 'OpenSPP in Mifos Gazelle',
    short: 'I brought a social protection system into the tool that deploys Mifos on Kubernetes. What used to be set up by hand now installs with one command. 20 pull requests merged during the programme.',
    tag: 'Kubernetes · Helm · Python',
    badge: 'Google Summer of Code 2026',
    cta: 'See the work',
  },
}
