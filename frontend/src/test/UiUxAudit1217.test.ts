// UI-/UX-Audit 17.12.2026, P1-Paket: Menü ohne Doppel (W-03), Mannschaften laden über die
// Schnittstelle (W-07), Rundschreiben in der Frist für die Zwei-Faktor-Anmeldung (W-02) und
// „Menüpunkt = Überschrift“ (X-01).
import { describe, expect, it } from 'vitest'
import { modules } from '../modules.tsx'
import modulesSource from '../modules.tsx?raw'
import { PERM } from '../api/orgs.ts'
import type { OrgSummary } from '../api/orgs.ts'
import { buildNavTree } from '../components/subnav.ts'
import { navTrail } from '../components/navTrail.ts'
import { circularsPaused, circularsVisible } from '../pages/circulars/access.ts'
import { settingsItems } from '../pages/settings/items.ts'
import { testOrg } from './fakeApi.ts'

const API = import.meta.glob(['../api/*.ts'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const NO_WS = { dept: null, portal: null }
const ALL_MODULES = [
  ...new Set([...modulesSource.matchAll(/modules\.includes\('([a-z_]+)'\)/g)].map((m) => m[1])),
]
const fullOrg = testOrg({
  modules: ALL_MODULES,
  permissions: Object.values(PERM),
  has_federation: true,
}) as unknown as OrgSummary

describe('W-03 Einstellungen ohne Doppel', () => {
  it('hängt die Reiter der Einstellungen nicht noch einmal unter den ersten Punkt', () => {
    const items = settingsItems(fullOrg)
    expect(items.length).toBeGreaterThan(2)
    const tree = buildNavTree('/einstellungen', items, [items])
    const all = (nodes: typeof tree): string[] => nodes.flatMap((n) => [n.to, ...all(n.children)])
    const tos = all(tree)
    expect(new Set(tos).size).toBe(tos.length)
    expect(tree.every((n) => n.children.length === 0)).toBe(true)
  })
})

describe('W-07 Schnittstelle', () => {
  it('ruft Verwaltungs- und Mitgliederschnittstelle immer unter /api/ auf', () => {
    const wrong = Object.entries(API).flatMap(([file, src]) =>
      [...src.matchAll(/[`'"]\/(orgs|portal|departments|me|platform)\//g)].map(
        (m) => `${file}: ${m[0]}`,
      ),
    )
    expect(wrong).toEqual([])
  })
})

describe('W-02 Rundschreiben in der Frist', () => {
  const board = (paused: string[]) =>
    testOrg({
      permissions: ['members.view', 'circulars.view'],
      paused_permissions: paused,
      has_federation: false,
    }) as unknown as OrgSummary

  it('zeigt den Menüpunkt, wenn das Verfassen nur ruht', () => {
    const org = board([PERM.circularsEdit])
    expect(circularsPaused(org)).toBe(true)
    expect(circularsVisible(org, null)).toBe(true)
  })

  it('zeigt ihn nicht, wenn das Recht ganz fehlt', () => {
    const org = board([])
    expect(circularsPaused(org)).toBe(false)
    expect(circularsVisible(org, null)).toBe(false)
  })
})

describe('X-01 Menüpunkt = Überschrift', () => {
  it('jeder Unterpunkt im Menü ist das letzte Glied des Pfads seiner Seite (= h1)', () => {
    const wrong: string[] = []
    for (const m of modules.filter((x) => x.visible(fullOrg, NO_WS))) {
      const children = m.children?.(fullOrg, NO_WS) ?? []
      for (const c of children) {
        const flat = !!m.flat || m.id === m.area
        const trail = navTrail(c.to, { path: m.path, label: m.label, flat }, children, [])
        // Nur wo der Unterpunkt im Menü steht: ohne flat steht dort der Menüpunkt selbst
        if (c.to === m.path && (!flat || c.label === 'Übersicht')) continue
        const last = trail.at(-1)?.label
        if (last !== c.label) wrong.push(`${m.label} › ${c.label}: Überschrift „${last}“`)
      }
    }
    expect(wrong).toEqual([])
  })

  it('der Unterpunkt mit dem Pfad des Menüpunkts gibt der Seite den Namen', () => {
    const trail = navTrail(
      '/mitglieder',
      { path: '/mitglieder', label: 'Mitglieder', flat: true },
      [
        { to: '/mitglieder', label: 'Mitgliederliste' },
        { to: '/mitglieder/haushalte', label: 'Haushalte' },
      ],
      [],
    )
    expect(trail.map((i) => i.label)).toEqual(['Mitglieder', 'Mitgliederliste'])
  })

  it('„Übersicht“ behält den Namen des Bereichs', () => {
    const trail = navTrail(
      '/finanzen',
      { path: '/finanzen', label: 'Finanzen', flat: true },
      [{ to: '/finanzen', label: 'Übersicht' }],
      [],
    )
    expect(trail.map((i) => i.label)).toEqual(['Finanzen'])
  })
})

// P3: leere Tabellenköpfe (W-11) und Pflichtfeld-Meldungen mit Feldnamen (W-14).
const TSX = import.meta.glob(['../**/*.tsx', '!../test/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

describe('W-11 Tabellenköpfe haben einen Namen', () => {
  it('kein leerer oder nur per aria-label benannter Tabellenkopf', () => {
    const funde: string[] = []
    for (const [file, src] of Object.entries(TSX)) {
      if (/<th\b[^>]*\/>/.test(src)) funde.push(`${file}: <th />`)
      if (/<th\b[^>]*>\s*<\/th>/.test(src)) funde.push(`${file}: <th></th>`)
      if (/<th\b[^>]*aria-label=/.test(src)) funde.push(`${file}: <th aria-label>`)
    }
    expect(funde).toEqual([])
  })
})

describe('W-14 Pflichtfeld nennt das Feld', () => {
  it('nimmt den Text der Beschriftung ohne Hinweise und Sternchen', async () => {
    const { fieldName, validityMessage } = await import('../components/formValidation.ts')
    document.body.innerHTML =
      '<label>Nachname * <small>wie im Ausweis</small><input required></label>' +
      '<label>Abteilung<select required><option value="">–</option></select></label>' +
      '<input aria-label="Betrag" required>'
    const [name, select, betrag] = Array.from(document.querySelectorAll('input, select')) as (
      HTMLInputElement | HTMLSelectElement
    )[]
    expect(fieldName(name)).toBe('Nachname')
    expect(validityMessage(name)).toBe('Bitte fülle „Nachname“ aus.')
    expect(validityMessage(select)).toBe('Bitte wähle bei „Abteilung“ etwas aus.')
    expect(fieldName(betrag)).toBe('Betrag')
    document.body.innerHTML = ''
  })
})

// Strukturelle Punkte: ruhende Rechte (S4) und Kurzdatum (X-02).
describe('S4 Ruhende Rechte', () => {
  it('zeigt Menüpunkte mit ruhendem Recht und kennzeichnet sie', async () => {
    const { moduleShown, modulePaused, rightPaused } = await import('../org/paused.ts')
    const org = testOrg({
      modules: ALL_MODULES,
      permissions: [PERM.circularsView],
      paused_permissions: [PERM.circularsEdit, PERM.financeEdit],
    }) as unknown as OrgSummary
    const circulars = modules.find((m) => m.id === 'rundschreiben')!
    expect(moduleShown(circulars, org, NO_WS)).toBe(true)
    expect(modulePaused(circulars, org, NO_WS)).toBe(true)
    expect(rightPaused(org, [PERM.financeEdit])).toBe(true)
    expect(rightPaused(org, [PERM.financeEdit, PERM.circularsView])).toBe(false)
    expect(rightPaused(org, [PERM.membersEdit])).toBe(false)
  })
})

describe('X-02 Kurzdatum', () => {
  it('Wochentag ohne Punkt, Tag und Monat in Berliner Zeit', async () => {
    const { shortDay } = await import('../components/calendar/time.ts')
    expect(shortDay('2026-12-27')).toBe('So 27.12.')
    expect(shortDay('2026-12-27T08:58:00Z')).toBe('So 27.12.')
    expect(shortDay('2026-12-26T23:30:00Z')).toBe('So 27.12.')
  })
})
