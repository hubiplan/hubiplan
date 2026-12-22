import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { orgApi } from '../api/orgs.ts'
import type { OrgSummary } from '../api/orgs.ts'
import { portalApi } from '../api/portal.ts'
import type { DeptSummary, LeadingEntry, PortalEntry } from '../api/portal.ts'
import { useAuth } from '../auth/AuthContext.tsx'
import { ACTIVE_ORG_KEY } from '../auth/browserTraces.ts'
import { applyTheme, clearEarlyTheme, rememberTheme } from '../theme/theme.ts'
import { usePlatform } from '../theme/platform.ts'
import { t } from '../i18n/index.ts'
import { NoWorkspaceError } from './noWorkspace.ts'

const STORAGE_KEY = ACTIVE_ORG_KEY

// Ein Arbeitsbereich ist eine Organisation (Vorstand), eine Abteilung
// (Abteilungsrolle) oder der eigene Mitgliederbereich.
// Schlüssel: "7" (Organisation), "d:3" (Abteilung), "p:5" (Mitgliederbereich).

interface OrgState {
  orgs: OrgSummary[]
  departments: DeptSummary[]
  portal: PortalEntry[]
  /** „Meine Leitung“: eigene Leitungen, unabhängig von der gewählten Einheit */
  leading: LeadingEntry[]
  activeKey: string | null
  active: OrgSummary | null
  activeDept: DeptSummary | null
  activePortal: PortalEntry | null
  loading: boolean
  select: (key: number | string) => void
  refresh: () => Promise<void>
  can: (permission: string) => boolean
}

const OrgContext = createContext<OrgState | null>(null)

function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// Links können die Einheit mittragen: ?einheit=7 (Einheit) oder ?einheit=d:3 (Untereinheit).
// Ist sie erlaubt, wird sie gewählt; sonst gilt die zuletzt gewählte (UX-Audit 16.11. VW-10).
const LINK_PARAM = 'einheit'

function readLinked(): string | null {
  if (typeof window === 'undefined') return null
  const wanted = new URLSearchParams(window.location.search).get(LINK_PARAM)
  return wanted !== null && /^(d:)?\d+$/.test(wanted) ? wanted : null
}

function store(key: string) {
  try {
    localStorage.setItem(STORAGE_KEY, key)
  } catch {
    // ohne Speicher geht es auch
  }
}

interface Loaded {
  userId: number
  orgs: OrgSummary[]
  departments: DeptSummary[]
  portal: PortalEntry[]
  leading: LeadingEntry[]
}

async function loadAll(userId: number): Promise<Loaded> {
  const [orgs, contexts] = await Promise.all([
    orgApi.mine(),
    portalApi.contexts().catch(() => ({ departments: [], portal: [], leading: [] })),
  ])
  return {
    userId,
    orgs,
    departments: contexts.departments,
    portal: contexts.portal,
    leading: contexts.leading ?? [],
  }
}

/** Bereich zu einem Schlüssel, nur wenn er (noch) erlaubt ist */
function findUnit(
  { orgs, departments, portal }: Pick<Loaded, 'orgs' | 'departments' | 'portal'>,
  key: string | null,
) {
  if (!key) return null
  if (key.startsWith('d:')) {
    const d = departments.find((x) => `d:${x.id}` === key)
    return d ? { key, org: null, dept: d, portal: null } : null
  }
  if (key.startsWith('p:')) {
    const p = portal.find((x) => `p:${x.id}` === key)
    return p ? { key, org: null, dept: null, portal: p } : null
  }
  const o = orgs.find((x) => String(x.id) === key)
  return o ? { key, org: o, dept: null, portal: null } : null
}

export function OrgProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth()
  const themeApplied = useRef(false)
  // Liste merkt sich, für welchen Benutzer sie geladen wurde – nach einem
  // Benutzerwechsel erscheinen so nie kurz die Organisationen des vorherigen.
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [activeKey, setActiveKey] = useState<string | null>(() => readLinked() ?? readStored())
  // Rückfall, wenn die im Link genannte Einheit nicht erlaubt ist
  const [storedKey] = useState<string | null>(readStored)
  const userId = user?.id ?? null
  const unitOfAddress = usePlatform().unit

  const refresh = useCallback(async () => {
    if (userId === null) return
    setLoaded(await loadAll(userId))
  }, [userId])

  useEffect(() => {
    if (userId === null) return
    let alive = true
    loadAll(userId)
      .then((data) => alive && setLoaded(data))
      .catch(
        () => alive && setLoaded({ userId, orgs: [], departments: [], portal: [], leading: [] }),
      )
    return () => {
      alive = false
    }
  }, [userId])

  const loading = userId !== null && loaded?.userId !== userId
  const current = useMemo(
    () =>
      loaded && loaded.userId === userId
        ? loaded
        : {
            orgs: [] as OrgSummary[],
            departments: [] as DeptSummary[],
            portal: [] as PortalEntry[],
            leading: [] as LeadingEntry[],
          },
    [loaded, userId],
  )

  // Gespeicherten Bereich nur nehmen, wenn er noch erlaubt ist
  const resolved = useMemo(() => {
    const { orgs, departments, portal } = current
    // zuerst die gewählte (oder im Link genannte) Einheit, sonst die zuletzt gemerkte
    const chosen = findUnit(current, activeKey) ?? findUnit(current, storedKey)
    if (chosen) return chosen
    // Noch nichts gewählt: Einheit der aufgerufenen Adresse (White Label W7)
    if (unitOfAddress !== null && unitOfAddress !== undefined) {
      const o = orgs.find((x) => x.id === unitOfAddress)
      if (o) return { key: String(o.id), org: o, dept: null, portal: null }
      const d = departments.find((x) => x.id === unitOfAddress)
      if (d) return { key: `d:${d.id}`, org: null, dept: d, portal: null }
    }
    if (orgs[0]) return { key: String(orgs[0].id), org: orgs[0], dept: null, portal: null }
    if (departments[0])
      return { key: `d:${departments[0].id}`, org: null, dept: departments[0], portal: null }
    if (portal[0]) return { key: `p:${portal[0].id}`, org: null, dept: null, portal: portal[0] }
    return { key: null, org: null, dept: null, portal: null }
  }, [current, activeKey, storedKey, unitOfAddress])

  useEffect(() => {
    // Solange Sitzung und Einheiten laden, bleiben die beim Start gesetzten Farben der zuletzt
    // gewählten Einheit (public/farben-vorab.js) stehen; kein Zwischenstand in Instanzfarben
    if (authLoading || loading) return
    const theme = resolved.org?.theme ?? resolved.dept?.theme ?? resolved.portal?.theme ?? null
    // Ohne Einheit nur die Vorab-Farben entfernen: öffentliche Seiten setzen eigene Farben
    if (theme || themeApplied.current) {
      applyTheme(theme)
      themeApplied.current = true
    } else clearEarlyTheme()
    rememberTheme(theme)
  }, [resolved, authLoading, loading])

  const select = useCallback((key: number | string) => {
    const k = String(key)
    setActiveKey(k)
    store(k)
  }, [])

  // Die Einheit aus dem Link ist gewählt: merken und die Angabe aus der Adresse nehmen
  useEffect(() => {
    if (loading || userId === null) return
    const url = new URL(window.location.href)
    const wanted = url.searchParams.get(LINK_PARAM)
    if (wanted === null) return
    if (resolved.key === wanted) store(wanted)
    url.searchParams.delete(LINK_PARAM)
    window.history.replaceState(window.history.state, '', url)
  }, [loading, userId, resolved])

  const active = resolved.org
  const can = useCallback(
    (permission: string) => !!active && active.permissions.includes(permission),
    [active],
  )

  const value = useMemo(
    () => ({
      orgs: current.orgs,
      departments: current.departments,
      portal: current.portal,
      leading: current.leading,
      activeKey: resolved.key,
      active,
      activeDept: resolved.dept,
      activePortal: resolved.portal,
      loading,
      select,
      refresh,
      can,
    }),
    [current, resolved, active, loading, select, refresh, can],
  )
  return <OrgContext.Provider value={value}>{children}</OrgContext.Provider>
}

/** Wie useOrg, aber ohne Fehler außerhalb des OrgProviders (dann null). */
// oxlint-disable-next-line react/only-export-components
export function useOptionalOrg(): OrgState | null {
  return useContext(OrgContext)
}

// oxlint-disable-next-line react/only-export-components
export function useOrg(): OrgState {
  const ctx = useContext(OrgContext)
  if (!ctx) throw new Error(t('useOrg muss innerhalb von OrgProvider genutzt werden.'))
  return ctx
}

/** Aktive Organisation; nur in Seiten verwenden, die eine voraussetzen. */
// oxlint-disable-next-line react/only-export-components
export function useActiveOrg(): OrgSummary {
  const { active } = useOrg()
  if (!active) throw new NoWorkspaceError(t('Keine Einheit gewählt.'))
  return active
}

/** Aktive Abteilung; nur im Abteilungsbereich verwenden. */
// oxlint-disable-next-line react/only-export-components
export function useActiveDept(): DeptSummary {
  const { activeDept } = useOrg()
  if (!activeDept) throw new NoWorkspaceError(t('Keine aktive Abteilung.'))
  return activeDept
}
