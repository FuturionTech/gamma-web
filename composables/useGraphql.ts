/**
 * Shared GraphQL composable for making queries/mutations
 * against the gamma-api GraphQL endpoint.
 *
 * Includes a retired-host check and client-only TTL circuit-breaker so
 * unreachable API endpoints fail instantaneously without triggering console
 * errors or shimmer stalls. Callers fall back cleanly to static bilingual data.
 */

export class ApiOfflineError extends Error {
  constructor(message = 'GraphQL endpoint offline') {
    super(message)
    this.name = 'ApiOfflineError'
  }
}

export const RETIRED_HOSTS = ['gamma-api.on-forge.com', 'gamma.ngrok.app'] as const

const OFFLINE_TTL_MS = 60_000
let apiOfflineUntil = 0

export function isRetiredEndpoint(endpoint: string): boolean {
  if (!endpoint || !endpoint.trim()) return true
  return RETIRED_HOSTS.some((host) => endpoint.includes(host))
}

function isEndpointDisabled(endpoint: string): boolean {
  if (isRetiredEndpoint(endpoint)) return true
  if (import.meta.client && Date.now() < apiOfflineUntil) return true
  return false
}

export function useGraphql() {
  const config = useRuntimeConfig()
  const endpoint = String(config.public.graphqlEndpoint || '').trim()

  function getCurrentLocale(): string {
    try {
      const { locale } = useI18n()
      if (locale.value) return locale.value
    } catch {
      // Outside component setup context
    }

    if (import.meta.client) {
      const saved = localStorage.getItem('locale')
      if (saved) return saved
    }

    return 'en'
  }

  async function query<T = any>(
    gqlQuery: string,
    variables: Record<string, unknown> = {},
  ): Promise<T> {
    if (isEndpointDisabled(endpoint)) {
      throw new ApiOfflineError()
    }

    let response: { data: T; errors?: { message: string }[] }
    try {
      response = await $fetch<{ data: T; errors?: { message: string }[] }>(
        endpoint,
        {
          method: 'POST',
          timeout: 4000,
          headers: {
            'Content-Type': 'application/json',
            'Accept-Language': getCurrentLocale(),
          },
          body: JSON.stringify({ query: gqlQuery, variables }),
        },
      )
    } catch (error: any) {
      const status = error?.response?.status ?? error?.statusCode
      // Trip TTL circuit-breaker on client only for transport/DNS/timeout errors (no HTTP status)
      if (!status) {
        if (import.meta.client) {
          apiOfflineUntil = Date.now() + OFFLINE_TTL_MS
        }
        throw new ApiOfflineError(error?.message || 'GraphQL endpoint unreachable')
      }
      throw error
    }

    if (response.errors?.length) {
      const msg = response.errors.map((e) => e.message).join(', ')
      throw new Error(msg)
    }

    return response.data
  }

  async function mutation<T = any>(
    gqlMutation: string,
    variables: Record<string, unknown> = {},
  ): Promise<T> {
    return query<T>(gqlMutation, variables)
  }

  return { query, mutation }
}
