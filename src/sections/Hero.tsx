import { motion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import heroImg from '../assets/images/profile-hero.webp'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const { lang, t } = useLang()
  const cv = profile.cv[lang]

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 hero-grid" aria-hidden="true" />
      <div
        className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-accent-bright/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-body shadow-sm mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {t(ui.hero.available)}
              <span className="text-line-strong" aria-hidden="true">|</span>
              <MapPin size={12} aria-hidden="true" />
              {t(profile.location)}
            </motion.p>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease }}
              className="text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight"
            >
              Farah
              <br />
              <span className="text-accent">Banhakeia</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease }}
              className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-0.5 font-display text-lg md:text-xl font-semibold text-ink"
            >
              {profile.roles.map((role, i) => (
                <span key={role.en} className="flex items-center gap-3">
                  {i > 0 && <span className="hidden sm:inline text-line-strong font-normal" aria-hidden="true">|</span>}
                  {t(role)}
                </span>
              ))}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease }}
              className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-body"
            >
              {t(ui.hero.intro)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy-900/15 transition hover:bg-navy-800 hover:-translate-y-0.5"
              >
                {t(ui.hero.viewProjects)}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href={cv.href}
                download={cv.file}
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent hover:-translate-y-0.5"
              >
                <Download size={16} aria-hidden="true" />
                {t(ui.hero.downloadCv)}
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn ${t(ui.external)}`}
                  className="w-11 h-11 rounded-xl border border-line bg-white flex items-center justify-center text-body transition hover:text-accent hover:border-accent"
                >
                  <LinkedinIcon size={18} />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub ${t(ui.external)}`}
                  className="w-11 h-11 rounded-xl border border-line bg-white flex items-center justify-center text-body transition hover:text-accent hover:border-accent"
                >
                  <GithubIcon size={18} />
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="relative mx-auto w-full max-w-[320px] lg:max-w-none"
          >
            <div
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent-bright/25 via-transparent to-navy-900/10 blur-xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[var(--shadow-lift)]">
              <img
                src={heroImg}
                alt={t(ui.hero.photoAlt)}
                width={880}
                height={880}
                fetchPriority="high"
                decoding="async"
                className="w-full aspect-[4/5] object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
