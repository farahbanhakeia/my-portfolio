import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

type Status = 'idle' | 'error' | 'opened'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-slate-400 transition focus:border-accent-bright focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-accent-bright/40'

const labelClass = 'block text-xs font-medium uppercase tracking-wider text-slate-300 mb-2'

export default function Contact() {
  const { t } = useLang()
  const c = ui.contact
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)

  // No backend: the form composes an email in the visitor's own mail client.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!name || !message || !EMAIL_PATTERN.test(email)) {
      setStatus('error')
      return
    }

    const subject = `${t(c.subject)} - ${name}`
    const body = `${message}\n\n${name}\n${email}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('opened')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable: the address stays visible and selectable */
    }
  }

  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}`, external: false },
    { icon: LinkedinIcon, label: 'linkedin.com/in/farah-banhakeia', href: profile.linkedin, external: true },
    { icon: GithubIcon, label: 'github.com/farahbanhakeia', href: profile.github, external: true },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-navy-900 py-20 md:py-28">
      <div className="absolute inset-0 dark-grid" aria-hidden="true" />
      <div
        className="absolute -bottom-40 -left-24 w-[520px] h-[520px] rounded-full bg-accent-bright/20 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <SectionHeading id="contact-title" eyebrow={t(c.eyebrow)} title={t(c.title)} lead={t(c.lead)} dark />

          <Reveal delay={0.1}>
            <ul className="space-y-3">
              {links.map(({ icon: Icon, label, href, external }) => (
                <li key={href} className="flex items-stretch gap-2">
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex flex-1 items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-slate-100 transition hover:border-accent-bright/60 hover:bg-white/[0.08] min-w-0"
                  >
                    <span className="shrink-0 w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-accent-bright">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="truncate">{label}</span>
                    {external && <span className="sr-only">{t(ui.external)}</span>}
                  </a>
                  {!external && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={t(copied ? c.copied : c.copy)}
                      title={t(copied ? c.copied : c.copy)}
                      className="shrink-0 w-12 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-slate-200 hover:border-accent-bright/60 hover:text-white cursor-pointer"
                    >
                      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-sm text-slate-300">
              <MapPin size={15} className="text-accent-bright" aria-hidden="true" />
              {t(profile.location)}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8 backdrop-blur-sm"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  {t(c.name)}
                </label>
                <input id="contact-name" name="name" type="text" autoComplete="name" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  {t(c.email)}
                </label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required className={inputClass} />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="contact-message" className={labelClass}>
                {t(c.message)}
              </label>
              <textarea id="contact-message" name="message" rows={5} required className={`${inputClass} resize-y`} />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-accent-bright px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 hover:-translate-y-0.5 cursor-pointer"
            >
              <Send size={15} aria-hidden="true" />
              {t(c.send)}
            </button>

            <p className="mt-4 text-xs leading-relaxed text-slate-400">{t(c.note)}</p>
            <p role="status" aria-live="polite" className="mt-2 text-sm min-h-5">
              {status === 'error' && <span className="text-amber-300">{t(c.required)}</span>}
              {status === 'opened' && <span className="text-emerald-300">{t(c.opened)}</span>}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
