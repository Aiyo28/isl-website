import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import translations from '../translations'

const LangContext = createContext()

// RU by default (the market is Kazakhstan); the choice is kept in
// localStorage and mirrored to <html lang>.
export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => (localStorage.getItem('isl-lang') === 'en' ? 'en' : 'ru'))
  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ru' : 'en')), [])
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('isl-lang', lang)
  }, [lang])
  const t = translations[lang]
  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
