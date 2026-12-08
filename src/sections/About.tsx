import { BarChart3, BrainCircuit, GraduationCap, Layers, MapPin, Target, Workflow } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import WorkflowDiagram from '../components/WorkflowDiagram'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

const EXPERTISE_ICONS = [BarChart3, BrainCircuit, Layers, Workflow]

export default function About() {
  const { t } = useLang()
  const a = ui.about
  const facts = [
    { icon: GraduationCap, label: t(a.facts.degree), value: t(a.facts.degreeValue) },
    { icon: MapPin, label: t(a.facts.location), value: t(profile.location) },
    { icon: Target, label: t(a.facts.goal), value: t(a.facts.goalValue) },
  ]

  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28 bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading id="about-title" eyebrow={t(a.eyebrow)} title={t(a.title)} />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <Reveal className="lg:col-span-7 space-y-5 text-base md:text-[17px] leading-relaxed">
            <p className="text-ink font-medium">{t(a.p1)}</p>
            <p>{t(a.p2)}</p>
            <p>{t(a.p3)}</p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <dl className="card divide-y divide-line">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4 p-5">
                  <span className="shrink-0 w-10 h-10 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-muted">{label}</dt>
                    <dd className="mt-1 text-sm font-medium text-ink leading-snug">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <h3 className="sr-only">{t(a.expertiseTitle)}</h3>
        <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {a.expertise.map((item, i) => {
            const Icon = EXPERTISE_ICONS[i]
            return (
              <li key={item.title.en}>
                <Reveal delay={i * 0.06} className="card card-hover h-full p-6">
                  <Icon size={22} className="text-accent" aria-hidden="true" />
                  <p className="mt-4 font-display font-semibold text-ink">{t(item.title)}</p>
                  <p className="mt-1.5 text-sm leading-relaxed">{t(item.text)}</p>
                </Reveal>
              </li>
            )
          })}
        </ul>

        <Reveal>
          <WorkflowDiagram />
        </Reveal>
      </div>
    </section>
  )
}
