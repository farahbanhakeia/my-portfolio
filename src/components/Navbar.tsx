import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Palette, X } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import type { Lang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'
import { useTheme } from '../theme/useTheme'

const NAV_ITEMS = [
  { id: 'about', label: ui.nav.about },
  { id: 'experience', label: ui.nav.experience },
  { id: 'skills', label: ui.nav.skills },
  { id: 'projects', label: ui.nav.projects },
  { id: 'education', label: ui.nav.education },
  { id: 'contact', label: ui.nav.contact },
]

function LanguageSwitch() {
  const { lang, setLang, t } = useLang()
  const options: Lang[] = ['en', 'fr']
  return (
    <div
      role="group"
      aria-label={t(ui.nav.language)}
      className="flex items-center rounded-full border border-line bg-white p-0.5"
    >
      {options.map(option => (
        <button
          key={option}
          type="button"
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          lang={option}
          className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-medium tracking-wider transition-colors cursor-pointer ${
            lang === option ? 'bg-navy-900 text-white' : 'text-muted hover:text-ink'
          }`}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

function ThemeToggle() {
  const { t } = useLang()
  const { theme, toggle } = useTheme()
  const label = t(theme === 'rose' ? ui.nav.themeToBlue : ui.nav.themeToRose)
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="w-9 h-9 rounded-full border border-line bg-white flex items-center justify-center text-accent transition-colors hover:border-accent cursor-pointer"
    >
      <Palette size={16} aria-hidden="true" />
    </button>
  )
}

export default function Navbar() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map(item => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? 'bg-white/85 backdrop-blur-lg border-b border-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label={t(ui.nav.main)}
        className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4"
      >
        <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="Farah Banhakeia">
          <span className="w-8 h-8 rounded-lg bg-navy-900 text-white flex items-center justify-center font-display text-[13px] font-bold">
            FB
          </span>
          <span className="hidden sm:block font-display text-sm font-semibold text-ink">
            Farah Banhakeia
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  active === item.id
                    ? 'text-accent font-medium'
                    : 'text-body hover:text-ink hover:bg-surface'
                }`}
              >
                {t(item.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitch />
          <button
            type="button"
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? ui.nav.menuClose : ui.nav.menuOpen)}
            className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-ink hover:bg-surface cursor-pointer"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-t border-line"
          >
            <ul className="px-5 py-4 space-y-1">
              {NAV_ITEMS.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-3 rounded-lg text-base ${
                      active === item.id ? 'text-accent font-medium bg-accent-soft' : 'text-ink'
                    }`}
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
