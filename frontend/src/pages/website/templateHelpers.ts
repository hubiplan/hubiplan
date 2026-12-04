// Hilfen zu Abschnitts- und Seitenvorlagen (webseite-individueller W9), ohne Darstellung
import type { HomeSection } from '../../api/website.ts'

/** Eigene Abschnitte bekommen neue Schlüssel, damit nichts mit vorhandenen zusammenfällt */
export function freshKeys(sections: HomeSection[], taken: HomeSection[]): HomeSection[] {
  const used = new Set(taken.map((s) => s.key))
  return sections.map((s) => {
    if (!s.kind) return s
    let key: string
    do key = `c:${Math.random().toString(36).slice(2, 10)}`
    while (used.has(key))
    used.add(key)
    return { ...s, key }
  })
}

/** Ganze Seite aus einer Vorlage: feste Abschnitte, die es hier nicht gibt, fallen weg;
 * feste Abschnitte, die die Vorlage nicht nennt, bleiben ausgeschaltet am Ende. */
export function pageFrom(template: HomeSection[], current: HomeSection[]): HomeSection[] {
  const builtin = new Set(current.filter((s) => !s.kind).map((s) => s.key))
  const used = template.filter((s) => s.kind || builtin.has(s.key))
  const named = new Set(used.map((s) => s.key))
  const rest = current.filter((s) => !s.kind && !named.has(s.key)).map((s) => ({ ...s, on: false }))
  return [...freshKeys(used, []), ...rest]
}
