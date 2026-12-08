import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LanguageContext, STORAGE_KEY, detectInitialLang } from './LanguageContext'
import type { L, Lang, LanguageValue } from './LanguageContext'

const META: Record<Lang, { title: string; description: string }> = {
  en: {
    title: 'Farah Banhakeia | Data Scientist · AI Engineer · Full Stack Developer',
    description:
      'Portfolio of Farah Banhakeia, Data Scientist, AI Engineer and Full Stack Developer based in Casablanca, Morocco. Machine learning, computer vision, data analysis and web applications.',
  },
  fr: {
    title: 'Farah Banhakeia | Data Scientist · Ingénieure IA · Développeuse Full Stack',
    description:
      'Portfolio de Farah Banhakeia, Data Scientist, Ingénieure IA et Développeuse Full Stack basée à Casablanca, Maroc. Machine learning, vision par ordinateur, analyse de données et applications web.',
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore: the choice simply will not persist */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = META[lang].title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', META[lang].description)
  }, [lang])

  const value = useMemo<LanguageValue>(
    () => ({ lang, setLang, t: (v: L) => v[lang] }),
    [lang, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
