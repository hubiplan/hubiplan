// Modulverzeichnis (access/modules.py): einzige Quelle für Namen, Gruppen und Voraussetzungen
import { api } from './client.ts'

export interface ModuleInfo {
  id: string
  label: string
  description: string
  default: boolean
  requires: string[]
  requires_any: string[]
  org_types: string[]
}

export interface ModuleGroup {
  id: string
  label: string
  modules: ModuleInfo[]
}

/** Modul einer Einheit unter Einstellungen › Module */
export interface OrgModule {
  id: string
  label: string
  description: string
  requires: string[]
  requires_any: string[]
  released: boolean
  enabled: boolean
  needed_by: string[]
  /** Zusatzfunktionen, die die Einheit selbst schaltet */
  extras: { id: string; label: string; on: boolean }[]
}

export interface OrgModules {
  groups: { id: string; label: string; modules: OrgModule[] }[]
  changes?: { on: string[]; off: string[] }
  /** Vorschau: Einträge je ausgeschaltetem Modul, die erhalten bleiben */
  kept?: Record<string, number>
}

/** Vorlage beim Anlegen einer Einheit (wird nicht gespeichert) */
export interface ModuleTemplate {
  id: string
  label: string
  org_type: 'club' | 'federation'
  modules: string[]
  units: {
    label: string
    plural: string
    gender: string
    label_en: string
    plural_en: string
  } | null
  /** false: Menüpunkt für Untereinheiten ausblenden (z. B. reines Kassenbuch) */
  units_in_menu?: boolean
}

export const moduleApi = {
  directory: () => api.get<ModuleGroup[]>('/api/modules/'),
  templates: () => api.get<ModuleTemplate[]>('/api/modules/templates/'),
  ofOrg: (org: number) => api.get<OrgModules>(`/api/orgs/${org}/modules/`),
  setOrg: (org: number, enabled: string[], dryRun = false) =>
    api.patch<OrgModules>(`/api/orgs/${org}/modules/`, { enabled, dry_run: dryRun }),
  setExtras: (org: number, extras: Record<string, boolean>) =>
    api.patch<OrgModules>(`/api/orgs/${org}/modules/`, { extras }),
}

/** Alle Module der Gruppen in einer Liste */
export function flatModules(groups: ModuleGroup[] | null | undefined): ModuleInfo[] {
  return (groups ?? []).flatMap((g) => g.modules)
}

/** Module samt allem, was sie voraussetzen (wie im Backend) */
export function withRequirements(ids: string[], all: ModuleInfo[]): string[] {
  const byId = new Map(all.map((m) => [m.id, m]))
  const result = new Set(ids.filter((id) => byId.has(id)))
  let changed = true
  while (changed) {
    changed = false
    for (const id of [...result]) {
      const m = byId.get(id)!
      for (const need of m.requires) {
        if (!result.has(need)) {
          result.add(need)
          changed = true
        }
      }
      if (m.requires_any.length && !m.requires_any.some((x) => result.has(x))) {
        result.add(m.requires_any[0])
        changed = true
      }
    }
  }
  return [...result]
}

/** Ohne Module, deren Voraussetzung fehlt (wie im Backend) */
export function withoutDependents(ids: string[], all: ModuleInfo[]): string[] {
  const byId = new Map(all.map((m) => [m.id, m]))
  const result = new Set(ids.filter((id) => byId.has(id)))
  let changed = true
  while (changed) {
    changed = false
    for (const id of [...result]) {
      const m = byId.get(id)!
      const missing =
        m.requires.some((x) => !result.has(x)) ||
        (m.requires_any.length > 0 && !m.requires_any.some((x) => result.has(x)))
      if (missing) {
        result.delete(id)
        changed = true
      }
    }
  }
  return [...result]
}

/** Namen der Module, die ein Modul voraussetzt, für Hinweise */
export function requirementText(m: ModuleInfo, all: ModuleInfo[]): string {
  const name = (id: string) => all.find((x) => x.id === id)?.label ?? id
  const parts = m.requires.map(name)
  if (m.requires_any.length) parts.push(m.requires_any.map(name).join(' / '))
  return parts.join(', ')
}

/**
 * Module einer Gruppe in Anzeigereihenfolge: Ein Modul, das ein anderes derselben Gruppe
 * voraussetzt, steht eingerückt darunter (z. B. Schießsport unter Wettbewerbe). Das
 * Verzeichnis liefert die Voraussetzung schon vor den Modulen, die darauf aufbauen.
 */
export function moduleTree<M extends { id: string; requires: string[] }>(
  modules: M[],
): { module: M; child: boolean }[] {
  const ids = new Set(modules.map((m) => m.id))
  const top = modules.filter((m) => !m.requires.some((x) => ids.has(x)))
  const result: { module: M; child: boolean }[] = []
  const placed = new Set<string>()
  for (const parent of top) {
    result.push({ module: parent, child: false })
    placed.add(parent.id)
    for (const m of modules) {
      // unter der ersten Voraussetzung aus derselben Gruppe
      if (!placed.has(m.id) && m.requires.find((x) => ids.has(x)) === parent.id) {
        result.push({ module: m, child: true })
        placed.add(m.id)
      }
    }
  }
  // Voraussetzung in derselben Gruppe, die selbst eingerückt ist: hinten anhängen
  for (const m of modules) if (!placed.has(m.id)) result.push({ module: m, child: true })
  return result
}
