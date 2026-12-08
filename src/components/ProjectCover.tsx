import type { Project } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

/** Line with an arrowhead joining two diagram nodes. */
function Connector() {
  return (
    <svg width="26" height="10" viewBox="0 0 26 10" fill="none" className="shrink-0 text-accent-bright" aria-hidden="true">
      <path d="M0 5h22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M19 1.5 23.5 5 19 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Flow diagram drawn from the project's real processing steps: numbered nodes,
 * with the first marked as the input and the last as the output.
 */
export function PipelineDiagram({ project, compact }: { project: Project; compact?: boolean }) {
  const { t } = useLang()
  const steps = project.pipeline
  return (
    <div
      role="img"
      aria-label={`${t(ui.projects.diagramAlt)}: ${steps.map(step => t(step)).join(', ')}`}
      className={`relative w-full h-full bg-navy-900 overflow-hidden flex items-center justify-center ${
        compact ? 'p-5' : 'p-6 md:p-8'
      }`}
    >
      <div className="absolute inset-0 dark-grid" aria-hidden="true" />
      <div
        className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-accent-bright/25 blur-[70px]"
        aria-hidden="true"
      />
      <ol className="relative flex flex-wrap items-center justify-center gap-x-1 gap-y-4" aria-hidden="true">
        {steps.map((step, i) => {
          const first = i === 0
          const last = i === steps.length - 1
          return (
            <li key={step.en} className="flex items-center gap-1">
              <div
                className={`relative min-w-[5.5rem] rounded-xl border px-3 pt-2 pb-2.5 text-left shadow-lg shadow-black/20 ${
                  last ? 'border-accent-bright bg-accent-bright' : 'border-white/15 bg-white/[0.07] backdrop-blur-sm'
                }`}
              >
                <p
                  className={`flex items-center justify-between gap-3 font-mono text-[9px] tracking-[0.14em] uppercase ${
                    last ? 'text-white/80' : 'text-accent-bright'
                  }`}
                >
                  <span className="brightness-150">{String(i + 1).padStart(2, '0')}</span>
                  {(first || last) && (
                    <span className={last ? 'text-white/80' : 'text-slate-400'}>
                      {t(first ? ui.projects.input : ui.projects.output)}
                    </span>
                  )}
                </p>
                <p className="mt-1 text-[12px] font-semibold leading-tight text-white whitespace-nowrap">{t(step)}</p>
              </div>
              {!last && <Connector />}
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
