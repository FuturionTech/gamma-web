import { defineStore } from 'pinia'
import { ApiOfflineError } from '~/composables/useGraphql'

interface ContactRequestInput {
  first_name: string
  last_name: string
  email: string
  phone?: string
  subject?: string
  project_type?: string
  message: string
  locale?: string
}

interface ContactRequest {
  id: string
  first_name: string
  last_name: string
  email: string
  phone?: string
  subject?: string
  project_type?: string
  message: string
  status: string
  created_at: string
  updated_at: string
}

function encodeForm(data: Record<string, string>): string {
  return Object.entries(data)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&')
}

function isLocalhostClient(): boolean {
  if (!import.meta.client) return false
  return ['localhost', '127.0.0.1'].includes(window.location.hostname)
}

export const useContactStore = defineStore('contactStore', {
  state: () => ({
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async sendContactRequest(contactDetails: ContactRequestInput): Promise<ContactRequest> {
      this.loading = true
      this.error = null

      try {
        const { mutation } = useGraphql()

        const gqlMutation = `
          mutation CreateContactRequest($input: CreateContactRequestInput!) {
            createContactRequest(input: $input) {
              id
              first_name
              last_name
              email
              phone
              subject
              message
              status
              created_at
              updated_at
            }
          }
        `

        const data = await mutation<{ createContactRequest: ContactRequest }>(gqlMutation, {
          input: {
            first_name: contactDetails.first_name,
            last_name: contactDetails.last_name,
            email: contactDetails.email,
            phone: contactDetails.phone || null,
            subject: contactDetails.subject || null,
            message: contactDetails.message,
          },
        })

        const contactRequest = data.createContactRequest
        if (!contactRequest) {
          throw new Error('We could not confirm your submission. Please try again or email info@gammaneutral.com.')
        }

        return contactRequest
      } catch (error: any) {
        // Only fall back to Netlify Forms when the GraphQL endpoint itself is offline
        if (error instanceof ApiOfflineError) {
          const formPayload: Record<string, string> = {
            'form-name': 'contact',
            first_name: contactDetails.first_name,
            last_name: contactDetails.last_name,
            email: contactDetails.email,
            phone: contactDetails.phone || '',
            subject: contactDetails.subject || '',
            project_type: contactDetails.project_type || '',
            message: contactDetails.message,
            locale: contactDetails.locale || 'en',
          }

          let netlifyRes: Response
          try {
            netlifyRes = await fetch('/__forms.html', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: encodeForm(formPayload),
            })
          } catch {
            const msg = 'Unable to send your message right now. Please email us directly at info@gammaneutral.com.'
            this.error = msg
            throw new Error(msg)
          }

          if (netlifyRes.ok) {
            const now = new Date().toISOString()
            return {
              id: `nf-${Date.now()}`,
              ...contactDetails,
              status: 'RECEIVED',
              created_at: now,
              updated_at: now,
            }
          }

          // Local preview only: static HTML POST returns 404/405 outside Netlify edge
          if ((netlifyRes.status === 404 || netlifyRes.status === 405) && isLocalhostClient()) {
            const apiRes = await $fetch<{ ok: boolean; id: string }>('/api/contact', {
              method: 'POST',
              body: contactDetails,
            })
            if (apiRes?.ok) {
              const now = new Date().toISOString()
              return {
                id: apiRes.id,
                ...contactDetails,
                status: 'RECEIVED',
                created_at: now,
                updated_at: now,
              }
            }
          }

          const msg = 'Unable to send your message right now. Please email us directly at info@gammaneutral.com.'
          this.error = msg
          throw new Error(msg)
        }

        const errorMessage = error?.message || 'Failed to send your message. Please try again.'
        this.error = errorMessage
        throw new Error(errorMessage)
      } finally {
        this.loading = false
      }
    },
  },
})
