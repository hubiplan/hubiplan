// Gespeicherte Ansichten einer Liste (Web-Oberfläche W11): Filter, Sortierung und Spalten unter
// einem Namen, je Gerät im Browser und je Konto. Nichts davon geht an den Server.
// Ansichten können Suchtext enthalten (Namen): Ein anderes Konto am selben Browser bekommt
// sie deshalb nicht zu sehen (Sicherheitsprüfung 01.12.2026, FE-M1).

export interface SavedView<T> {
  name: string
  params: T
}

const PREFIX = 'hubiplan.ansichten.'
const key = (list: string, user: number) => `${PREFIX}k${user}.${list}`

/** Ansichten von vor der Bindung an ein Konto: Das erste Konto, das die Liste öffnet,
 *  übernimmt sie; danach liegt nichts mehr ohne Konto im Browser. */
function adoptUnbound(list: string, user: number): void {
  const old = localStorage.getItem(PREFIX + list)
  if (old === null) return
  if (localStorage.getItem(key(list, user)) === null) localStorage.setItem(key(list, user), old)
  localStorage.removeItem(PREFIX + list)
}

export function loadViews<T>(list: string, user: number): SavedView<T>[] {
  try {
    adoptUnbound(list, user)
    const raw = localStorage.getItem(key(list, user))
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed)
      ? (parsed as SavedView<T>[]).filter((v) => v && typeof v.name === 'string')
      : []
  } catch {
    return []
  }
}

export function storeViews<T>(list: string, user: number, views: SavedView<T>[]): void {
  try {
    if (views.length) localStorage.setItem(key(list, user), JSON.stringify(views))
    else localStorage.removeItem(key(list, user))
  } catch {
    // ohne Speicher gibt es eben keine gemerkten Ansichten
  }
}

/** Gleiche Angaben, egal in welcher Reihenfolge und ohne leere Werte. */
export function sameParams(a: object, b: object): boolean {
  const norm = (o: object) =>
    JSON.stringify(
      Object.entries(o)
        .filter(([, v]) => v !== '' && v !== undefined && v !== null)
        .sort(([x], [y]) => x.localeCompare(y)),
    )
  return norm(a) === norm(b)
}
