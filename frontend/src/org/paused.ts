// Ruhende Rechte (UI-/UX-Audit 17.12.2026, S4): Fehlt der zweite Faktor, ruhen Rechte nur.
// Menüpunkte bleiben sichtbar und tragen „ruht“; die Seite nennt den Grund und führt zur
// Einrichtung, statt „Kein Zugriff“ zu melden.
import type { OrgSummary } from '../api/orgs.ts'
import type { AppModule, Workspace } from '../modules.tsx'
import { circularsPaused } from '../pages/circulars/access.ts'

/** Die Einheit, wie sie mit eingerichteter Zwei-Faktor-Anmeldung aussähe; null: nichts ruht. */
export function withPausedRights(org: OrgSummary | null): OrgSummary | null {
  const paused = org?.paused_permissions ?? []
  if (!org || paused.length === 0) return null
  return { ...org, permissions: [...new Set([...org.permissions, ...paused])] }
}

/** Ruht eines der Rechte (und keines gilt)? Für Seiten, die eines von mehreren Rechten brauchen. */
export function rightPaused(org: OrgSummary | null, needed: string[]): boolean {
  if (!org || needed.some((p) => org.permissions.includes(p))) return false
  return needed.some((p) => (org.paused_permissions ?? []).includes(p))
}

/** Menüpunkt ist nur sichtbar, weil ein Recht ruht. */
export function modulePaused(m: AppModule, org: OrgSummary | null, ws: Workspace): boolean {
  if (m.id === 'rundschreiben') return circularsPaused(org)
  const full = withPausedRights(org)
  return !!full && !m.visible(org, ws) && m.visible(full, ws)
}

/** Menüpunkt zeigen: mit eigenen Rechten oder mit ruhenden (dann mit „ruht“). */
export function moduleShown(m: AppModule, org: OrgSummary | null, ws: Workspace): boolean {
  return m.visible(org, ws) || modulePaused(m, org, ws)
}
