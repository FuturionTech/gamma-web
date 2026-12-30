import { defineStore } from 'pinia'
import { getStaticFaqs } from '../data/staticFaqs'

export interface Faq {
  id: string
  question: string
  answer: string
  category: string | null
  is_active: boolean
}

export const useFaqStore = defineStore('faqStore', {
  state: () => ({
    faqs: [] as Faq[],
    loading: false,
    error: null as string | null,
    usingStatic: false,
  }),

  actions: {
    async fetchFaqs(limit = 20, locale = 'en') {
      this.loading = true
      this.error = null
      try {
        const { query } = useGraphql()
        const data = await query<{ faqs: Faq[] }>(
          `
          query Faqs($limit: Int) {
            faqs(limit: $limit) {
              id question answer category is_active
            }
          }
        `,
          { limit },
        )
        const active = (data.faqs ?? []).filter((f) => f.is_active)
        if (active.length > 0) {
          this.faqs = active
          this.usingStatic = false
        } else {
          this.faqs = getStaticFaqs(locale)
          this.usingStatic = true
        }
      } catch {
        this.faqs = getStaticFaqs(locale)
        this.usingStatic = true
        this.error = null
      } finally {
        this.loading = false
      }
    },
  },
})
