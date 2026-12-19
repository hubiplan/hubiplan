// Webseite › Gestaltung (Konzept webseite-baukasten G2, Ralf 10.11.2026): Änderungen an Design,
// Farben, Stilreglern, Kopfbild und Startseite landen erst in einem Entwurf. Daneben zeigt ein
// Rahmen die echte Webseite in der Vorschau (Handy, Tablet, Bildschirm); „Veröffentlichen“
// macht den Entwurf öffentlich, frühere Fassungen lassen sich als Entwurf zurückholen.
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { hasDraft, websiteApi } from '../../api/website.ts'
import type { Website, WebsiteData } from '../../api/website.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { errorMessage, formatDateTime } from '../../components/forms.ts'
import type { AutoSave } from '../../components/forms.ts'
import { Alert } from '../../components/ui.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'
import type { PreviewFocus } from './styleTuningHelpers.ts'
import { PREVIEW_PREFIX } from '../../auth/browserTraces.ts'
import { previewPost, submitPreview } from './previewForm.ts'

/** Hinweis „Nicht veröffentlichte Änderungen · Veröffentlichen · Verwerfen“ */
export function DraftBar({
  website,
  auto,
  canManage,
  onReset,
  sticky = false,
}: {
  website: Website
  auto: AutoSave
  canManage: boolean
  onReset: (data: WebsiteData) => void
  /** oben unter der Kopfzeile angeheftet (lange Seiten wie Webseite › Aufbau) */
  sticky?: boolean
}) {
  const org = useActiveOrg()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // F7: Wer nur Inhalte bearbeitet, veröffentlicht Entwürfe, die nur Inhalte ändern
  const contentOnly = !canManage && !!website.draft_content_only
  if (website.draft === undefined) return null
  const open = hasDraft(website)
  if (!canManage && !contentOnly) {
    // Entwurf mit Gestaltungsänderungen: veröffentlichen kann nur die Webseitenverwaltung
    if (!open) return null
    return (
      <div className={`draft-bar draft-bar-open${sticky ? ' draft-bar-sticky' : ''}`} role="status">
        <span>
          {t(
            'Der Entwurf ändert auch die Gestaltung. Veröffentlichen kann ihn nur, wer die Webseite verwaltet.',
          )}
        </span>
      </div>
    )
  }

  async function run(action: () => Promise<WebsiteData>) {
    setBusy(true)
    setError(null)
    try {
      // Erst alles Offene speichern, damit die letzte Änderung dabei ist
      if (!(await auto.flush())) return
      onReset(await action())
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  // Schmaler Bildschirm: statt geteilter Ansicht die Vorschau in einem neuen Fenster
  async function preview() {
    setError(null)
    try {
      const post = previewPost(await websiteApi.openPreview(org.id))
      if (post) submitPreview(post, '_blank')
      else setError(t('Für die Vorschau fehlt noch eine Domain.'))
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  async function discard() {
    const ok = await confirmDialog({
      final: true,
      title: t('Entwurf verwerfen?'),
      message: t('Die Gestaltung bleibt, wie sie veröffentlicht ist.'),
      confirmLabel: t('Verwerfen'),
    })
    if (ok) await run(() => websiteApi.discardDesign(org.id))
  }

  return (
    <div
      className={`draft-bar${open ? ' draft-bar-open' : ''}${sticky ? ' draft-bar-sticky' : ''}`}
      role="status"
    >
      <span>
        {open
          ? t('Nicht veröffentlichte Änderungen. Besucher sehen noch den bisherigen Stand.')
          : t('Alles veröffentlicht.')}
      </span>
      {open && (
        <span className="draft-bar-actions">
          <button
            type="button"
            className="button button-ghost draft-bar-preview"
            onClick={() => void preview()}
          >
            {t('Vorschau')}
          </button>
          <button
            type="button"
            className="button button-primary"
            disabled={busy}
            onClick={() =>
              void run(() =>
                contentOnly
                  ? websiteApi.publishHomeContent(org.id)
                  : websiteApi.publishDesign(org.id),
              )
            }
          >
            {t('Veröffentlichen')}
          </button>
          {canManage && (
            <button
              type="button"
              className="button button-ghost"
              disabled={busy}
              onClick={() => void discard()}
            >
              {t('Verwerfen')}
            </button>
          )}
        </span>
      )}
      {error && <Alert kind="error">{error}</Alert>}
    </div>
  )
}

/** Frühere Fassungen: zurückholen legt sie als Entwurf an */
export function DesignVersions({
  website,
  auto,
  canManage,
  onReset,
}: {
  website: Website
  auto: AutoSave
  canManage: boolean
  onReset: (data: WebsiteData) => void
}) {
  const org = useActiveOrg()
  const [error, setError] = useState<string | null>(null)
  const versions = website.design_versions ?? []
  if (versions.length === 0) return null

  async function restore(id: number) {
    if (hasDraft(website)) {
      const ok = await confirmDialog({
        title: t('Fassung zurückholen?'),
        message: t('Der jetzige Entwurf wird dabei ersetzt.'),
        confirmLabel: t('Zurückholen'),
        danger: false,
      })
      if (!ok) return
    }
    setError(null)
    try {
      if (!(await auto.flush())) return
      onReset(await websiteApi.restoreDesign(org.id, id))
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <>
      <p className="muted small">
        {t(
          'Die letzten fünf veröffentlichten Fassungen. Zurückholen legt eine Fassung als Entwurf an; öffentlich wird sie erst mit „Veröffentlichen“.',
        )}
      </p>
      {error && <Alert kind="error">{error}</Alert>}
      <ul className="design-versions">
        {versions.map((v, i) => (
          <li key={v.id}>
            <span>
              {formatDateTime(v.published_at)}
              {v.published_by && <span className="muted"> · {v.published_by}</span>}
              {i === 0 && <span className="muted"> · {t('jetzt öffentlich')}</span>}
            </span>
            {canManage && i > 0 && (
              <button
                type="button"
                className="button button-ghost"
                onClick={() => void restore(v.id)}
              >
                {t('Zurückholen')}
              </button>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}

/** Zuletzt veröffentlichte Texte und Textseiten; zurückgeholt wird beim jeweiligen Text (Ralf 15.11.) */
export function TextVersions({ website }: { website: Website }) {
  const versions = website.text_versions ?? []
  return (
    <>
      <p className="muted small">
        {t(
          'Texte und Textseiten haben eigene Fassungen. Hier stehen die zuletzt veröffentlichten; zurückholen lässt sich eine Fassung beim Text unter Inhalte.',
        )}
      </p>
      {versions.length === 0 ? (
        <p className="muted">{t('Noch keine Texte veröffentlicht.')}</p>
      ) : (
        <ul className="design-versions">
          {versions.map((v) => (
            <li key={v.id}>
              <span>
                {formatDateTime(v.published_at)} · <strong>{v.title}</strong>
                {v.published_by && <span className="muted"> · {v.published_by}</span>}
                {v.current && <span className="muted"> · {t('jetzt öffentlich')}</span>}
              </span>
              <Link className="button button-ghost" to={`/webseite/inhalte?text=${v.text}`}>
                {t('Öffnen')}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

const DEVICES = {
  phone: { label: () => t('Handy'), width: 390 },
  tablet: { label: () => t('Tablet'), width: 820 },
  desktop: { label: () => t('Bildschirm'), width: 1280 },
} as const
type Device = keyof typeof DEVICES

// Vorschau-Cookie der Webseite gilt 8 Stunden; danach neu verbinden
const CONNECTED_MS = 7 * 60 * 60 * 1000

function connectedKey(website: Website) {
  return `${PREVIEW_PREFIX}${website.public_key}`
}

function isConnected(website: Website): boolean {
  try {
    const at = Number(sessionStorage.getItem(connectedKey(website)) ?? 0)
    return at > 0 && Date.now() - at < CONNECTED_MS
  } catch {
    return false
  }
}

function markConnected(website: Website) {
  try {
    sessionStorage.setItem(connectedKey(website), String(Date.now()))
  } catch {
    // ohne Speicher verbindet die Vorschau beim nächsten Öffnen neu
  }
}

/** Was die Vorschau neu laden lässt: Entwurf und veröffentlichte Gestaltung */
function stampOf(website: Website): string {
  return JSON.stringify([
    website.draft,
    website.design,
    website.style,
    website.color_roles,
    website.header_image,
    website.header_image_narrow,
    website.home_sections,
    website.layouts,
  ])
}

/** Adresse der Vorschau: Startseite oder eine feste Unterseite, dazu eine Sprungmarke, die
 * die Webseite kurz hervorhebt (Ralf 14.11.2026, Punkt 5) */
export function previewUrl(base: string, n: number, focus: PreviewFocus = {}): string {
  const params = [`neu=${n}`]
  if (focus.target === 'unterseite' || focus.target === 'termine')
    params.push(`ziel=${focus.target}`)
  const hash =
    focus.target === 'kopf' || focus.target === 'fuss' || focus.target === 'inhalt'
      ? `#${focus.target}`
      : ''
  return `${base}vorschau/design/?${params.join('&')}${hash}`
}

/** Die echte Webseite in der Vorschau, umschaltbar Handy / Tablet / Bildschirm. Nach einer
 * Änderung zeigt sie die Stelle, die ``focus`` nennt (z. B. den Fuß), und wechselt für das
 * Handymenü auf „Handy“. */
export function PreviewFrame({
  website,
  focus,
  onPick,
  pickNames,
  pickMode = 'bereiche',
}: {
  website: Website
  focus?: PreviewFocus
  /** „Zeigen“ (Feinabstimmung, Ralf 16.11.2026): Klick in die Vorschau wählt einen Bereich */
  onPick?: (area: string) => void
  /** Namen der Bereiche für das Schild in der Vorschau */
  pickNames?: Record<string, string>
  /** „abschnitte“: Klick wählt einen Abschnitt der Seite statt eines Bereichs der
   * Feinabstimmung (webseite-individueller W3); gemeldet als „abschnitt:<Schlüssel>“ */
  pickMode?: 'bereiche' | 'abschnitte'
}) {
  const org = useActiveOrg()
  const [device, setDevice] = useState<Device>('desktop')
  // src: was der Rahmen zeigt (für „In neuem Fenster“); frameSrc: Adresse, die der Rahmen per
  // GET lädt. Ein Formular (POST, Ziel = Name des Rahmens) lässt frameSrc unverändert: Ein
  // geändertes oder entferntes src-Attribut lüde den Rahmen neu und bräche das Formular ab.
  const [src, setSrc] = useState<string | null>(null)
  const [frameSrc, setFrameSrc] = useState<string | undefined>(undefined)
  const frameName = `vorschau-${useId()}`
  const [error, setError] = useState<string | null>(null)
  const [paneWidth, setPaneWidth] = useState(0)
  const pane = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  // Nur Webseiten ab 16.11.2026 melden „zeigen-bereit“; ältere bekommen den Knopf nicht
  const [ready, setReady] = useState(0)
  const canPoint = ready > 0
  const [pointing, setPointing] = useState(false)
  const count = useRef(0)
  const stamp = stampOf(website)
  const base = website.url

  // Formular in den Rahmen schicken; die Webseite leitet danach auf ihre Startseite (bzw. ziel)
  function post(action: string, fields: Record<string, string>) {
    submitPreview({ action, fields }, frameName)
    setSrc(base)
  }

  async function connect() {
    setError(null)
    try {
      const form = previewPost(await websiteApi.openPreview(org.id))
      if (!form) {
        setError(t('Für die Vorschau fehlt noch eine Domain.'))
        return
      }
      markConnected(website)
      post(form.action, form.fields)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  // Beim ersten Mal den Vorschau-Schlüssel tauschen; danach reicht das Cookie der Webseite.
  // Ein früher angesehenes anderes Design setzt nur ein POST auf vorschau/design/ zurück.
  useEffect(() => {
    if (!base) return
    if (isConnected(website)) {
      const ziel = focus?.target === 'unterseite' || focus?.target === 'termine' ? focus.target : ''
      // Verbindung zur Vorschau der Webseite ist das äußere System
      // oxlint-disable-next-line react/set-state-in-effect
      post(`${base}vorschau/design/`, ziel ? { ziel } : {})
    } else void connect()
    // nur beim Öffnen der Seite
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [base])

  // Nach jeder gespeicherten Änderung neu laden (zurück auf die Startseite)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!base || !isConnected(website)) return
    count.current += 1
    const url = previewUrl(base, count.current, focus)
    setFrameSrc(url)
    setSrc(url)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [stamp])

  // Handymenü verstellt (auch beim Öffnen): gleich die Handyansicht zeigen
  const [seenFocus, setSeenFocus] = useState<typeof focus | null>(null)
  if (seenFocus !== focus) {
    setSeenFocus(focus)
    if (focus?.device === 'phone') setDevice('phone')
  }

  useLayoutEffect(() => {
    const el = pane.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => setPaneWidth(el.clientWidth))
    observer.observe(el)
    setPaneWidth(el.clientWidth)
    return () => observer.disconnect()
  }, [])

  // „Zeigen“: an die Webseite im Rahmen melden, Klicks von dort als Bereich übernehmen
  const pick = useRef(onPick)
  useEffect(() => {
    pick.current = onPick
  })
  // Alle Adressen der Vorschau (GET und Formular) liegen unter der Adresse der Webseite
  const baseRef = useRef(base)
  useEffect(() => {
    baseRef.current = base
  })
  function siteOrigin(): string | null {
    if (!baseRef.current) return null
    try {
      return new URL(baseRef.current, window.location.href).origin
    } catch {
      return null
    }
  }
  function tell(on: boolean) {
    const target = frame.current?.contentWindow
    const origin = siteOrigin()
    if (!target || !src || !origin) return
    target.postMessage(
      { hubiplan: 'zeigen', an: on, namen: pickNames ?? {}, modus: pickMode },
      origin,
    )
  }
  useEffect(() => {
    if (!onPick) return
    function onMessage(e: MessageEvent) {
      if (!frame.current || e.source !== frame.current.contentWindow) return
      // Nur die Vorschau selbst: Hat sich das Fenster auf eine fremde Seite bewegt, zählt nichts
      if (e.origin !== siteOrigin()) return
      const d = e.data as { hubiplan?: string; bereich?: unknown } | null
      if (d?.hubiplan === 'zeigen-bereit') setReady((n) => n + 1)
      else if (d?.hubiplan === 'bereich' && typeof d.bereich === 'string') pick.current?.(d.bereich)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [!onPick])
  // Neu geladene Seite meldet sich wieder; dann den Zustand erneut schicken
  useEffect(() => {
    if (canPoint) tell(pointing)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, pointing])

  const width = DEVICES[device].width
  const scale = paneWidth > 0 ? Math.min(1, paneWidth / width) : 1

  return (
    <div className="preview-pane">
      <div className="preview-toolbar">
        <div className="style-segments style-n3" role="group" aria-label={t('Bildschirmgröße')}>
          {(Object.keys(DEVICES) as Device[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={device === key}
              onClick={() => setDevice(key)}
            >
              {DEVICES[key].label()}
            </button>
          ))}
        </div>
        <button type="button" className="button button-ghost" onClick={() => void connect()}>
          {t('Neu laden')}
        </button>
        {onPick && canPoint && (
          <button
            type="button"
            className="button button-ghost"
            aria-pressed={pointing}
            title={
              pickMode === 'abschnitte'
                ? t('Klick in die Vorschau öffnet den Abschnitt')
                : t('Klick in die Vorschau öffnet die passenden Regler')
            }
            onClick={() => setPointing((p) => !p)}
          >
            ☝ {t('Zeigen')}
          </button>
        )}
        {src && (
          <a href={src} target="_blank" rel="noopener noreferrer">
            {t('In neuem Fenster')}
          </a>
        )}
      </div>
      {!base && <Alert kind="info">{t('Für die Vorschau fehlt noch eine Domain.')}</Alert>}
      {error && <Alert kind="error">{error}</Alert>}
      {pointing && canPoint && (
        <p className="muted small">
          {pickMode === 'abschnitte'
            ? t('Fahre über die Webseite und klicke auf den Abschnitt, den du bearbeiten möchtest.')
            : t('Fahre über die Webseite und klicke auf den Teil, den du einstellen möchtest.')}
        </p>
      )}
      <div className="preview-frame" ref={pane}>
        {base && (
          <iframe
            ref={frame}
            name={frameName}
            title={t('Vorschau der Webseite')}
            src={frameSrc}
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
            style={{
              width,
              height: `${Math.round(100 / scale)}%`,
              transform: scale < 1 ? `scale(${scale})` : undefined,
            }}
          />
        )}
      </div>
    </div>
  )
}
