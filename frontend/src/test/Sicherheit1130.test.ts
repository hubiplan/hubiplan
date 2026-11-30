// Sicherheitsprüfung 29.11.2026, L-14: Dateiabrufe wie andere Anfragen; Anmeldeziel beim
// Abmelden vergessen.
import { afterEach, describe, expect, it, vi } from 'vitest'

import { requestBlob, setStepUpHandler } from '../api/client.ts'
import { forgetTarget, rememberTarget, rememberedTarget } from '../auth/loginTarget.ts'

afterEach(() => {
  vi.unstubAllGlobals()
  setStepUpHandler(null)
})

describe('Dateiabruf', () => {
  it('holt die Bestätigung nach und versucht es noch einmal', async () => {
    const answers = [
      new Response(JSON.stringify({ step_up: 'code' }), { status: 403 }),
      new Response('%PDF', { status: 200 }),
    ]
    const fetch = vi.fn(async () => answers.shift()!)
    vi.stubGlobal('fetch', fetch)
    const handler = vi.fn(async () => true)
    setStepUpHandler(handler)
    const blob = await requestBlob('GET', '/api/x.pdf')
    expect(await blob.text()).toBe('%PDF')
    expect(handler).toHaveBeenCalledOnce()
    expect(fetch).toHaveBeenCalledTimes(2)
  })
})

describe('Anmeldeziel', () => {
  it('ist nach dem Abmelden vergessen', () => {
    rememberTarget({ from: '/mitglieder/' })
    expect(rememberedTarget()).toBe('/mitglieder/')
    forgetTarget()
    expect(rememberedTarget()).toBe('/')
  })
})
