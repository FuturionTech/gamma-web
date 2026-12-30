import { watch, nextTick } from 'vue'
import { createI18n } from 'vue-i18n'

import en from '~/locales/en.json'
import fr from '~/locales/fr.json'

const SUPPORTED_LOCALES = ['en', 'fr'] as const

function detectClientLocale(): string {
  if (!import.meta.client) return 'en'
  const saved = localStorage.getItem('locale')
  if (saved && (SUPPORTED_LOCALES as readonly string[]).includes(saved)) {
    return saved
  }
  const browser = navigator.language.split('-')[0]
  if ((SUPPORTED_LOCALES as readonly string[]).includes(browser)) {
    return browser
  }
  return 'en'
}

export default defineNuxtPlugin((nuxtApp) => {
  // Always initialize in 'en' so client hydration matches prerendered English HTML 1:1
  const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: {
      en,
      fr,
    },
    globalInjection: true,
    silentFallbackWarn: true,
    silentTranslationWarn: true,
    missingWarn: false,
    fallbackWarn: false,
  })

  nuxtApp.vueApp.use(i18n)

  if (import.meta.client) {
    let initialized = false
    nuxtApp.hook('app:suspense:resolve', () => {
      if (initialized) return
      initialized = true
      nextTick(() => {
        const detected = detectClientLocale()
        if (i18n.global.locale.value !== detected) {
          i18n.global.locale.value = detected as 'en' | 'fr'
        }
        document.documentElement.lang = detected

        watch(
          () => i18n.global.locale.value,
          (nextLocale) => {
            if ((SUPPORTED_LOCALES as readonly string[]).includes(nextLocale)) {
              document.documentElement.lang = nextLocale
              localStorage.setItem('locale', nextLocale)
            }
          },
        )
      })
    })
  }

  return {
    provide: {
      i18n,
    },
  }
})
