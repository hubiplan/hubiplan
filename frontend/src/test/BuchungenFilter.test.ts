// Kasse › Buchungen ohne Oberfläche (pages/finance/bookingsFilter.ts)
import { describe, expect, it } from 'vitest'
import {
  detailValue,
  filterChipLabels,
  filterFromParams,
  filterValues,
  parseDetail,
  withFilter,
  withFilters,
} from '../pages/finance/bookingsFilter.ts'

const p = (s: string) => new URLSearchParams(s)

describe('Filter aus der Adresse', () => {
  it('ohne Jahr das laufende Geschäftsjahr, solange es noch lädt leer', () => {
    expect(filterFromParams(p(''), 2026)).toMatchObject({
      jahr: '2026',
      page: 1,
      ohne_beleg: false,
    })
    expect(filterFromParams(p('')).jahr).toBe('')
    expect(filterFromParams(p('jahr=2025&seite=3&ohne_beleg=1&konto=4'), 2026)).toMatchObject({
      jahr: '2025',
      page: 3,
      ohne_beleg: true,
      konto: '4',
    })
  })

  it('ein Filter beginnt auf Seite 1, Blättern behält sie', () => {
    expect(withFilter(p('seite=3&konto=4'), 'art', 'income').toString()).toBe('konto=4&art=income')
    expect(withFilter(p('seite=3&konto=4'), 'konto', '').toString()).toBe('')
    expect(withFilter(p('seite=3&konto=4'), 'seite', '4').toString()).toBe('seite=4&konto=4')
  })

  it('alle Filter auf einmal lassen Jahr und geöffnete Buchung stehen', () => {
    const next = withFilters(p('jahr=2025&seite=2&konto=4&buchung=12'), { suche: 'Miete' })
    expect(next.toString()).toBe('jahr=2025&buchung=12&suche=Miete')
    expect(filterValues(next)).toMatchObject({ suche: 'Miete', konto: '', partner: '' })
  })
})

describe('geöffnete Buchung', () => {
  it('Nummer oder neue Buchung einer Art', () => {
    expect(parseDetail('12')).toEqual({ openedId: 12, newKind: undefined })
    expect(parseDetail('neu-ausgabe')).toEqual({ openedId: null, newKind: 'expense' })
    expect(parseDetail('neu-unbekannt')).toEqual({ openedId: null, newKind: undefined })
    expect(parseDetail(null)).toEqual({ openedId: null, newKind: undefined })
    expect(detailValue('transfer')).toBe('neu-umbuchung')
    expect(detailValue({ id: 7 })).toBe('7')
  })
})

describe('Chips', () => {
  it('beschriften Nummern mit Namen, „…“ solange sie laden', () => {
    const filter = filterFromParams(
      p('suche=Miete&konto=4&kategorie=9&art=expense&bereich=-&veranstaltung=2&ohne_beleg=1'),
      2026,
    )
    const labels = filterChipLabels(filter, {
      accounts: [{ id: 4, name: 'Kasse' }],
      projects: [{ id: 2, name: 'Schützenfest' }],
    })
    expect(labels).toEqual([
      { key: 'suche', label: 'Suche: Miete' },
      { key: 'konto', label: 'Konto: Kasse' },
      { key: 'kategorie', label: 'Kategorie: …' },
      { key: 'art', label: 'Art: Ausgabe' },
      { key: 'bereich', label: 'steuerlicher Bereich: ohne Zuordnung' },
      { key: 'veranstaltung', label: 'Veranstaltung: Schützenfest' },
      { key: 'ohne_beleg', label: 'ohne Beleg' },
    ])
    expect(filterChipLabels(filterFromParams(p(''), 2026), {})).toEqual([])
  })
})
