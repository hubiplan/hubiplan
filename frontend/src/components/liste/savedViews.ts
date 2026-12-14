// Gespeicherte Ansichten einer Liste (Web-Oberfläche W11): Filter, Sortierung und Spalten unter
// einem Namen, je Gerät im Browser und je Konto. Nichts davon geht an den Server.
// Ein anderes Konto am selben Browser bekommt sie nicht zu sehen (Sicherheitsprüfung 01.12.2026,
// FE-M1); Suchtext merkt sich eine Ansicht nicht (Prüfung 13.12.2026, Nr. 10).

export interface SavedView<T> {
  name: string
  params: T
}

const PREFIX = 'hubiplan.ansichten.'
/** Freitext (Suchbegriffe, Namen von Zahlungspartnern) bleibt nicht im Browser: Auf einem
 *  geteilten Vereinsrechner stünden sonst Namen im Speicher (Prüfung 13.12., Nr. 10). */
const FREE_TEXT = ['suche', 'partner']

function withoutFreeText<T>(params: T): T {
  if (!params || typeof params !== 'object') return params
  const rest = { ...(params as Record<string, unknown>) }
  for (const k of FREE_TEXT) delete rest[k]
  return rest as T
}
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
      ? (parsed as SavedView<T>[])
          .filter((v) => v && typeof v.name === 'string')
          .map((v) => ({ ...v, params: withoutFreeText(v.params) }))
      : []
  } catch {
    return []
  }
}

export function storeViews<T>(list: string, user: number, views: SavedView<T>[]): void {
  try {
    if (views.length)
      localStorage.setItem(
        key(list, user),
        JSON.stringify(views.map((v) => ({ ...v, params: withoutFreeText(v.params) }))),
      )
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

/** Beim Abmelden: Suchtext älterer Ansichten aller Konten aus dem Browser entfernen. */
export function scrubViews(): void {
  try {
    for (const k of Object.keys(localStorage)) {
      if (!k.startsWith(PREFIX)) continue
      const parsed: unknown = JSON.parse(localStorage.getItem(k) ?? '[]')
      if (!Array.isArray(parsed)) continue
      localStorage.setItem(
        k,
        JSON.stringify(
          (parsed as SavedView<unknown>[]).map((v) => ({
            ...v,
            params: withoutFreeText(v.params),
          })),
        ),
      )
    }
  } catch {
    // ohne Speicher nichts zu tun
  }
}
