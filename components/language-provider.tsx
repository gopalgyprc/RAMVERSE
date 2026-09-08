'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

export type Lang = 'hi' | 'en' | 'sa'

export type AppMode = 'story' | 'journey'

export type LangText = { hi: string; en: string; sa: string }

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** App Experience Mode: 'story' (Step-by-step PDF narrative) or 'journey' (48-Day documentary route) */
  appMode: AppMode
  setAppMode: (mode: AppMode) => void
  /** Resolve a trilingual text object to the active language. */
  t: (value: LangText) => string
  /** Serif for English, Devanagari font for Hindi/Sanskrit. */
  displayFont: string
  /** Heading font family */
  titleFont: string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const LANG_STORAGE_KEY = 'ramverse-lang'
const MODE_STORAGE_KEY = 'ramverse-mode'

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('hi')
  const [appMode, setAppModeState] = useState<AppMode>('story')

  useEffect(() => {
    const storedLang = window.localStorage.getItem(LANG_STORAGE_KEY) as Lang | null
    if (storedLang === 'hi' || storedLang === 'en' || storedLang === 'sa') {
      setLangState(storedLang)
    }

    const storedMode = window.localStorage.getItem(MODE_STORAGE_KEY) as AppMode | null
    if (storedMode === 'story' || storedMode === 'journey') {
      setAppModeState(storedMode)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : lang === 'sa' ? 'sa' : 'hi'
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    window.localStorage.setItem(LANG_STORAGE_KEY, next)
  }, [])

  const setAppMode = useCallback((next: AppMode) => {
    setAppModeState(next)
    window.localStorage.setItem(MODE_STORAGE_KEY, next)
  }, [])

  const t = useCallback((value: LangText) => value[lang] || value.en || value.hi || '', [lang])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      appMode,
      setAppMode,
      t,
      displayFont: lang === 'en' ? 'font-sans' : 'font-deva',
      titleFont: lang === 'en' ? 'font-serif' : 'font-deva',
    }),
    [lang, setLang, appMode, setAppMode, t],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
