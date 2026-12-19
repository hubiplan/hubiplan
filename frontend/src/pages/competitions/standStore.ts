// Speicher des Standmodus auf dem Gerät: Starter, Mitglieder, Warteschlange und (beim
// Vogelschießen) der letzte Stand vom Server. Eingaben landen erst hier und gleichen
// sich bei Empfang selbst ab (Schießstände im Keller, Ralf 2026-11-01).
import { useEffect, useRef, useState } from 'react'
import type {
  BirdState,
  CompetitionStatus,
  MemberChoice,
  ShootOff,
  Standings,
  Starter,
  StandApi,
  SyncOp,
  SyncResult,
} from '../../api/competitions.ts'
import { errorMessage } from '../../components/forms.ts'
import { t, tn } from '../../i18n/index.ts'
import {
  isStandNetworkError,
  loadStandCache,
  rememberStandPending,
  revokeStandCache,
  saveStandCache,
  standCacheAllowed,
  standRevision,
  subscribeStandCache,
} from '../../api/standCache.ts'

export type LocalStarter = Starter & { key?: string | null }

export interface Local {
  /** Starter mit Werten; neue Starter tragen ihre Gerätekennung als ``key`` */
  starters: LocalStarter[]
  members: MemberChoice[]
  ops: SyncOp[]
  recent: { ref: number | string; name: string; value: string; at: string }[]
  savedAt: string | null
  bird?: BirdState | null
  status?: CompetitionStatus
  /** Zähler fürs Zurücksetzen, wie ihn der Server zuletzt gemeldet hat */
  generation?: number
  /** Stechen und Ranglisten vom letzten Abgleich, für die Arbeit ohne Netz */
  shootoffs?: ShootOff[]
  shootoffKeys?: Record<string, number>
  standings?: Pick<Standings, 'scorings' | 'open_shootoffs'>
}

const emptyLocal = (): Local => ({ starters: [], members: [], ops: [], recent: [], savedAt: null })

export function mergePending(server: Starter[], l: Local): LocalStarter[] {
  // Noch nicht abgeglichene Starter und Eingaben des Geräts über den Stand des Servers legen
  const out: LocalStarter[] = server.map((s) => ({ ...s }))
  const pendingKeys = new Set(
    l.ops.filter((o) => o.op === 'starter').map((o) => (o as { client_key: string }).client_key),
  )
  for (const s of l.starters)
    if (s.key && pendingKeys.has(s.key) && !out.some((x) => x.key === s.key)) out.push(s)
  const find = (ref: number | string) => out.find((x) => x.id === ref || (!!x.key && x.key === ref))
  for (const o of l.ops) {
    if (o.op === 'starter_delete') {
      const s = find(o.starter)
      if (s) out.splice(out.indexOf(s), 1)
    } else if (o.op === 'score') {
      const s = find(o.starter)
      if (s) s.values = { ...s.values, [o.scoring]: o.value ?? '' }
    } else if (o.op === 'hits') {
      // Wert und Treffer hat das Gerät beim Eingeben schon ausgerechnet: bis zum Abgleich
      // bleiben sie über dem Stand des Servers sichtbar (01.12.2026, FE-M7)
      const s = find(o.starter)
      const own = l.starters.find((x) => x.id === o.starter || (!!x.key && x.key === o.starter))
      const value = own?.values[o.scoring]
      const hits = own?.hits?.[o.scoring]
      if (s && value !== undefined) s.values = { ...s.values, [o.scoring]: value }
      if (s && hits) s.hits = { ...s.hits, [o.scoring]: hits }
    } else if (o.op === 'starter_update') {
      const s = find(o.starter)
      if (s) {
        if (o.number !== undefined) s.number = o.number
        if (o.presence !== undefined) s.presence = o.presence
      }
    } else if (o.op === 'draw') {
      const s = find(o.starter)
      if (s && o.number !== null) s.number = String(o.number)
    }
  }
  return out
}

export interface Conflict {
  name: string
  value?: string
  number?: number
  note?: string
}

/** Standmodus-Speicher mit Abgleich alle 15 s, beim Wiederkehren des Netzes und nach jeder
 * Eingabe. ``describe`` nennt eine Eingabe für Fehlermeldungen. */
export function useStandStore(
  api: StandApi,
  describe: (op: SyncOp, l: Local) => string,
  onConflicts?: (c: Conflict[]) => void,
  /** auch ohne eigene Eingaben regelmäßig den Stand holen (Vogelschießen live) */
  refresh = false,
) {
  const [local, setLocal] = useState<Local>(
    () => loadStandCache<Local>(api.key, 'local') ?? emptyLocal(),
  )
  const [online, setOnline] = useState(typeof navigator === 'undefined' ? true : navigator.onLine)
  const [syncError, setSyncError] = useState<string | null>(null)
  const [storageFailed, setStorageFailed] = useState(false)
  const localRef = useRef(local)
  const syncing = useRef(false)
  const pushed = useRef(0)
  const conflictsRef = useRef(onConflicts)
  const lifetime = useRef(standRevision())
  const alive = useRef(true)
  const valid = () => alive.current && lifetime.current === standRevision()
  useEffect(() => {
    alive.current = true
    const off = subscribeStandCache(() => {
      if (lifetime.current === standRevision()) return
      const pending = localRef.current.ops.length
      localRef.current = emptyLocal()
      setLocal(emptyLocal())
      setSyncError(
        t(
          'Der Standzugang wurde beendet. {n} nicht übertragene Eingaben wurden entfernt. Bitte erneut verbinden.',
          { n: pending },
        ),
      )
    })
    return () => {
      alive.current = false
      rememberStandPending(api.key, 0)
      off()
    }
  }, [])
  useEffect(() => {
    conflictsRef.current = onConflicts
  })

  useEffect(() => {
    localRef.current = local
    rememberStandPending(api.key, valid() ? local.ops.length : 0)
    if (valid() && local.ops.length && !saveStandCache(api.key, 'local', local, lifetime.current)) {
      setStorageFailed(true)
    } else if (valid()) {
      saveStandCache(api.key, 'local', local, lifetime.current)
      // Ergebnis des Schreibens in den Gerätespeicher, erst im Effekt bekannt
      // oxlint-disable-next-line react/set-state-in-effect
      setStorageFailed(false)
    }
  }, [api.key, local])

  function apply(res: SyncResult, sent: number) {
    setLocal((l) => {
      // Was während des Abgleichs dazukam, bleibt in der Warteschlange
      // Zurückgesetzt: alles von vorher auf dem Gerät verwerfen
      const reset =
        res.generation !== undefined &&
        l.generation !== undefined &&
        res.generation !== l.generation
      const rest = reset ? [] : l.ops.slice(sent)
      return {
        ...l,
        ops: rest,
        recent: reset ? [] : l.recent,
        starters: mergePending(res.starters, { ...l, ops: rest }),
        bird: res.bird ?? l.bird,
        shootoffs: reset ? res.shootoffs : (res.shootoffs ?? l.shootoffs),
        shootoffKeys: res.shootoff_keys ?? l.shootoffKeys,
        status: res.status ?? l.status,
        generation: res.generation ?? l.generation,
        savedAt: new Date().toISOString(),
      }
    })
  }

  async function sync(force = false) {
    if (!valid()) return
    const ops = localRef.current.ops
    if (syncing.current || (ops.length === 0 && !force)) return
    syncing.current = true
    const before = pushed.current
    try {
      const known = localRef.current.generation
      const res = await api.sync(ops, known)
      if (!valid()) return
      if (known !== undefined && res.generation !== undefined && res.generation !== known) {
        apply(res, ops.length)
        setOnline(true)
        setSyncError(
          ops.length
            ? t(
                'Der Wettbewerb wurde zurückgesetzt, die Eingaben dieses Geräts von vorher sind verworfen.',
              )
            : null,
        )
        return
      }
      const failed = res.results
        .map((r, i) =>
          r.ok
            ? null
            : t('{x}: {error}', { x: describe(ops[i], localRef.current), error: r.error }),
        )
        .filter(Boolean)
      apply(res, ops.length)
      setOnline(true)
      setSyncError(failed.length ? t('Nicht übernommen: {x}', { x: failed.join('; ') }) : null)
      if (res.conflicts.length) conflictsRef.current?.(res.conflicts)
    } catch (err) {
      if (!valid()) return
      setOnline(!isStandNetworkError(err))
      setSyncError(isStandNetworkError(err) ? null : errorMessage(err))
    } finally {
      syncing.current = false
    }
    // Während des Abgleichs Dazugekommenes gleich hinterher, nicht erst in 15 s
    if (pushed.current !== before) setTimeout(() => void sync(), 0)
  }

  // Erst laden: Starter, Mitgliederliste und Stand aufs Gerät (für die Arbeit ohne Netz)
  useEffect(() => {
    let stop = false
    async function load() {
      try {
        await api.get()
        if (stop || !valid()) return
        const [starters, members] = await Promise.all([api.starters(), api.members()])
        if (stop || !valid()) return
        setLocal((l) => ({ ...l, starters: mergePending(starters, l), members }))
        setOnline(true)
      } catch (err) {
        if (!stop && valid()) {
          setOnline(!isStandNetworkError(err))
          if (!isStandNetworkError(err)) setSyncError(errorMessage(err))
        }
      }
    }
    void load().then(() => sync(refresh))
    const up = () => {
      setOnline(true)
      void sync(refresh)
    }
    const down = () => setOnline(false)
    window.addEventListener('online', up)
    window.addEventListener('offline', down)
    // Warteschlange regelmäßig nachreichen; Neues von anderen Geräten meldet useVersion
    const timer = setInterval(() => void sync(), 15000)
    return () => {
      stop = true
      window.removeEventListener('online', up)
      window.removeEventListener('offline', down)
      clearInterval(timer)
    }
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [api.key])

  /** Eingabe auf dem Gerät übernehmen und gleich abgleichen. */
  function push(op: SyncOp | null, change: (l: Local) => Local = (l) => l) {
    if (!valid() || !standCacheAllowed(api.key)) {
      revokeStandCache(api.key)
      return
    }
    if (op) pushed.current += 1
    setLocal((l) => {
      const next = change(op ? { ...l, ops: [...l.ops, op] } : l)
      // gleich merken: der Abgleich unten darf nicht auf das nächste Zeichnen warten
      localRef.current = next
      return next
    })
    setTimeout(() => void sync(), 0)
  }

  // Eingaben anderer Geräte sofort holen, sobald sich der Stand ändert
  useVersion(api, () => void sync(true), refresh)

  const pending = local.ops.length
  const statusText = pending
    ? online
      ? tn('{n} Eingabe wartet auf Abgleich', '{n} Eingaben warten auf Abgleich', pending)
      : tn('{n} Eingabe wartet auf Empfang', '{n} Eingaben warten auf Empfang', pending)
    : t('Alles gespeichert')

  const visibleError = storageFailed
    ? t(
        'Die Eingaben sind nur im Arbeitsspeicher. Bitte die Seite bis zum erfolgreichen Abgleich geöffnet lassen.',
      ) + (syncError ? ` ${syncError}` : '')
    : syncError
  return { local, setLocal, push, sync, online, syncError: visibleError, pending, statusText }
}

/** Alle 3 s (nur bei sichtbarer Seite) den kleinen Stand des Wettbewerbs abfragen und bei
 * einer Änderung ``onChange`` rufen. Ersetzt einen Push über dauerhaft offene Verbindungen:
 * der Server antwortet fast immer nur „nichts Neues“. */
export function useVersion(api: StandApi, onChange: () => void, enabled = true) {
  const changeRef = useRef(onChange)
  useEffect(() => {
    changeRef.current = onChange
  })
  useEffect(() => {
    if (!enabled) return
    let last: string | null = null
    let stop = false
    async function check() {
      if (document.visibilityState === 'hidden') return
      try {
        const { version } = await api.version()
        if (stop) return
        if (last !== null && version !== last) changeRef.current()
        last = version
      } catch {
        // ohne Empfang: beim nächsten Mal wieder
      }
    }
    void check()
    const timer = setInterval(() => void check(), 3000)
    document.addEventListener('visibilitychange', check)
    return () => {
      stop = true
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [api, enabled])
}

/** Eine Eingabe für Fehlermeldungen benennen. */
export function describe(op: SyncOp, l: Local): string {
  if (op.op === 'starter')
    return op.name ?? l.members.find((m) => m.membership === op.membership)?.name ?? t('Schütze')
  if (op.op === 'undo') return t('Rückgängig')
  if (op.op.startsWith('shootoff')) return t('Stechen')
  if (!('starter' in op)) return t('Eingabe')
  const s = l.starters.find((x) => x.id === op.starter || (!!x.key && x.key === op.starter))
  return s?.name ?? t('Eingabe')
}

/** Gast (Ralf 2026-11-01): freier Verein oder eine Untereinheit des Wettbewerbs. Passt der
 * Text genau auf eine Untereinheit, gehört der Gast zu ihr (zählt für deren Wertung). */
export function guestOrigin(
  text: string,
  units: { id: number; name: string }[],
): { club: string; unit: number | null; unit_name: string } {
  const tm = text.trim()
  const unit = units.find((u) => u.name.toLocaleLowerCase('de') === tm.toLocaleLowerCase('de'))
  return unit
    ? { club: '', unit: unit.id, unit_name: unit.name }
    : { club: tm, unit: null, unit_name: '' }
}
