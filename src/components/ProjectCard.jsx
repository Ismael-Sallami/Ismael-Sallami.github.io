import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Play } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext.jsx'

// The picture sits on its own at the top and the words go underneath. They used to share
// the space, which meant dimming every cover until they all looked like the same card.
export default function ProjectCard({ project, index, large = false }) {
  const { t } = useI18n()

  // Most cards open a page on the site that carries the repository's README. One points
  // at a site rather than a repository, and a repository with no README has nothing to
  // show, so those keep sending people straight to the source.
  const internal = Boolean(project.slug && project.hasReadme)
  const Title = internal ? Link : 'a'
  const target = internal
    ? { to: `/projects/${project.slug}` }
    : { href: project.url, target: '_blank', rel: 'noopener noreferrer' }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.07 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-abyss/95 transition-colors duration-300 focus-within:border-accent/60 hover:border-accent/60 ${
        large ? 'md:col-span-2 md:grid md:grid-cols-[1.35fr_1fr]' : ''
      }`}
    >
      <div className={`aspect-video overflow-hidden bg-slate2 ${large ? 'md:aspect-auto md:min-h-[22rem]' : ''}`}>
        <img
          src={project.img}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className={`flex flex-1 flex-col p-5 md:p-6 ${large ? 'md:justify-center md:p-9' : ''}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium">
          {project.badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 font-semibold text-void">
              <Award size={13} /> {project.badge}
            </span>
          )}
          {project.recognition && (
            <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-1 text-purple-300">
              XERJ Corpus Hub
            </span>
          )}
          <span className="text-cool">{project.tag}</span>
        </div>

        <h3 className={`mt-3 font-display tracking-tightest ${large ? 'text-2xl md:text-4xl' : 'text-2xl'}`}>
          {/* Stretched over the card, so all of it is clickable with a single link. */}
          <Title {...target} className="outline-none after:absolute after:inset-0">{project.title}</Title>
        </h3>
        <p className={`mt-2 leading-relaxed text-cool ${project.short ? '' : 'line-clamp-3'} ${large ? '' : 'text-sm'}`}>
          {project.short ?? project.desc}
        </p>

        <div className={`flex flex-wrap items-center gap-x-5 pt-3 text-sm font-medium ${large ? '' : 'mt-auto'}`}>
          <span className="inline-flex min-h-11 items-center gap-1 text-ivory group-hover:text-accent">
            {project.cta ?? t('common.viewProject')} <ArrowUpRight size={16} />
          </span>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t('common.demo')}: ${project.title}`}
              className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-accent hover:underline"
            >
              <Play size={14} /> {t('common.demo')}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
