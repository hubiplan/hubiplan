// Prüfung 13.12.2026, Nr. 10: Beim Abmelden bleiben keine Einheit, Vorschauverbindung oder
// Suchbegriffe im Browser; gemerkte Ansichten merken sich keinen Freitext.
import { beforeEach, describe, expect, it } from 'vitest'

import { ACTIVE_ORG_KEY, PREVIEW_PREFIX, clearBrowserTraces } from '../auth/browserTraces.ts'
import { loadViews, storeViews } from '../components/liste/savedViews.ts'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})

describe('Browserspeicher', () => {
  it('Ansichten speichern keinen Suchtext', () => {
    storeViews('mitglieder.7', 3, [
      { name: 'Aktive', params: { status: 'aktiv', suche: 'Muster' } },
    ])
    expect(localStorage.getItem('hubiplan.ansichten.k3.mitglieder.7')).not.toContain('Muster')
    expect(loadViews('mitglieder.7', 3)).toEqual([{ name: 'Aktive', params: { status: 'aktiv' } }])
  })

  it('Abmelden räumt auf', () => {
    localStorage.setItem(ACTIVE_ORG_KEY, '7')
    sessionStorage.setItem(`${PREVIEW_PREFIX}abc`, '1')
    sessionStorage.setItem('anderes', '1')
    localStorage.setItem(
      'hubiplan.ansichten.k3.buchungen.7',
      JSON.stringify([{ name: 'Alt', params: { konto: '2', partner: 'Erika Muster' } }]),
    )
    clearBrowserTraces()
    expect(localStorage.getItem(ACTIVE_ORG_KEY)).toBeNull()
    expect(sessionStorage.getItem(`${PREVIEW_PREFIX}abc`)).toBeNull()
    expect(sessionStorage.getItem('anderes')).toBe('1')
    const kept = localStorage.getItem('hubiplan.ansichten.k3.buchungen.7') ?? ''
    expect(kept).toContain('Alt')
    expect(kept).not.toContain('Muster')
  })
})
