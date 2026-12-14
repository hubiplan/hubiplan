// Seiten erst beim ersten Aufruf laden (eigene JS-Dateien je Bereich). So braucht
// die Anmeldung und jede öffentliche Seite nicht das ganze Programm.
import { lazy } from 'react'
import type { ComponentType } from 'react'
import { loadPart } from './i18n/index.ts'

type Module = Record<string, unknown>
type Loader = () => Promise<Module>
const loaders: Loader[] = []
const loaded = new Map<Loader, Module>()
/** Menübereich einer Seite (Pfad des Moduls, z. B. „/finanzen“) für das Vorladen; ``null``:
 * nie vorladen (öffentliche Seiten über Links, Leistung 14.12.2026). */
const areas = new Map<Loader, string | null>()
// Name der Seite: Unter ihm liegt beim Bauen ihr Teil des englischen Katalogs
const names = new Map<Loader, string>()

async function fetchModule(load: Loader): Promise<Module> {
  const [module] = await Promise.all([load(), loadPart(names.get(load) ?? '')])
  loaded.set(load, module)
  return module
}

export function lazyPage<P extends object = object>(
  load: Loader,
  name: string,
  area?: string | null,
): ComponentType<P> {
  loaders.push(load)
  names.set(load, name)
  if (area !== undefined) areas.set(load, area)
  const pick = (module: Module) => ({ default: module[name] as ComponentType<P> })
  return lazy(() => {
    const module = loaded.get(load)
    // Schon geladen: sofort liefern, ohne kurz „Lädt …“ zu zeigen
    if (module)
      return {
        then: (resolve: (m: ReturnType<typeof pick>) => void) => resolve(pick(module)),
      } as Promise<ReturnType<typeof pick>>
    return fetchModule(load).then(pick)
  })
}

/** Alle Seiten vorab laden (Tests; nach der Anmeldung im Hintergrund). */
export function preloadPages(): Promise<unknown> {
  return Promise.all(loaders.map(fetchModule))
}

/** Seiten nach der Anmeldung schonend vorladen: einzeln, nur wenn der Browser Zeit hat,
 * nicht bei „Datensparen“ oder sehr langsamem Netz (Gesamtaudit 30.10., WEB-P01).
 * ``shown``: Seiten eines Menübereichs nur, wenn die Person diesen Bereich sieht (Module
 * eingeschaltet, Rechte da); öffentliche Seiten nie (Leistung 14.12.2026).
 * Gibt eine Funktion zum Abbrechen zurück. */
export function preloadPagesGently(shown: (area: string) => boolean = () => true): () => void {
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  if (nav.connection?.saveData || /(^|-)2g$/.test(nav.connection?.effectiveType ?? '')) {
    return () => undefined
  }
  let stopped = false
  let index = 0
  const idle: (cb: () => void) => void =
    typeof window.requestIdleCallback === 'function'
      ? (cb) => window.requestIdleCallback(cb, { timeout: 5000 })
      : (cb) => window.setTimeout(cb, 200)
  const wanted = (load: Loader) => {
    if (loaded.has(load)) return false
    if (!areas.has(load)) return true
    const area = areas.get(load)
    return area != null && shown(area)
  }
  const next = () => {
    while (!stopped && index < loaders.length && !wanted(loaders[index])) index++
    if (stopped || index >= loaders.length) return
    const load = loaders[index++]
    fetchModule(load)
      .catch(() => undefined)
      .finally(() => idle(next))
  }
  idle(next)
  return () => {
    stopped = true
  }
}
