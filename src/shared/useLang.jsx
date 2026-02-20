import { createContext, useContext, useState, useCallback } from 'react'
import translations from '../translations'

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en')
  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ru' : 'en')), [])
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
