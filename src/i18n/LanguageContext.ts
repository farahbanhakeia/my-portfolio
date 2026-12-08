import { createContext, useContext } from 'react'

export type Lang = 'en' | 'fr'

/** A string available in both languages. */
export interface L {
  en: string
  fr: string
}

export interface LanguageValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Resolve a bilingual string for the active language. */
  t: (value: L) => string
}

export const STORAGE_KEY = 'portfolio-lang'

export const LanguageContext = createContext<LanguageValue | null>(null)

export function detectInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'fr') return stored
  } catch {
    /* storage unavailable: fall back to the browser language */
  }
  return window.navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export function useLang(): LanguageValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}
