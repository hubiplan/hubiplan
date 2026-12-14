// Vorladen nach der Anmeldung (Leistung 14.12.2026): nur Bereiche, die die Person im Menü
// sieht; öffentliche Seiten (Bereich null) nie; Seiten ohne Bereich wie bisher.
import { describe, expect, it, vi } from 'vitest'

describe('Seiten schonend vorladen', () => {
  it('lädt nur sichtbare Bereiche und nie öffentliche Seiten', async () => {
    vi.resetModules()
    const { lazyPage, preloadPagesGently } = await import('../lazyPages.ts')
    const geladen: string[] = []
    const seite = (name: string) => () => {
      geladen.push(name)
      return Promise.resolve({ [name]: () => null })
    }
    lazyPage(seite('Finanzen'), 'Finanzen', '/finanzen')
    lazyPage(seite('Musik'), 'Musik', '/musik')
    lazyPage(seite('Oeffentlich'), 'Oeffentlich', null)
    lazyPage(seite('Konto'), 'Konto')
    vi.useFakeTimers()
    try {
      preloadPagesGently((bereich) => bereich === '/finanzen')
      await vi.runAllTimersAsync()
    } finally {
      vi.useRealTimers()
    }
    expect(geladen.sort()).toEqual(['Finanzen', 'Konto'])
  })
})
