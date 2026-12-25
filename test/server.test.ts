import { fetch, setup } from '@nuxt/test-utils/e2e'
import { describe, expect, it } from 'vitest'

await setup({ server: true, browser: false })

const valid = { name: 'Ada', email: 'ada@example.com', message: 'Hello' }

// The contact limit is 10 requests a minute per IP, so each test uses its own IP.
async function post(body: string, ip: string, csrf = true) {
  const headers: Record<string, string> = { 'content-type': 'application/json', 'x-forwarded-for': ip }
  if (csrf) {
    const page = await fetch('/forms')
    headers.cookie = page.headers.get('set-cookie')!.split(';')[0]!
    headers['csrf-token'] = (await page.text()).match(/name="csrf-token" content="([^"]+)"/)![1]!
  }
  return () => fetch('/api/contact', { method: 'POST', headers, body })
}

describe('pages', () => {
  it.each(['/', '/forms', '/pickers', '/data', '/navigation', '/feedback', '/layout', '/nuxt'])(
    '%s renders with security headers',
    async (path) => {
      const response = await fetch(path)
      expect(response.status).toBe(200)
      expect(response.headers.get('content-security-policy')).toContain("script-src 'self' 'strict-dynamic' 'nonce-")
      expect(response.headers.get('strict-transport-security')).toContain('max-age=')
      expect(response.headers.get('x-content-type-options')).toBe('nosniff')
      expect(response.headers.get('x-frame-options')).toBe('SAMEORIGIN')
      expect(response.headers.get('x-powered-by')).toBeNull()
    }
  )

  it('uses a new script nonce for each request', async () => {
    const nonce = async () =>
      (await fetch('/')).headers.get('content-security-policy')!.match(/'nonce-([^']+)'/)![1]
    expect(await nonce()).not.toBe(await nonce())
  })

  it('returns 404 for unknown pages', async () => {
    expect((await fetch('/missing')).status).toBe(404)
  })
})

describe('contact endpoint', () => {
  it('accepts a valid message', async () => {
    const send = await post(JSON.stringify(valid), '10.0.0.1')
    expect((await send()).status).toBe(200)
  })

  it('rejects a missing CSRF token', async () => {
    const send = await post(JSON.stringify(valid), '10.0.0.2', false)
    expect((await send()).status).toBe(403)
  })

  it.each([{}, { ...valid, email: 'nope' }, { ...valid, name: 'x'.repeat(101) }, { ...valid, message: 5 }])(
    'rejects invalid input %#',
    async (body) => {
      const send = await post(JSON.stringify(body), '10.0.0.3')
      expect((await send()).status).toBe(422)
    }
  )

  it('rejects an oversized body', async () => {
    const send = await post(JSON.stringify({ ...valid, message: 'x'.repeat(20_000) }), '10.0.0.4')
    expect((await send()).status).toBe(413)
  })

  it('limits repeated requests', async () => {
    const send = await post(JSON.stringify(valid), '10.0.0.5')
    const statuses: number[] = []
    for (let i = 0; i < 15; i++) statuses.push((await send()).status)
    expect(statuses[0]).toBe(200)
    expect(statuses.at(-1)).toBe(429)
  })
})
