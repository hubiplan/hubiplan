// Erfassen am Stand ohne Oberfläche: Suche, Prüfung der Eingabe, neue Schützen und wie eine
// Eingabe den Stand auf dem Gerät ändert. StandPanel ruft diese Funktionen nur auf; so lassen
// sie sich ohne Bildschirm prüfen (test/StandLogik.test.ts).
import {
  foldName,
  showValue,
  type MemberChoice,
  type Scoring,
  type Starter,
  type SyncOp,
} from '../../api/competitions.ts'
import { t } from '../../i18n/index.ts'
import type { PadHit } from './TargetPad.tsx'
import { guestOrigin, type Local, type LocalStarter } from './standStore.ts'
import type { Hit } from './standHits.tsx'

/** Verweis auf einen Starter: Gerätekennung neuer Starter, sonst die Nummer vom Server */
export type StarterRef = number | string

export const refOf = (s: LocalStarter): StarterRef => s.key ?? s.id

/** Treffer der Suche: bis zu acht Starter (Name, Untereinheit oder genaue Startnummer), bis
 * zu acht Mitglieder, die noch nicht starten, und immer ein neuer Gast mit dem Suchtext. */
export function findHits(query: string, starters: LocalStarter[], members: MemberChoice[]): Hit[] {
  const text = query.trim()
  const q = foldName(text)
  if (!q) return []
  const words = q.split(/\s+/)
  const match = (name: string, extra = '') => {
    const hay = foldName(t('{name} {extra}', { name, extra }))
    return words.every((w) => hay.includes(w))
  }
  const startersHit = starters
    .filter((s) => s.number === text || match(s.name, s.unit_name))
    .slice(0, 8)
    .map((s): Hit => ({ kind: 'starter', starter: s }))
  const taken = new Set(starters.map((s) => s.membership).filter(Boolean))
  const membersHit = members
    .filter((m) => !taken.has(m.membership) && match(m.name, m.unit_name))
    .slice(0, 8)
    .map((m): Hit => ({ kind: 'member', member: m }))
  return [...startersHit, ...membersHit, { kind: 'guest', name: text }]
}

/** Schon getippte Treffer eines Starters in dieser Wertung */
export function storedHits(s: Starter | null, scoring: Scoring | undefined): PadHit[] {
  if (!s || !scoring) return []
  return (s.hits?.[String(scoring.id)] ?? []).map((h) => ({
    x: Number(h.x),
    y: Number(h.y),
    spot: h.spot,
    source: h.source,
  }))
}

export function sameHits(a: PadHit[], b: PadHit[]): boolean {
  return a.length === b.length && a.every((h, i) => h.x === b[i].x && h.y === b[i].y)
}

/** Eingegebene Punkte mit Punkt statt Komma; leer heißt „nur eintragen“ */
export const pointsValue = (points: string) => points.trim().replace(',', '.')

/** Fehlermeldung zur Eingabe oder null: keine Zahl, oder mehr als Schüsse × Höchstwert */
export function pointsError(value: string, scoring: Scoring): string | null {
  if (value === '') return null
  if (!Number.isFinite(Number(value))) return t('Bitte eine Zahl eingeben.')
  const max = scoring.max_per_shot
    ? Number(scoring.max_per_shot) * (scoring.counted_shots || scoring.shots || 0)
    : 0
  if (max && Number(value) > max) return t('Höchstens {x}.', { x: showValue(String(max), 0) })
  return null
}

/** Neuer Schütze aus einem Treffer der Suche: Starter für die Anzeige und der Auftrag an den
 * Server. ``key`` ist die Gerätekennung, unter der weitere Eingaben auf ihn verweisen. */
export function newStarter(
  c: Exclude<Hit, { kind: 'starter' }>,
  key: string,
  guest: { club: string; adult: boolean },
  units: { id: number; name: string }[],
): { starter: LocalStarter & { key: string }; op: SyncOp } {
  const name = c.kind === 'member' ? c.member.name : c.name
  const origin = guestOrigin(guest.club, units)
  const starter: LocalStarter & { key: string } = {
    id: 0,
    key,
    name,
    club: c.kind === 'guest' ? origin.club : '',
    guest: c.kind === 'guest',
    adult: c.kind === 'guest' && guest.adult,
    membership: c.kind === 'member' ? c.member.membership : null,
    unit: c.kind === 'member' ? c.member.unit : origin.unit,
    unit_name: c.kind === 'member' ? c.member.unit_name : origin.unit_name,
    number: '',
    out_of_competition: false,
    presence: '',
    drawn_how: '',
    values: {},
  }
  const op: SyncOp =
    c.kind === 'member'
      ? { op: 'starter', client_key: key, membership: c.member.membership }
      : {
          op: 'starter',
          client_key: key,
          name,
          club: origin.club,
          adult: guest.adult,
          unit: origin.unit,
        }
  return { starter, op }
}

/** Wert eines Starters gesetzt: steht vorn in „Zuletzt“ (höchstens zehn) */
export function withValue(
  l: Local,
  entry: { ref: StarterRef; name: string; value: string; at: string },
  scoringId: number,
  hits?: NonNullable<Starter['hits']>[string],
): Local {
  return {
    ...l,
    starters: l.starters.map((s) =>
      refOf(s) === entry.ref
        ? {
            ...s,
            values: { ...s.values, [scoringId]: entry.value },
            ...(hits ? { hits: { ...s.hits, [scoringId]: hits } } : {}),
          }
        : s,
    ),
    recent: entry.value ? [entry, ...l.recent].slice(0, 10) : l.recent,
  }
}

/** Wert gelöscht: Der Starter steht wieder unter „Noch offen“ und fällt aus „Zuletzt“ */
export function withoutValue(l: Local, ref: StarterRef, scoringId: number): Local {
  return {
    ...l,
    starters: l.starters.map((x) =>
      refOf(x) === ref ? { ...x, values: { ...x.values, [scoringId]: '' } } : x,
    ),
    recent: l.recent.filter((r) => r.ref !== ref),
  }
}

export function withoutStarter(l: Local, ref: StarterRef): Local {
  return {
    ...l,
    starters: l.starters.filter((x) => refOf(x) !== ref),
    recent: l.recent.filter((r) => r.ref !== ref),
  }
}
