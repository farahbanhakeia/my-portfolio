import { ArrowUp } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { ui } from '../i18n/strings'

const iconLink = 'w-10 h-10 rounded-lg flex items-center justify-center hover:text-white hover:bg-white/10'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-navy-950 text-slate-400">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-sm">
        <p>
          © {new Date().getFullYear()} Farah Banhakeia. {t(ui.footer.rights)}
        </p>
        <div className="flex items-center gap-2">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn ${t(ui.external)}`} className={iconLink}>
            <LinkedinIcon size={16} />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub ${t(ui.external)}`} className={iconLink}>
            <GithubIcon size={16} />
          </a>
          <a href="#top" className="ml-2 inline-flex items-center gap-1.5 rounded-lg px-3 h-10 hover:text-white hover:bg-white/10">
            <ArrowUp size={15} aria-hidden="true" />
            {t(ui.footer.top)}
          </a>
        </div>
      </div>
    </footer>
  )
}
