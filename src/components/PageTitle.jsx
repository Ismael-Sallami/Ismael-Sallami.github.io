import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { findProject, localizeProject } from '../data/projects.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

// The tab said the same on every page, in both languages. /cv is left alone: it sets its
// own, because the browser offers it as the name of the PDF.
export default function PageTitle() {
  // GitHub Pages can add a trailing slash, as in /projects/.
  const pathname = useLocation().pathname.replace(/(.)\/+$/, '$1')
  const { t, lang } = useI18n()

  useEffect(() => {
    if (pathname === '/cv') return
    const slug = pathname.match(/^\/projects\/([^/]+)/)?.[1]
    const project = slug && findProject(slug)
    const page = project
      ? localizeProject(project, lang).title
      : { '/projects': t('nav.projects'), '/skills': t('nav.skills'), '/certificates': t('nav.certificates') }[pathname]
    document.title = page ? `${page} · Ismael Sallami` : `Ismael Sallami · ${t('hero.role')}`
  }, [pathname, lang, t])

  return null
}
