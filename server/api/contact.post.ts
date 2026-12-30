import { defineEventHandler, readBody, createError, getRequestHeader } from 'h3'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default defineEventHandler(async (event) => {
  const host = String(getRequestHeader(event, 'host') || '')
  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)

  // Netlify handles production submissions directly via /__forms.html at the edge.
  // Never silently discard non-local submissions with a fake 200 OK.
  if (!isLocal) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Contact endpoint unavailable. Please email info@gammaneutral.com.',
    })
  }

  const body = await readBody<{
    first_name?: string
    last_name?: string
    email?: string
    phone?: string
    subject?: string
    project_type?: string
    message?: string
    locale?: string
  }>(event)

  const firstName = String(body?.first_name || '').trim()
  const lastName = String(body?.last_name || '').trim()
  const email = String(body?.email || '').trim()
  const message = String(body?.message || '').trim()

  if (!firstName || !lastName || !email || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please complete all required fields.',
    })
  }

  if (!EMAIL_RE.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide a valid email address.',
    })
  }

  return {
    ok: true,
    id: `local-${Date.now()}`,
  }
})
