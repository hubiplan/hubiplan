// Browser-Speicher nach dem Abmelden (Sicherheitsprüfung 13.12., niedrig 10)
import { beforeEach, describe, expect, it } from 'vitest'
import { loadViews, scrubViews, storeViews } from '../components/liste/savedViews.ts'
import { STORAGE_KEY, forgetStoredOrg } from '../org/storedOrg.ts'
import { forgetPreviewSessions, previewKey } from '../pages/website/previewSession.ts'

describe('Abmelden räumt den Browser-Speicher auf', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
  })

  it('nimmt Suchtexte aus gespeicherten Ansichten, Filter bleiben', () => {
    storeViews('mitglieder', 7, [{ name: 'Suche', params: { suche: 'Muster', status: 'aktiv' } }])
    storeViews('buchungen', 7, [{ name: 'Partner', params: { partner: 'Erika', konto: '3' } }])
    storeViews('mitglieder', 8, [{ name: 'Fremd', params: { suche: 'bleibt' } }])
    scrubViews(7)
    expect(loadViews('mitglieder', 7)).toEqual([{ name: 'Suche', params: { status: 'aktiv' } }])
    expect(loadViews('buchungen', 7)).toEqual([{ name: 'Partner', params: { konto: '3' } }])
    // Nur das abgemeldete Konto
    expect(loadViews('mitglieder', 8)[0].params).toEqual({ suche: 'bleibt' })
  })

  it('vergisst Einheit und Vorschau-Verbindung', () => {
    localStorage.setItem(STORAGE_KEY, 'd:3')
    sessionStorage.setItem(previewKey('abc'), '1')
    sessionStorage.setItem('anderes', 'bleibt')
    forgetStoredOrg()
    forgetPreviewSessions()
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
    expect(sessionStorage.getItem(previewKey('abc'))).toBeNull()
    expect(sessionStorage.getItem('anderes')).toBe('bleibt')
  })
})
