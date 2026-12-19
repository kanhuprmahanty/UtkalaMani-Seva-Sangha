import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, dictionaries } from '../translations'

const LanguageContext = createContext(null)

const lookup = (dict, key) => key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict)

const interpolate = (text, vars) =>
  text.replace(/\{\{(\w+)\}\}/g, (_, name) => (vars && vars[name] !== undefined ? vars[name] : ''))

const readStoredLanguage = () => {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return stored === 'or' || stored === 'en' ? stored : DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang)
    } catch {
      /* storage unavailable: language still works for this visit */
    }
  }, [lang])

  const setLang = useCallback((next) => {
    if (next === 'en' || next === 'or') setLangState(next)
  }, [])

  /**
   * Usage: t("section.key", { var: "value" })
   * Returns a string (with {{var}} interpolation) or an array/object for list content.
   * Falls back to English, then to the key itself, so the UI never breaks.
   */
  const t = useCallback(
    (key, vars) => {
      let value = lookup(dictionaries[lang], key)
      if (value === undefined) {
        value = lookup(dictionaries.en, key)
        if (import.meta.env.DEV) console.warn(`[i18n] Missing "${lang}" translation for "${key}"`)
      }
      if (value === undefined) return key
      return typeof value === 'string' && vars ? interpolate(value, vars) : value
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t, isOdia: lang === 'or' }), [lang, setLang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}
