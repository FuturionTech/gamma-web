import { useI18n as useVueI18n } from 'vue-i18n'

const AVAILABLE_LOCALES = ['en', 'fr'] as const
export type SupportedLocale = (typeof AVAILABLE_LOCALES)[number]

export const useI18n = () => {
  const { locale, t, rt, d, n, tm, te } = useVueI18n()

  const setLocale = (newLocale: string) => {
    if (!(AVAILABLE_LOCALES as readonly string[]).includes(newLocale)) return
    locale.value = newLocale

    if (import.meta.client) {
      localStorage.setItem('locale', newLocale)
      document.documentElement.lang = newLocale
    }
  }

  const availableLocales = computed(() => [...AVAILABLE_LOCALES])

  const initializeLocale = () => {
    if (!import.meta.client) return
    const savedLocale = localStorage.getItem('locale')
    if (savedLocale && (AVAILABLE_LOCALES as readonly string[]).includes(savedLocale)) {
      locale.value = savedLocale
    } else {
      const browserLocale = navigator.language.split('-')[0]
      if ((AVAILABLE_LOCALES as readonly string[]).includes(browserLocale)) {
        locale.value = browserLocale
      }
    }
    document.documentElement.lang = locale.value
  }

  /** Safely unwrap a vue-i18n v11 message array (AST nodes or strings) into plain string[]. */
  const tmList = (key: string): string[] => {
    const raw = tm(key)
    if (!Array.isArray(raw)) return []
    return raw.map((item) => {
      if (typeof item === 'string') return item
      try {
        return rt(item as any)
      } catch {
        return String(item)
      }
    })
  }

  return {
    locale,
    t,
    rt,
    d,
    n,
    tm,
    tmList,
    te,
    setLocale,
    availableLocales,
    initializeLocale,
  }
}
