import { BarChart3, BrainCircuit, Code2, Database, LineChart, MonitorSmartphone, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { TechIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { skillCategories } from '../data/skills'
import type { SkillCategoryId } from '../data/skills'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

const CATEGORY_ICONS: Record<SkillCategoryId, LucideIcon> = {
  programming: Code2,
  datascience: LineChart,
  ai: BrainCircuit,
  fullstack: MonitorSmartphone,
  databases: Database,
  dataeng: BarChart3,
  devops: Wrench,
}

export default function Skills() {
  const { t } = useLang()
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28 bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading id="skills-title" eyebrow={t(ui.skills.eyebrow)} title={t(ui.skills.title)} />

        <div className="md:columns-2 lg:columns-3 gap-5">
          {skillCategories.map((category, i) => {
            const Icon = CATEGORY_ICONS[category.id]
            return (
              <Reveal
                key={category.id}
                delay={(i % 3) * 0.06}
                className="mb-5 break-inside-avoid"
              >
                <article className="card card-hover p-6">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-navy-900 text-white flex items-center justify-center">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold leading-snug">{t(category.title)}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map(skill => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-accent-bright hover:bg-accent-soft"
                      >
                        <TechIcon name={skill} className="text-navy-700" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
