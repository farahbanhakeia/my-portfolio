import { BrainCircuit, Database, LineChart, MonitorSmartphone, Server } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

const ICONS = [Database, LineChart, BrainCircuit, Server, MonitorSmartphone]

/** End-to-end workflow schema: data, analysis, modeling, API, application. */
export default function WorkflowDiagram() {
  const { t } = useLang()
  const steps = ui.about.workflow

  return (
    <figure className="card mt-12 p-6 md:p-8">
      <figcaption className="mb-8">
        <p className="font-display text-lg font-bold text-ink">{t(ui.about.workflowTitle)}</p>
        <p className="mt-1 text-sm">{t(ui.about.workflowLead)}</p>
      </figcaption>

      <ol className="relative grid gap-6 md:grid-cols-5 md:gap-4">
        {/* Rail joining the nodes: vertical on mobile, horizontal from md up. */}
        <span
          className="absolute left-6 top-6 bottom-6 w-px bg-line-strong md:left-[10%] md:right-[10%] md:top-6 md:bottom-auto md:h-px md:w-auto"
          aria-hidden="true"
        />
        {steps.map((step, i) => {
          const Icon = ICONS[i]
          return (
            <li key={step.title.en} className="relative flex items-start gap-4 md:flex-col md:items-center md:text-center">
              <span className="relative shrink-0 w-12 h-12 rounded-xl bg-white border border-line-strong text-accent flex items-center justify-center shadow-sm">
                <Icon size={20} aria-hidden="true" />
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-navy-900 text-white font-mono text-[10px] font-medium flex items-center justify-center">
                  {i + 1}
                </span>
              </span>
              <div>
                <p className="font-display font-semibold text-ink">{t(step.title)}</p>
                <p className="mt-0.5 text-[13px] leading-snug">{t(step.text)}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
