// Formulare ohne Fassung schicken nur, was sich geändert hat (gleichzeitiges Bearbeiten).
import { describe, expect, it } from 'vitest'
import { changedOnly } from '../api/client.ts'

describe('changedOnly', () => {
  it('lässt unveränderte Angaben weg', () => {
    const loaded = { name: 'Kasse', limit: '50.00', units: [1, 2], date: null as string | null }
    expect(changedOnly(loaded, { ...loaded, limit: '80.00' })).toEqual({ limit: '80.00' })
    expect(changedOnly(loaded, { ...loaded })).toEqual({})
  })

  it('vergleicht Listen und verschachtelte Werte nach Inhalt', () => {
    const loaded = { units: [1, 2], checks: { a: { result: 'ok', note: '' } } }
    expect(
      changedOnly(loaded, { units: [1, 2], checks: { a: { result: 'ok', note: '' } } }),
    ).toEqual({})
    expect(changedOnly(loaded, { ...loaded, units: [2] })).toEqual({ units: [2] })
  })

  it('schickt auch geleerte Angaben', () => {
    expect(changedOnly({ date: '2026-01-01' as string | null }, { date: null })).toEqual({
      date: null,
    })
  })
})
