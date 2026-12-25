const limits = { name: 100, email: 254, message: 2000 }

// Demo endpoint: validates the form and stores nothing.
// CSRF, rate and size limits come from nuxt-security (see nuxt.config.ts).
export default defineEventHandler(async (event) => {
  const body = await readBody<unknown>(event)
  const fields = (typeof body === 'object' && body !== null ? body : {}) as Record<string, unknown>

  const errors: string[] = []
  for (const [field, max] of Object.entries(limits)) {
    const value = fields[field]
    if (typeof value !== 'string' || !value.trim()) errors.push(`${field} is required`)
    else if (value.length > max) errors.push(`${field} must be at most ${max} characters`)
  }
  if (!errors.length && !/^[^\s@]+@[^\s@]+$/.test(fields.email as string)) {
    errors.push('email is not valid')
  }
  if (errors.length) {
    throw createError({ status: 422, statusText: 'Invalid form', data: { errors } })
  }
  return { ok: true }
})
