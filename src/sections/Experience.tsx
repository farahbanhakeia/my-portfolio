import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { TechIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { experiences } from '../data/experience'
import type { Experience as ExperienceItem } from '../data/experience'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

const VISIBLE_MISSIONS = 4

function ExperienceCard({ exp }: { exp: ExperienceItem }) {
  const { t } = useLang()
  const [expanded, setExpanded] = useState(false)
  const hasMore = exp.missions.length > VISIBLE_MISSIONS
  const missions = expanded ? exp.missions : exp.missions.slice(0, VISIBLE_MISSIONS)
  const listId = `missions-${exp.id}`

  return (
    <article className="card card-hover p-6 md:p-8">
      <header className="flex flex-wrap items-start gap-4">
        <span className="shrink-0 w-14 h-14 rounded-xl border border-line bg-white flex items-center justify-center overflow-hidden">
          {exp.logo ? (
            <img src={exp.logo} alt="" width={56} height={56} loading="lazy" className="w-full h-full object-contain p-1.5" />
          ) : (
            <span className="w-full h-full bg-navy-900 text-white font-display text-sm font-bold flex items-center justify-center">
              {exp.monogram}
            </span>
          )}
        </span>
        <div className="flex-1 min-w-[12rem]">
          <h3 className="text-lg md:text-xl font-bold leading-snug">{t(exp.role)}</h3>
          <p className="mt-0.5 text-sm font-medium text-accent">{exp.company}</p>
        </div>
        <div className="flex items-center gap-2">
          {exp.kind && (
            <span className="rounded-full bg-surface border border-line px-2.5 py-1 text-[11px] font-medium text-muted">
              {t(exp.kind)}
            </span>
          )}
          <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent whitespace-nowrap">
            {t(exp.period)}
          </span>
        </div>
      </header>

      <p className="mt-5 text-[15px] leading-relaxed text-ink">{t(exp.summary)}</p>

      <ul id={listId} className="mt-4 space-y-2.5">
        {missions.map(mission => (
          <li key={mission.en} className="flex gap-3 text-sm leading-relaxed">
            <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-accent-bright" aria-hidden="true" />
            {t(mission)}
          </li>
        ))}
      </ul>

      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded(v => !v)}
          aria-expanded={expanded}
          aria-controls={listId}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-navy-800 cursor-pointer"
        >
          {t(expanded ? ui.experience.less : ui.experience.more)}
          {!expanded && ` (${exp.missions.length})`}
          <ChevronDown size={15} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      )}

      <div className="mt-6 pt-5 border-t border-line">
        <h4 className="text-xs font-bold uppercase tracking-wider text-muted">{t(ui.experience.tech)}</h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {exp.technologies.map(tech => (
            <li
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[12.5px] font-medium text-ink"
            >
              <TechIcon name={tech} className="text-accent" />
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function Experience() {
  const { t } = useLang()
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading id="experience-title" eyebrow={t(ui.experience.eyebrow)} title={t(ui.experience.title)} />

        <ol className="relative space-y-8 md:pl-10">
          <span className="hidden md:block absolute left-[7px] top-3 bottom-3 w-px bg-line" aria-hidden="true" />
          {experiences.map((exp, i) => (
            <li key={exp.id} className="relative">
              <span
                className="hidden md:block absolute -left-10 top-9 w-[15px] h-[15px] rounded-full border-[3px] border-white bg-accent ring-1 ring-line-strong"
                aria-hidden="true"
              />
              <Reveal delay={i * 0.05}>
                <ExperienceCard exp={exp} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
