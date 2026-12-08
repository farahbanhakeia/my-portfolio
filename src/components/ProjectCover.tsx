import { ArrowRight } from 'lucide-react'
import type { Project } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

/** Pipeline drawn from the project's real processing steps (used when no screenshot exists). */
export function PipelineDiagram({ project, compact }: { project: Project; compact?: boolean }) {
  const { t } = useLang()
  return (
    <div
      role="img"
      aria-label={`${t(ui.projects.diagramAlt)}: ${project.pipeline.map(step => t(step)).join(', ')}`}
      className={`relative w-full h-full bg-navy-900 overflow-hidden flex items-center justify-center ${
        compact ? 'p-5' : 'p-6 md:p-8'
      }`}
    >
      <div className="absolute inset-0 dark-grid" aria-hidden="true" />
      <div
        className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-accent-bright/25 blur-[70px]"
        aria-hidden="true"
      />
      <ol className="relative flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2.5" aria-hidden="true">
        {project.pipeline.map((step, i) => {
          const last = i === project.pipeline.length - 1
          return (
            <li key={step.en} className="flex items-center gap-1.5">
              <span
                className={`rounded-lg border px-3 py-2 font-mono text-[11px] tracking-wide whitespace-nowrap ${
                  last
                    ? 'border-accent-bright bg-accent-bright text-white'
                    : 'border-white/15 bg-white/[0.06] text-slate-100'
                }`}
              >
                {t(step)}
              </span>
              {!last && <ArrowRight size={13} className="text-accent-bright/80 shrink-0" />}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export default function ProjectCover({ project }: { project: Project }) {
  const { t } = useLang()
  const image = project.images?.[0]

  if (!image) return <PipelineDiagram project={project} compact />

  return (
    <img
      src={image.src}
      alt={t(image.alt)}
      loading="lazy"
      decoding="async"
      className={`w-full h-full transition-transform duration-700 group-hover:scale-[1.03] ${
        image.fit === 'contain' ? 'object-contain' : 'object-cover'
      }`}
      style={{ objectPosition: image.position ?? 'center' }}
    />
  )
}
