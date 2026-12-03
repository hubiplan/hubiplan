// Mitgliederliste ohne Oberfläche (pages/members/mitgliederListe.ts)
import { beforeEach, describe, expect, it } from 'vitest'
import {
  chipLabels,
  filterCount,
  levelTerms,
  LIST_KEY,
  loadColumns,
  loadListState,
  nextSort,
  pageSizeOf,
  saveColumns,
  sortDirection,
  toggledColumns,
} from '../pages/members/mitgliederListe.ts'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})

describe('gespeicherte Spalten und Auswahl', () => {
  it('Standardspalten, bis jemand wählt; kaputter Speicher fällt zurück', () => {
    expect(loadColumns()).toEqual(['member_type', 'birth_date', 'entry_date', 'departments'])
    saveColumns(toggledColumns(['email'], 'phone', true))
    expect(loadColumns()).toEqual(['email', 'phone'])
    expect(toggledColumns(['email', 'phone'], 'email', false)).toEqual(['phone'])
    localStorage.setItem('hubiplan.mitgliederliste.spalten', '{kaputt')
    expect(loadColumns()).toContain('member_type')
  })

  it('Auswahl je Verein für diese Sitzung', () => {
    expect(loadListState(5)).toBeNull()
    sessionStorage.setItem(LIST_KEY(5), JSON.stringify({ suche: 'Muster', page: 2 }))
    expect(loadListState(5)).toEqual({ suche: 'Muster', page: 2 })
    expect(loadListState(6)).toBeNull()
  })
})

describe('Seiten, Sortierung, Filter', () => {
  it('Seitengröße nur 10, 20 oder 50', () => {
    expect(pageSizeOf({ page_size: 20 }, 50)).toBe(20)
    expect(pageSizeOf({ page_size: 1000 }, 50)).toBe(50)
    expect(pageSizeOf({}, 10)).toBe(10)
  })

  it('gleiche Spalte kehrt um, andere beginnt aufsteigend', () => {
    expect(nextSort('name', 'name')).toBe('-name')
    expect(nextSort('-name', 'name')).toBe('name')
    expect(nextSort('name', 'eintritt')).toBe('eintritt')
    expect(sortDirection('name', 'name')).toBe('ascending')
    expect(sortDirection('-name', 'name')).toBe('descending')
    expect(sortDirection('name', 'eintritt')).toBeUndefined()
  })

  it('zählt gesetzte Filter, „alle“ beim Status nicht', () => {
    expect(filterCount({ status: 'aktiv' })).toBe(1)
    expect(filterCount({ status: 'alle' })).toBe(0)
    expect(filterCount({ status: 'alle', art: '3', haushalt: 'mit' })).toBe(2)
  })
})

describe('Chips', () => {
  it('beschriften Nummern mit Namen; Status springt auf „aktiv“ zurück', () => {
    const chips = chipLabels(
      {
        status: 'ehemalig',
        art: '3',
        typ: 'person',
        geschlecht: 'ohne',
        abteilung: '9',
        ehrentitel: '4',
        haushalt: 'ohne',
      },
      {
        types: [{ id: 3, name: 'Aktive' }],
        departments: [{ id: 9, name: 'Jägerzug' }],
        titles: null,
        unitTerm: 'Zug',
      },
    )
    expect(chips).toEqual([
      { key: 'status', label: 'ehemalige Mitglieder', reset: 'aktiv' },
      { key: 'art', label: 'Mitgliedsart: Aktive', reset: '' },
      { key: 'typ', label: 'nur Personen', reset: '' },
      { key: 'geschlecht', label: 'Geschlecht: ohne Angabe', reset: '' },
      { key: 'abteilung', label: 'Zug: Jägerzug', reset: '' },
      { key: 'ehrentitel', label: 'Ehrungen: …', reset: '' },
      { key: 'haushalt', label: 'ohne Haushalt und Firma', reset: '' },
    ])
    expect(chipLabels({ status: 'aktiv' }, { unitTerm: 'Zug' })).toEqual([])
  })

  it('mehrere Ebenen nennen alle Bezeichnungen, eine Ebene die übliche', () => {
    const terms = { Sg: 'Abteilung', pl: 'Abteilungen' }
    expect(levelTerms([{ label: 'Zug', label_plural: 'Züge', depth: 1 }], terms)).toEqual(terms)
    expect(
      levelTerms(
        [
          { label: 'Zug', label_plural: 'Züge', depth: 2 },
          { label: 'Korps', depth: 1 },
        ],
        terms,
      ),
    ).toEqual({ Sg: 'Korps / Zug', pl: 'Korps / Züge' })
  })
})
