import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Check, ExternalLink, X } from 'lucide-react'
import type { Project } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'
import { GithubIcon, TechIcon } from './Icons'
import { PipelineDiagram } from './ProjectCover'

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

const linkClass =
  'inline-flex items-center gap-2 rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent'

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t } = useLang()
  const p = ui.projects
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6 bg-navy-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t(p.close)}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 border border-line shadow-sm flex items-center justify-center text-ink hover:bg-surface cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="p-6 md:p-9">
          <p className="eyebrow mb-2 pr-12">{t(project.category)}</p>
          <h3 id="project-modal-title" className="text-2xl md:text-3xl font-bold leading-tight pr-12">
            {t(project.title)}
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed">{t(project.overview)}</p>

          {project.results && (
            <section className="mt-7">
              <h4 className="text-sm font-bold uppercase tracking-wider">{t(p.results)}</h4>
              <ul className="mt-3 grid sm:grid-cols-2 gap-3">
                {project.results.map(result => (
                  <li key={result.value} className="rounded-xl bg-accent-soft p-4">
                    <p className="font-display text-3xl font-extrabold text-accent">{result.value}</p>
                    <p className="text-xs leading-snug text-body">{t(result.label)}</p>
                  </li>
                ))}
              </ul>
              {project.resultsSource && <p className="mt-2 text-xs text-muted">{t(project.resultsSource)}</p>}
            </section>
          )}

          <section className="mt-7">
            <h4 className="text-sm font-bold uppercase tracking-wider">{t(p.features)}</h4>
            <ul className="mt-3 space-y-2.5">
              {project.features.map(feature => (
                <li key={feature.en} className="flex gap-3 text-sm leading-relaxed">
                  <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {t(feature)}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-7">
            <h4 className="text-sm font-bold uppercase tracking-wider">{t(p.pipeline)}</h4>
            <div className="mt-3 rounded-xl overflow-hidden min-h-[9rem] flex">
              <PipelineDiagram project={project} />
            </div>
          </section>

          {project.images && (
            <section className="mt-7">
              <h4 className="text-sm font-bold uppercase tracking-wider">{t(p.screenshots)}</h4>
              <div className="mt-3 grid gap-3">
                {project.images.map(image => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={t(image.alt)}
                    loading="lazy"
                    className="w-full rounded-xl border border-line"
                  />
                ))}
              </div>
            </section>
          )}

          <section className="mt-7">
            <h4 className="text-sm font-bold uppercase tracking-wider">{t(p.technologies)}</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-ink"
                >
                  <TechIcon name={tech} className="text-navy-700" />
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-8 pt-6 border-t border-line flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <GithubIcon size={16} />
              {t(p.code)}
              <span className="sr-only">{t(ui.external)}</span>
            </a>
            {project.extraLinks?.map(link => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <GithubIcon size={16} />
                {t(link.label)}
                <span className="sr-only">{t(ui.external)}</span>
              </a>
            ))}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <ExternalLink size={16} aria-hidden="true" />
                {t(p.demo)}
                <span className="sr-only">{t(ui.external)}</span>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
