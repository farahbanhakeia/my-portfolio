import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Maximize2 } from 'lucide-react'
import { GithubIcon } from '../components/Icons'
import ProjectCover from '../components/ProjectCover'
import ProjectModal from '../components/ProjectModal'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'
import { featuredProjects, otherProjects } from '../data/projects'
import type { Project } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

const MAX_CARD_TECH = 5

const outlineButton =
  'inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent hover:text-accent'

function ProjectCard({ project, wide, onOpen }: { project: Project; wide: boolean; onOpen: () => void }) {
  const { t } = useLang()
  const p = ui.projects
  const extra = project.technologies.length - MAX_CARD_TECH

  return (
    <article className={`group card card-hover h-full overflow-hidden flex flex-col ${wide ? 'md:flex-row' : ''}`}>
      <div
        className={`relative overflow-hidden bg-navy-900 border-line ${
          wide
            ? 'aspect-[16/10] md:aspect-auto md:w-[55%] md:min-h-[22rem] border-b md:border-b-0 md:border-r'
            : 'aspect-[16/10] border-b'
        }`}
      >
        <ProjectCover project={project} />
      </div>

      <div className={`flex flex-col flex-1 p-6 ${wide ? 'md:p-8' : ''}`}>
        <p className="eyebrow !text-[0.68rem] mb-2">{t(project.category)}</p>
        <h3 className={`font-bold leading-snug ${wide ? 'text-2xl' : 'text-xl'}`}>{t(project.title)}</h3>
        <p className="mt-3 text-sm leading-relaxed">{t(project.description)}</p>

        {project.results && (
          <p className="mt-4 text-sm text-ink">
            <span className="font-display text-xl font-extrabold text-accent">{project.results[0].value}</span>{' '}
            {t(project.results[0].label)}
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t(p.technologies)}>
          {project.technologies.slice(0, MAX_CARD_TECH).map(tech => (
            <li key={tech} className="rounded-md bg-surface border border-line px-2 py-1 font-mono text-[11px] text-body">
              {tech}
            </li>
          ))}
          {extra > 0 && (
            <li className="rounded-md px-2 py-1 font-mono text-[11px] text-muted" aria-hidden="true">
              +{extra}
            </li>
          )}
        </ul>

        <div className="mt-auto pt-6 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 cursor-pointer"
          >
            <Maximize2 size={14} aria-hidden="true" />
            {t(p.details)}
            <span className="sr-only">: {t(project.title)}</span>
          </button>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className={outlineButton}>
            <GithubIcon size={15} />
            {t(p.code)}
            <span className="sr-only">
              : {t(project.title)} {t(ui.external)}
            </span>
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className={outlineButton}>
              <ExternalLink size={15} aria-hidden="true" />
              {t(p.demo)}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const { t } = useLang()
  const p = ui.projects
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading id="projects-title" eyebrow={t(p.eyebrow)} title={t(p.title)} lead={t(p.lead)} />

        <div className="grid md:grid-cols-2 gap-6">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 0.06} className={i === 0 ? 'md:col-span-2' : ''}>
              <ProjectCard project={project} wide={i === 0} onOpen={() => setSelected(project)} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <h3 className="text-xl font-bold">{t(p.other)}</h3>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-navy-800"
            >
              {t(p.allRepos)}
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only">{t(ui.external)}</span>
            </a>
          </div>
          <ul className="grid md:grid-cols-3 gap-4">
            {otherProjects.map((project, i) => (
              <li key={project.github}>
                <Reveal delay={i * 0.06} className="h-full">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group card card-hover h-full p-5 flex flex-col"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-display font-semibold text-ink">{t(project.title)}</span>
                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-muted transition group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-2 text-sm leading-relaxed">{t(project.description)}</span>
                    <span className="mt-auto pt-4 font-mono text-[11px] text-muted">{project.tags.join(' · ')}</span>
                    <span className="sr-only">{t(ui.external)}</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
