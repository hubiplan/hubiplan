// Name der Seite für Seitenkopf und Browser-Reiter (components/seitentitel.ts)
import { describe, expect, it } from 'vitest'
import { pageTitle } from '../components/seitentitel.ts'

const ohne = { overview: false, areaLabel: null }

describe('pageTitle', () => {
  it('im Bereich: Pfad von innen nach außen', () => {
    const trail = [
      { to: '/finanzen', label: 'Finanzen' },
      { to: '/finanzen/kasse', label: 'Kasse' },
    ]
    expect(pageTitle('/finanzen/kasse', trail, ohne)).toBe('Kasse · Finanzen')
  })

  it('Mein Konto: Unterseite mit Zusatz, die Hauptseite schlicht', () => {
    expect(pageTitle('/mein-konto/anmeldung', null, ohne)).toBe(
      'Anmeldung & Sicherheit · Mein Konto',
    )
    expect(pageTitle('/mein-konto', null, ohne)).toBe('Mein Konto')
  })

  it('Übersicht eines Bereichs, übrige Seiten, sonst nichts', () => {
    expect(
      pageTitle('/bereich/verwaltung', null, { overview: true, areaLabel: 'Verwaltung' }),
    ).toBe('Verwaltung')
    expect(pageTitle('/hilfe/begriffe', null, ohne)).toBe('Begriffe · Hilfe')
    expect(pageTitle('/unbekannt', null, ohne)).toBeNull()
  })
})
