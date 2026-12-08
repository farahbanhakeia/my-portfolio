import { GraduationCap } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { education, spokenLanguages } from '../data/education'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

export default function Education() {
  const { t } = useLang()
  return (
    <section id="education" aria-labelledby="education-title" className="py-20 md:py-28 bg-surface border-y border-line">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-7">
          <SectionHeading id="education-title" eyebrow={t(ui.education.eyebrow)} title={t(ui.education.title)} />
          <ol className="space-y-4">
            {education.map((degree, i) => (
              <li key={degree.title.en}>
                <Reveal delay={i * 0.06}>
                  <article className="card card-hover p-6 flex gap-4">
                    <span className="shrink-0 w-10 h-10 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
                      <GraduationCap size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] font-medium tracking-wider text-accent">{degree.period}</p>
                      <h3 className="mt-1 text-base md:text-lg font-bold leading-snug">{t(degree.title)}</h3>
                      <p className="mt-1 text-sm">{t(degree.school)}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div id="languages" className="lg:col-span-5">
          <SectionHeading id="languages-title" eyebrow={t(ui.languages.eyebrow)} title={t(ui.languages.title)} />
          <ul className="space-y-4" aria-labelledby="languages-title">
            {spokenLanguages.map((language, i) => (
              <li key={language.code}>
                <Reveal delay={i * 0.06}>
                  <div className="card card-hover p-5 flex items-center gap-4">
                    <span
                      className="shrink-0 w-11 h-11 rounded-lg bg-navy-900 text-white font-mono text-xs font-semibold flex items-center justify-center"
                      aria-hidden="true"
                    >
                      {language.code}
                    </span>
                    <div>
                      <p className="font-display font-semibold text-ink">{t(language.name)}</p>
                      <p className="text-sm">{t(language.level)}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
