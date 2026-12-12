// Language layer: the English components stay the single design for all 3 languages.
// Text is chosen with  L('English', 'Français', 'Deutsch').
import { createContext, useContext, useMemo } from 'react'
import { PACKAGES } from '../data/content'
import { PACKAGE_TEXT } from './packages'
import { ROUTES } from '../data/seo'

export const LangContext = createContext('en')
export const useLang = () => useContext(LangContext)

export function langFromPath(pathname) {
  if (pathname === '/fr' || pathname.startsWith('/fr/')) return 'fr'
  if (pathname === '/de' || pathname.startsWith('/de/')) return 'de'
  return 'en'
}

// L('Hello', 'Bonjour', 'Hallo')
export function useL() {
  const lang = useLang()
  return (en, fr, de) => (lang === 'fr' ? (fr ?? en) : lang === 'de' ? (de ?? en) : en)
}

const EXP_KEY = { sunset: 'ride', bbq: 'bbq', couscous: 'food', cruise: 'cruise' }

// Localized URLs for the current language
export function usePaths() {
  const lang = useLang()
  return {
    home: ROUTES.home[lang],
    about: ROUTES.about[lang],
    experiences: ROUTES.experiences[lang],
    gallery: ROUTES.gallery[lang],
    contact: ROUTES.contact[lang],
    faq: ROUTES.faq[lang] || null,
    exp: id => ROUTES[EXP_KEY[id]][lang],
  }
}

// Same packages (prices, photos, durations) with text in the current language
export function usePackages() {
  const lang = useLang()
  return useMemo(
    () => PACKAGES.map(p => ({ ...p, ...(lang === 'en' ? {} : PACKAGE_TEXT[p.id]?.[lang] || {}) })),
    [lang]
  )
}

// Prices: EUR 25 / EUR 12.50 in English, 25 € / 12,50 € in French and German
export function useMoney() {
  const lang = useLang()
  return n => {
    const v = Number.isInteger(n) ? String(n) : n.toFixed(2)
    return lang === 'en' ? `€${v}` : `${v.replace('.', ',')} €`
  }
}
