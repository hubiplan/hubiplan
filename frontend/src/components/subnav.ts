// Unterpunkte einer Seite (früher Reiter im Inhalt) erscheinen in der Seitenleiste
// unter dem passenden Menüpunkt (Ralf 2026-10-28: Unterpunkte immer in der Seitenleiste;
// UX-Audit 31.10. W09). Seiten rufen weiter <Tabs items={…} /> auf; innerhalb des
// App-Rahmens meldet Tabs die Punkte hier an und zeichnet selbst nichts.
import { createContext, useContext, useLayoutEffect, useId } from 'react'

export interface SubNavItem {
  to: string
  label: string
  /** Arbeitsgruppe in der Seitenleiste, z. B. „Buchen“ bei Finanzen (Konzept S-01) */
  group?: { key: string; label: string; to?: string }
  /** Zwischenüberschrift: steht vor dem ersten Punkt eines neuen Abschnitts (VW-06) */
  section?: string
  /** Steht als Reiter im Inhalt, nicht im Menü (Konzept Web-Oberfläche W6: höchstens drei Ebenen) */
  tab?: boolean
}

export interface SubNavApi {
  set: (id: string, items: SubNavItem[] | null) => void
  /** Pfade, die das Menü des aktuellen Menüpunkts schon fest zeigt */
  fixed?: string[]
}

export const SubNavContext = createContext<SubNavApi | null>(null)

/** Höchstens so viele Unterpunkte stehen als Reiter im Inhalt; mehr bleiben im Menü */
export const MAX_TABS = 7

/**
 * Meldet Unterpunkte an; true, wenn das Menü sie zeigt. Wenige Unterpunkte ohne
 * Zwischenüberschriften, die das Menü nicht schon fest führt, erscheinen stattdessen als
 * Reiter im Inhalt (W6): Sie bleiben angemeldet, damit Pfadzeile und Seitentitel stimmen.
 */
export function useSubNav(items: SubNavItem[]): boolean {
  const api = useContext(SubNavContext)
  const id = useId()
  const set = api?.set
  const fixed = api?.fixed
  const inMenu =
    !!api &&
    (items.length > MAX_TABS ||
      items.some((i) => i.section) ||
      (!!fixed && items.every((i) => fixed.includes(i.to))))
  const key = JSON.stringify(inMenu ? items : items.map((i) => ({ ...i, tab: true })))
  useLayoutEffect(() => {
    if (!set) return
    set(id, JSON.parse(key) as SubNavItem[])
    return () => set(id, null)
  }, [set, id, key])
  return inMenu
}

export interface NavNode {
  to: string
  label: string
  group?: { key: string; label: string; to?: string }
  section?: string
  /** NavLink nur bei genau diesem Pfad aktiv */
  end: boolean
  children: NavNode[]
}

const covers = (parent: string, path: string) => path === parent || path.startsWith(`${parent}/`)

/**
 * Baut den Baum unter einem Menüpunkt: feste Unterpunkte des Moduls, darunter die
 * angemeldeten Unterpunkte der Seiten. Jede Gruppe hängt am tiefsten vorhandenen Punkt,
 * dessen Pfad ihren ersten Eintrag umfasst (sonst direkt am Modul).
 */
export function buildNavTree(
  modulePath: string,
  fixed: SubNavItem[],
  registered: SubNavItem[][],
): NavNode[] {
  const root: NavNode = { to: modulePath, label: '', end: false, children: [] }
  // Ein Punkt, unter dessen Pfad weitere Punkte stehen (z. B. Rechnungen und Mahnungen),
  // ist nur bei genau seinem Pfad aktiv
  root.children = fixed.map((c) => ({
    ...c,
    end: c.to === modulePath || fixed.some((o) => o.to.startsWith(`${c.to}/`)),
    children: [],
  }))
  const groups = registered
    .filter((g) => g.length > 0)
    .sort((a, b) => a[0].to.length - b[0].to.length)
  // Eine angemeldete Gruppe, deren Punkte das Menü schon fest führt (z. B. die Reiter der
  // Einstellungen), nicht noch einmal unter ihrem ersten Punkt einhängen (UI-/UX-Audit 17.12. W-03)
  const fixedTos = new Set(fixed.map((c) => c.to))
  for (const group of groups) {
    if (group.every((g) => fixedTos.has(g.to))) continue
    const first = group[0].to
    let anchor = root
    for (;;) {
      // „Übersicht“ hat oft denselben Pfad wie der Elternpunkt und umfasst sonst alles
      const next = anchor.children
        .filter((c) => covers(c.to, first) && (c.to !== anchor.to || c.to === first))
        .sort((a, b) => b.to.length - a.to.length)[0]
      if (!next || next === anchor) break
      anchor = next
    }
    // Gleiche Punkte wie schon vorhanden nicht doppelt zeigen
    const known = new Set(anchor.children.map((c) => c.to))
    if (group.every((g) => known.has(g.to))) continue
    if (anchor === root && root.children.length > 0 && !covers(modulePath, group[0].to)) continue
    // Der Punkt mit dem Pfad des Elternpunkts ist der Elternpunkt selbst (z. B. die Liste
    // unter „Rechnungen“): nicht doppelt zeigen, der Elternpunkt führt dorthin
    const own = anchor === root ? [] : group.filter((g) => g.to !== anchor.to)
    const items = anchor === root ? group : own
    // Unter dem Modul selbst braucht es mindestens zwei Punkte
    if (anchor === root && items.length < 2) continue
    anchor.children = items.map((g) => ({
      ...g,
      end: true,
      children: [],
    }))
  }
  return root.children
}

export type NavBlock =
  | { kind: 'item'; node: NavNode }
  | { kind: 'group'; key: string; label: string; to?: string; nodes: NavNode[] }

/** Folgen gleicher Gruppe zusammenfassen; Reihenfolge bleibt. */
export function groupNodes(nodes: NavNode[]): NavBlock[] {
  const blocks: NavBlock[] = []
  for (const node of nodes) {
    const last = blocks[blocks.length - 1]
    if (node.group && last?.kind === 'group' && last.key === node.group.key) {
      last.nodes.push(node)
    } else if (node.group) {
      blocks.push({ kind: 'group', ...node.group, nodes: [node] })
    } else {
      blocks.push({ kind: 'item', node })
    }
  }
  return blocks.map((b) =>
    b.kind === 'group' && b.nodes.length === 1 ? { kind: 'item', node: b.nodes[0] } : b,
  )
}

/** Gruppe, in der die aktuelle Seite liegt (tiefster passender Punkt). */
export function activeGroup(nodes: NavNode[], pathname: string): string | null {
  const path = pathname.replace(/(.)\/$/, '$1')
  // Die Gruppenseite selbst gehört zu ihrer Gruppe
  const page = nodes.find((n) => n.group?.to === path)
  if (page?.group) return page.group.key
  const hit = nodes.filter((n) => covers(n.to, path)).sort((a, b) => b.to.length - a.to.length)[0]
  return hit?.group?.key ?? null
}
