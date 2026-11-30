// Kleiner fetch-Wrapper: Session-Cookie mitsenden, CSRF-Token setzen, JSON lesen.
import { t } from '../i18n/index.ts'

export interface ApiResult<T = unknown> {
  status: number
  body: T
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

function readCookie(name: string): string | null {
  const match = document.cookie.split('; ').find((c) => c.startsWith(`${name}=`))
  return match ? decodeURIComponent(match.split('=')[1]) : null
}

async function ensureCsrfToken(): Promise<string> {
  let token = readCookie('csrftoken')
  if (!token) {
    const res = await send('/api/csrf/', { credentials: 'same-origin' }, true)
    const data = parseBody(await res.text()) as { csrfToken?: string }
    token = readCookie('csrftoken') ?? data.csrfToken ?? null
    // Server nicht erreichbar: gleich verständlich melden statt ohne Token weiterzumachen
    if (!token && res.status >= 500) throw new ApiError(res.status, {})
  }
  return token ?? ''
}

/** Wird nach jeder ändernden Anfrage aufgerufen (für Rückgängig). */
export const mutationListeners = new Set<(url: string, status: number, headers: Headers) => void>()

// Anmeldegeneration: Beim Abmelden zählt sie hoch. Antworten auf Anfragen, die vorher
// gestartet wurden, melden sich nicht mehr bei den Zuhörern (Audit 29.10. AUD-FE-S3).
let authGeneration = 0
export function nextAuthGeneration() {
  authGeneration += 1
}
export function currentAuthGeneration() {
  return authGeneration
}

/**
 * Abgelaufene Sitzung (UX-Audit 16.11. VW-36): Der Server antwortet dann auf jede Anfrage
 * mit 401 oder 403, was wie „keine Berechtigung“ oder ein Ladefehler aussieht. Nach so
 * einer Antwort wird deshalb einmal die Sitzung geprüft; ist sie weg, erfahren es die
 * Zuhörer (AuthContext) und die Anmeldung erscheint, mit Rückkehr zur Seite.
 */
export const sessionLostListeners = new Set<() => void>()
const SESSION_URL = '/_allauth/browser/v1/auth/session'
let sessionCheck: Promise<void> | null = null

function checkSessionAfter(url: string, status: number, generation: number) {
  if (status !== 401 && status !== 403) return
  if (!url.startsWith('/api/') || sessionLostListeners.size === 0 || sessionCheck) return
  sessionCheck = (async () => {
    try {
      const res = await send(SESSION_URL, {
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
      })
      // Nur ein bestätigtes „nicht angemeldet“ zählt; Serverfehler beweisen nichts
      if (res.status === 401 && generation === authGeneration)
        for (const listener of sessionLostListeners) listener()
    } catch {
      // ohne Netz bleibt alles, wie es ist
    } finally {
      sessionCheck = null
    }
  })()
}

/** Schlüssel für ein Formular: dieselbe Anfrage erneut gesendet wirkt nur einmal. */
export function newRequestKey(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  const hex = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16))
  hex[12] = '4'
  hex[16] = '89ab'[Math.floor(Math.random() * 4)]
  const h = hex.join('')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}

/**
 * Heikle Aktionen (Voll-Export, Rollen vergeben, App koppeln, endgültig löschen) verlangen
 * eine frische Bestätigung: Der Server antwortet dann mit 403 und ``step_up`` (``code``
 * oder ``password``). Der hier eingetragene Dialog fragt nach; war er erfolgreich, wird
 * die Anfrage einmal erneut gesendet (accounts/step_up.py).
 */
export type StepUpKind = 'code' | 'password'
/** ``passkey``: Das Konto hat für diese Adresse einen Passkey; damit geht es am schnellsten. */
type StepUpHandler = (kind: StepUpKind, passkey: boolean) => Promise<boolean>
let stepUpHandler: StepUpHandler | null = null
export function setStepUpHandler(handler: StepUpHandler | null) {
  stepUpHandler = handler
}

function stepUpKind(status: number, body: unknown): { kind: StepUpKind; passkey: boolean } | null {
  if (status !== 403 || !body || typeof body !== 'object') return null
  const { step_up: kind, passkey } = body as { step_up?: unknown; passkey?: unknown }
  return kind === 'code' || kind === 'password' ? { kind, passkey: passkey === true } : null
}

export async function request<T = unknown>(
  method: Method,
  url: string,
  data?: unknown,
  requestKey?: string,
): Promise<ApiResult<T>> {
  const result = await requestOnce<T>(method, url, data, requestKey)
  const step = stepUpKind(result.status, result.body)
  if (step && stepUpHandler && (await stepUpHandler(step.kind, step.passkey)))
    return requestOnce<T>(method, url, data, requestKey)
  return result
}

async function requestOnce<T>(
  method: Method,
  url: string,
  data?: unknown,
  requestKey?: string,
): Promise<ApiResult<T>> {
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (method !== 'GET') {
    headers['X-CSRFToken'] = await ensureCsrfToken()
  }
  if (requestKey) headers['Idempotency-Key'] = requestKey
  let body: BodyInit | undefined
  if (data instanceof FormData) {
    body = data
  } else if (data !== undefined) {
    headers['Content-Type'] = 'application/json'
    body = JSON.stringify(data)
  }
  // Lesen und Überschreiben mit denselben Werten darf wiederholt werden, Anlegen nur
  // mit Idempotency-Key (sonst entstünde es womöglich doppelt).
  const retriable = method === 'GET' || method === 'PUT' || method === 'PATCH' || !!requestKey
  const generation = authGeneration
  const res = await send(url, { method, headers, credentials: 'same-origin', body }, retriable)
  if (method !== 'GET' && generation === authGeneration)
    for (const listener of mutationListeners) listener(url, res.status, res.headers)
  const parsed = parseBody(await res.text())
  if (!stepUpKind(res.status, parsed)) checkSessionAfter(url, res.status, generation)
  return { status: res.status, body: parsed as T }
}

/**
 * Wartezeiten in Millisekunden für automatische Wiederholungen, solange der Server
 * kurz nicht erreichbar ist (z. B. während des Ausrollens die Container neu starten).
 * Zusammen etwa 20 Sekunden.
 */
export const retry = { delays: [1000, 2000, 3000, 4000, 5000, 5000] }

/**
 * Ändernde Anfragen warten zusammen höchstens so lange auf den Server, damit
 * „Wird gespeichert …“ nicht länger als etwa 10 Sekunden stehen bleibt (UX-Audit 08.11. W-10).
 */
export const WRITE_RETRY_BUDGET = 9000

/** Meldet der Browser, dass gar kein Netz da ist? Dann hilft Warten nicht. */
function offline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Fehlerseite eines vorgeschalteten Webservers: Server gerade nicht erreichbar. */
function unreachable(res: Response): boolean {
  if (![502, 503, 504].includes(res.status)) return false
  // Eigene Antworten des Backends sind JSON und werden nicht wiederholt
  return !(res.headers.get('Content-Type') ?? '').includes('json')
}

/**
 * fetch mit verständlicher Meldung, wenn der Server gar nicht antwortet. Mit
 * ``retriable`` wird bei fehlender Verbindung oder Proxy-Fehlerseite (502/503/504)
 * nach kurzer Pause erneut gesendet.
 */
export async function send(url: string, init: RequestInit, retriable = false): Promise<Response> {
  const writing = !!init.method && init.method !== 'GET'
  let waited = 0
  for (let attempt = 0; ; attempt++) {
    const delay = retry.delays[attempt]
    const last =
      !retriable ||
      attempt >= retry.delays.length ||
      (writing && waited + delay > WRITE_RETRY_BUDGET)
    let res: Response
    try {
      res = await fetch(url, init)
    } catch {
      // Ohne Netz sofort melden statt eine halbe Minute zu warten (W-10)
      if (last || offline()) throw new ApiError(0, {})
      await wait(delay)
      waited += delay
      continue
    }
    if (last || !unreachable(res)) return res
    await wait(delay)
    waited += delay
  }
}

/**
 * Antworttext lesen. Nur JSON wird übernommen: Fehlerseiten eines Proxys (z. B.
 * „502 Bad Gateway“ von nginx) sind HTML und dürfen nie roh in einer Meldung landen;
 * dann greift die Meldung zum Statuscode.
 */
export function parseBody(text: string): unknown {
  if (!text) return {}
  try {
    return JSON.parse(text)
  } catch {
    return {}
  }
}

/**
 * Anfrage, deren Antwort eine Datei ist (z. B. PDF oder Word); Fehler wie bei api.*.
 * Wie request(): Bestätigung nachholen, abgelaufene Sitzung erkennen, Änderungen melden
 * (Sicherheitsprüfung 29.11.2026, L-14).
 */
export async function requestBlob(method: Method, url: string, data?: unknown): Promise<Blob> {
  const first = await blobOnce(method, url, data)
  if ('blob' in first) return first.blob
  const step = stepUpKind(first.status, first.body)
  if (step && stepUpHandler && (await stepUpHandler(step.kind, step.passkey))) {
    const again = await blobOnce(method, url, data)
    if ('blob' in again) return again.blob
    throw new ApiError(again.status, again.body)
  }
  throw new ApiError(first.status, first.body)
}

async function blobOnce(
  method: Method,
  url: string,
  data?: unknown,
): Promise<{ blob: Blob } | { status: number; body: unknown }> {
  const headers: Record<string, string> = {}
  if (method !== 'GET') headers['X-CSRFToken'] = await ensureCsrfToken()
  let body: BodyInit | undefined
  if (data instanceof FormData) {
    body = data
  } else if (data !== undefined) {
    headers['Content-Type'] = 'application/json'
    body = JSON.stringify(data)
  }
  const generation = authGeneration
  const res = await send(
    url,
    { method, headers, credentials: 'same-origin', body },
    method === 'GET',
  )
  if (method !== 'GET' && generation === authGeneration)
    for (const listener of mutationListeners) listener(url, res.status, res.headers)
  if (res.status < 400) return { blob: await res.blob() }
  const parsed = parseBody(await res.text())
  if (!stepUpKind(res.status, parsed)) checkSessionAfter(url, res.status, generation)
  return { status: res.status, body: parsed }
}

/** Datei im Browser speichern. */
export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Fehler der REST-API mit lesbarer Meldung und Feldfehlern. */
export class ApiError extends Error {
  status: number
  fieldErrors: Record<string, string>
  body: unknown

  constructor(status: number, body: unknown) {
    const { message, fieldErrors } = parseErrors(status, body)
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
    this.body = body
  }
}

function flatten(value: unknown): string {
  if (Array.isArray(value)) return value.map(flatten).join(' ')
  if (value && typeof value === 'object') return Object.values(value).map(flatten).join(' ')
  return String(value ?? '')
}

function parseErrors(status: number, body: unknown) {
  const fieldErrors: Record<string, string> = {}
  let message = ''
  if (body && typeof body === 'object' && !Array.isArray(body)) {
    for (const [key, value] of Object.entries(body)) {
      if (key === 'detail' || key === 'non_field_errors') message = flatten(value)
      else fieldErrors[key] = flatten(value)
    }
  } else if (Array.isArray(body)) {
    message = flatten(body)
  }
  if (!message) {
    // Die Meldungen selbst nennen: nicht jede Ansicht zeigt das betroffene Feld an.
    const texts = [...new Set(Object.values(fieldErrors).filter(Boolean))]
    if (texts.length) message = texts.join(' ')
    else message = statusMessage(status)
  }
  return { message, fieldErrors }
}

/** Meldung, wenn die Antwort selbst keine lesbare Meldung enthält. */
export function statusMessage(status: number): string {
  if (status === 0)
    return t(
      'Keine Verbindung zum Server. Bitte die Internetverbindung prüfen und es gleich noch einmal versuchen.',
    )
  if (status === 403) return t('Dafür fehlt dir die Berechtigung.')
  if (status === 404)
    return t(
      'Nicht gefunden. Der Eintrag wurde vielleicht gelöscht, oder die Adresse stimmt nicht.',
    )
  if (status === 413) return t('Die Datei ist zu groß.')
  if (status === 429) return t('Zu viele Versuche. Bitte einen Moment warten.')
  if (status === 502 || status === 503 || status === 504)
    return t(
      'Der Server ist gerade nicht erreichbar, vielleicht wird er neu gestartet. Bitte in einer Minute noch einmal versuchen.',
    )
  // W-10: verständlich statt „Serverfehler“
  if (status >= 500) return t('Der Server antwortet gerade nicht. Bitte später erneut versuchen.')
  return t(
    'Das hat nicht geklappt. Bitte versuche es noch einmal; bleibt es dabei, lade die Seite neu.',
  )
}

// Gleichzeitiges Bearbeiten (docs/rueckgaengig.md): Ein Formular nennt hier die Fassung des
// Datensatzes, den es geöffnet hat. Die nächste ändernde Anfrage, die innerhalb von `action`
// beginnt, schickt sie als `version` mit; der Server lehnt ab, wenn inzwischen jemand anderes
// gespeichert hat. Listen (PUT mit Feld) bleiben, wie sie sind; die hier genannte Fassung
// ersetzt ein `version` im Rumpf (etwa aus einem mitgeschickten ganzen Datensatz). `answered` bekommt die Antwort genau dieser
// Anfrage: Daraus liest das Formular die neue Fassung, auch wenn `action` nichts zurückgibt.
let pendingVersion: number | undefined
let pendingAnswer: ((body: unknown) => void) | undefined

export function sendingVersion<T>(
  version: number | undefined,
  action: () => T,
  answered?: (body: unknown) => void,
): T {
  pendingVersion = version
  pendingAnswer = version === undefined ? undefined : answered
  try {
    return action()
  } finally {
    pendingVersion = undefined
    pendingAnswer = undefined
  }
}

/** Fassung aus einer Antwort, wenn sie den gespeicherten Datensatz selbst zeigt. */
/**
 * Nur die Angaben aus ``now``, die sich gegenüber ``loaded`` geändert haben. Für Formulare
 * ohne Fassung, die mit „Speichern“ sichern: Was jemand anderes inzwischen an den übrigen
 * Feldern geändert hat, bleibt stehen, statt mit dem alten Stand überschrieben zu werden.
 */
export function changedOnly<T extends object>(loaded: T, now: T): Partial<T> {
  const out: Partial<T> = {}
  for (const key of Object.keys(now) as (keyof T)[]) {
    if (JSON.stringify(now[key]) !== JSON.stringify(loaded[key])) out[key] = now[key]
  }
  return out
}

export function versionOf(body: unknown): number | undefined {
  const version = (body as { version?: unknown } | null | undefined)?.version
  return typeof version === 'number' ? version : undefined
}

function withVersion(method: Method, data: unknown): unknown {
  if (method === 'GET' || pendingVersion === undefined) return data
  const version = pendingVersion
  pendingVersion = undefined
  if (data === undefined || data === null) return { version }
  if (typeof FormData !== 'undefined' && data instanceof FormData) {
    data.set('version', String(version))
    return data
  }
  if (typeof data === 'object' && !Array.isArray(data)) return { ...data, version }
  return data
}

async function call<T>(method: Method, url: string, data?: unknown, key?: string): Promise<T> {
  // Vor dem ersten await: Die Fassung gilt für die Anfrage, die jetzt beginnt
  const answered = method === 'GET' ? undefined : pendingAnswer
  if (answered) pendingAnswer = undefined
  data = withVersion(method, data)
  const { status, body } = await request<T>(method, url, data, key)
  if (status >= 400) throw new ApiError(status, body)
  answered?.(body)
  return body
}

export const api = {
  get: <T>(url: string) => call<T>('GET', url),
  post: <T>(url: string, data?: unknown, requestKey?: string) =>
    call<T>('POST', url, data, requestKey),
  patch: <T>(url: string, data: unknown, requestKey?: string) =>
    call<T>('PATCH', url, data, requestKey),
  put: <T>(url: string, data: unknown) => call<T>('PUT', url, data),
  del: (url: string) => call<unknown>('DELETE', url),
  delWith: <T>(url: string, data: unknown) => call<T>('DELETE', url, data),
}

/** Eine Seite einer langen Liste (Protokoll, Postausgang). */
export interface Paged<T> {
  count: number
  page: number
  pages: number
  results: T[]
}

/** Suche, Zeitraum, Filter und Seite für lange Listen. */
export interface ListQuery {
  q?: string
  von?: string
  bis?: string
  seite?: number
  [filter: string]: string | number | undefined
}

export function listParams(query: ListQuery = {}): string {
  const q = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== '' && !(key === 'seite' && value === 1)) {
      q.set(key, String(value))
    }
  }
  const s = q.toString()
  return s ? `?${s}` : ''
}
