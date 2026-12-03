// Erfassen am Stand ohne Oberfläche (pages/competitions/standLogik.ts)
import { describe, expect, it } from 'vitest'
import type { MemberChoice, Scoring } from '../api/competitions.ts'
import {
  findHits,
  newStarter,
  pointsError,
  pointsValue,
  sameHits,
  storedHits,
  withoutStarter,
  withoutValue,
  withValue,
} from '../pages/competitions/standLogik.ts'
import type { Local, LocalStarter } from '../pages/competitions/standStore.ts'

const starter = (id: number, name: string, extra: Partial<LocalStarter> = {}): LocalStarter => ({
  id,
  name,
  club: '',
  guest: false,
  adult: false,
  membership: id + 100,
  unit: null,
  unit_name: 'Jägerzug',
  number: String(id),
  out_of_competition: false,
  presence: '',
  drawn_how: '',
  values: {},
  ...extra,
})

const member = (membership: number, name: string): MemberChoice => ({
  membership,
  name,
  birth_year: null,
  unit: 7,
  unit_name: 'Grenadiere',
})

const scoring = (extra: Partial<Scoring> = {}) =>
  ({ id: 3, decimals: 0, shots: 3, counted_shots: 0, max_per_shot: '10', ...extra }) as Scoring

const local = (starters: LocalStarter[]): Local => ({
  starters,
  members: [],
  ops: [],
  recent: [],
  savedAt: null,
})

describe('findHits', () => {
  const starters = [starter(1, 'Erika Muster'), starter(2, 'Max Beispiel')]
  const members = [member(101, 'Erika Muster'), member(300, 'Erika Neu')]

  it('leer ohne Suchtext', () => {
    expect(findHits('  ', starters, members)).toEqual([])
  })

  it('Starter, dann Mitglieder ohne Start, zuletzt ein Gast', () => {
    const hits = findHits('erika', starters, members)
    expect(hits.map((h) => h.kind)).toEqual(['starter', 'member', 'guest'])
    // Erika Muster startet schon (Mitgliedschaft 101): nur als Starter
    expect(hits[1]).toMatchObject({ member: { membership: 300 } })
    expect(hits[2]).toEqual({ kind: 'guest', name: 'erika' })
  })

  it('findet genau die Startnummer und alle Wörter in Name oder Untereinheit', () => {
    expect(findHits('2', starters, [])[0]).toMatchObject({ starter: { name: 'Max Beispiel' } })
    expect(findHits('max jäger', starters, []).map((h) => h.kind)).toEqual(['starter', 'guest'])
    expect(findHits('max grenadier', starters, []).map((h) => h.kind)).toEqual(['guest'])
  })
})

describe('Eingabe der Punkte', () => {
  it('Komma wird Punkt, leer bleibt erlaubt', () => {
    expect(pointsValue(' 27,5 ')).toBe('27.5')
    expect(pointsError('', scoring())).toBeNull()
  })

  it('meldet keine Zahl und mehr als Schüsse mal Höchstwert', () => {
    expect(pointsError('abc', scoring())).toBe('Bitte eine Zahl eingeben.')
    expect(pointsError('30', scoring())).toBeNull()
    expect(pointsError('31', scoring())).toBe('Höchstens 30.')
    // gezählte Schüsse gehen vor
    expect(pointsError('21', scoring({ counted_shots: 2 }))).toBe('Höchstens 20.')
    expect(pointsError('999', scoring({ max_per_shot: null }))).toBeNull()
  })
})

describe('Treffer', () => {
  it('gespeicherte Treffer als Zahlen, gleich nur bei gleicher Lage', () => {
    const s = starter(1, 'Erika Muster', {
      hits: { '3': [{ x: '1.5', y: '-2', spot: null, source: 'foto' }] },
    })
    const hits = storedHits(s, scoring())
    expect(hits).toEqual([{ x: 1.5, y: -2, spot: null, source: 'foto' }])
    expect(storedHits(s, scoring({ id: 4 }))).toEqual([])
    expect(sameHits(hits, [{ x: 1.5, y: -2 }])).toBe(true)
    expect(sameHits(hits, [{ x: 1.5, y: -1 }])).toBe(false)
    expect(sameHits(hits, [])).toBe(false)
  })
})

describe('neuer Schütze', () => {
  const units = [{ id: 7, name: 'Grenadiere' }]

  it('Mitglied: mit seiner Untereinheit, Auftrag nur mit der Mitgliedschaft', () => {
    const { starter: s, op } = newStarter(
      { kind: 'member', member: member(300, 'Erika Neu') },
      'k1',
      { club: 'egal', adult: true },
      units,
    )
    expect(s).toMatchObject({ key: 'k1', guest: false, adult: false, unit: 7, club: '' })
    expect(op).toEqual({ op: 'starter', client_key: 'k1', membership: 300 })
  })

  it('Gast: passt der Verein auf eine Untereinheit, gehört er zu ihr', () => {
    const { starter: s, op } = newStarter(
      { kind: 'guest', name: 'Gast Eins' },
      'k2',
      { club: 'grenadiere', adult: true },
      units,
    )
    expect(s).toMatchObject({ guest: true, adult: true, unit: 7, club: '' })
    expect(op).toEqual({
      op: 'starter',
      client_key: 'k2',
      name: 'Gast Eins',
      club: '',
      adult: true,
      unit: 7,
    })
    const fremd = newStarter(
      { kind: 'guest', name: 'Gast Zwei' },
      'k3',
      { club: 'SV Nachbarort', adult: false },
      units,
    )
    expect(fremd.starter).toMatchObject({ club: 'SV Nachbarort', unit: null })
  })
})

describe('Stand auf dem Gerät', () => {
  const at = '2026-12-03T10:00:00Z'

  it('Wert setzen: beim Starter (auch mit Gerätekennung) und vorn in „Zuletzt“', () => {
    const neu = starter(0, 'Gast', { key: 'k1' })
    let l = local([starter(1, 'Erika Muster'), neu])
    l = {
      ...l,
      recent: Array.from({ length: 10 }, (_, i) => ({ ref: i, name: 'x', value: '1', at })),
    }
    const nach = withValue(l, { ref: 'k1', name: 'Gast', value: '27', at }, 3)
    expect(nach.starters[1].values).toEqual({ 3: '27' })
    expect(nach.starters[0].values).toEqual({})
    expect(nach.recent).toHaveLength(10)
    expect(nach.recent[0]).toEqual({ ref: 'k1', name: 'Gast', value: '27', at })
  })

  it('Treffer ohne Wert: Treffer gespeichert, „Zuletzt“ unverändert', () => {
    const hits = [{ x: 1, y: 2, spot: null, source: 'tippen' as const }]
    const nach = withValue(
      local([starter(1, 'Erika')]),
      { ref: 1, name: 'Erika', value: '', at },
      3,
      hits,
    )
    expect(nach.starters[0].hits).toEqual({ 3: hits })
    expect(nach.recent).toEqual([])
  })

  it('Wert löschen und Starter entfernen nehmen ihn aus „Zuletzt“', () => {
    let l = withValue(
      local([starter(1, 'Erika'), starter(2, 'Max')]),
      { ref: 1, name: 'Erika', value: '9', at },
      3,
    )
    l = withValue(l, { ref: 2, name: 'Max', value: '8', at }, 3)
    const ohneWert = withoutValue(l, 1, 3)
    expect(ohneWert.starters[0].values).toEqual({ 3: '' })
    expect(ohneWert.recent.map((r) => r.ref)).toEqual([2])
    const ohne = withoutStarter(l, 2)
    expect(ohne.starters.map((s) => s.id)).toEqual([1])
    expect(ohne.recent.map((r) => r.ref)).toEqual([1])
  })
})
