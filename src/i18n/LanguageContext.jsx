import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { LANGUAGE_STORAGE_KEY, SUPPORTED_LANGUAGES } from '../utils/constants'
import { translate } from './translations'
import { LanguageContext } from './context'

function readLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (SUPPORTED_LANGUAGES.includes(saved)) return saved
  } catch {
    return 'en'
  }
  return 'en'
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readLanguage)

  useLayoutEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      /* Private browsing can block storage. The choice still applies for this visit. */
    }
    document.documentElement.lang = language
    document.documentElement.dataset.lang = language
  }, [language])

  const setLanguage = useCallback((next) => {
    if (SUPPORTED_LANGUAGES.includes(next)) setLanguageState(next)
  }, [])

  const t = useCallback((key) => translate(language, key), [language])

  const tx = useCallback((field) => {
    if (typeof field === 'string') return field
    if (field && typeof field === 'object') return field[language] || field.en || ''
    return ''
  }, [language])

  const txList = useCallback((field) => {
    if (!field) return []
    if (Array.isArray(field)) {
      return field.map((item) => (typeof item === 'string' ? item : item?.[language] || item?.en || ''))
    }
    const value = field[language] || field.en
    return Array.isArray(value) ? value : []
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage, t, tx, txList }),
    [language, setLanguage, t, tx, txList],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
