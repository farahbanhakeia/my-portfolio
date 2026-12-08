import { useCallback, useEffect, useState } from 'react'

export type Theme = 'rose' | 'blue'

const STORAGE_KEY = 'portfolio-theme'

/** Browser chrome colour (mobile address bar) for each theme. */
const CHROME_COLOR: Record<Theme, string> = { rose: '#2b1522', blue: '#0a1a33' }

function readTheme(): Theme {
  // index.html sets the attribute before first paint; default to rose otherwise.
  return document.documentElement.dataset.theme === 'blue' ? 'blue' : 'rose'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CHROME_COLOR[theme])
  }, [theme])

  const toggle = useCallback(() => {
    setTheme(current => {
      const next: Theme = current === 'rose' ? 'blue' : 'rose'
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* ignore: the choice simply will not persist */
      }
      return next
    })
  }, [])

  return { theme, toggle }
}
