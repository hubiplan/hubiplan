// Plattform › Version: laufende Version, neueres Release mit Changelog und Selbstupdate
// (konzepte/selbstupdate.md, 7c; konzepte/update-ueber-weboberflaeche.md, Etappe 1). Die Knöpfe
// legen nur einen Auftrag ab; aktualisiert wird vom Aktualisierer auf dem Server
// (deploy/aktualisierer/), der Signatur, Rückschritt, Sicherung und Rückweg selbst prüft.
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { platformApi } from '../../api/orgs.ts'
import type { BackupReason, SelfUpdate, UpdatePlan } from '../../api/orgs.ts'
import { Alert, Checkbox, Field, Loading } from '../../components/ui.tsx'
import { errorMessage, formatDateTime, useLoad } from '../../components/forms.ts'
import { useRunningVersion } from '../../news/version.ts'
import { t, tn } from '../../i18n/index.ts'

/** Abstand der Nachfragen, solange ein Auftrag läuft (der Server startet dabei neu). */
const POLL_MS = 10_000

export function PlatformVersionPage() {
  const { data, error, reload, setData } = useLoad(() => platformApi.newRelease(), [])
  const running = useRunningVersion()
  const pending = !!data?.selfupdate?.pending
  useEffect(() => {
    if (!pending) return
    // Während des Updates ist der Server kurz weg; Fehler beim Nachfragen sind dann normal
    const timer = window.setInterval(() => void reload(), POLL_MS)
    return () => window.clearInterval(timer)
  }, [pending, reload])

  if (error && !data) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />
  const update = data.update
  const plan = data.plan
  const self = data.selfupdate
  return (
    <div className="card card-wide">
      <h2>{t('Version')}</h2>
      <p>{t('Hier läuft HUBIplan {x}.', { x: running ?? update?.running ?? t('(unbekannt)') })}</p>
      {update ? (
        <p>
          {t('Neueres Release: {x}.', { x: update.version })}{' '}
          {update.url && (
            <a href={update.url} target="_blank" rel="noreferrer noopener">
              {t('Änderungen ansehen')}
            </a>
          )}
        </p>
      ) : (
        <p className="muted">
          {data.enabled
            ? t('Kein neueres Release bekannt. Der Server fragt einmal am Tag nach.')
            : t('Die Suche nach neuen Releases ist auf diesem Server ausgeschaltet.')}
        </p>
      )}
      {update && plan && <PlanNotes plan={plan} version={update.version} />}
      {data.virus_scan && !(data.virus_scan.enabled && data.virus_scan.required) && (
        <Alert kind="error">
          {data.virus_scan.enabled
            ? t(
                'Die Virenprüfung ist eingerichtet, aber für die Weitergabe abgeschaltet (VIRUS_SCAN_REQUIRED=0). Rundschreiben-Anhänge und öffentliche Dokumente können ungeprüft hinausgehen.',
              )
            : t(
                'Auf diesem Server ist keine Virenprüfung eingerichtet. Rundschreiben-Anhänge und öffentliche Dokumente gehen ungeprüft an viele Empfänger. Einrichtung: docs/betrieb.md, Abschnitt Virenprüfung.',
              )}
        </Alert>
      )}
      {!!data.virus_scan?.quarantine?.pending && (
        <Alert kind="info">
          {tn(
            '{n} eingegangene Datei wartet auf die Virenprüfung und ist bis dahin gesperrt.',
            '{n} eingegangene Dateien warten auf die Virenprüfung und sind bis dahin gesperrt.',
            data.virus_scan.quarantine.pending,
          )}
        </Alert>
      )}
      {!!data.virus_scan?.quarantine?.infected && (
        <Alert kind="error">
          {tn(
            'In {n} eingegangenen Datei wurde Schadsoftware gefunden. Sie bleibt gesperrt.',
            'In {n} eingegangenen Dateien wurde Schadsoftware gefunden. Sie bleiben gesperrt.',
            data.virus_scan.quarantine.infected,
          )}
        </Alert>
      )}
      {self?.result && <LastResult result={self.result} />}
      {self?.enabled ? (
        pending ? (
          <Alert kind="info">
            {t(
              'Die Aktualisierung läuft. HUBIplan ist dabei einige Minuten nicht erreichbar; diese Seite fragt von selbst nach.',
            )}
          </Alert>
        ) : (
          <>
            {update && (
              <StartUpdate
                version={update.version}
                plan={plan ?? null}
                onStarted={(s) => setData({ ...data, selfupdate: s })}
              />
            )}
            {self.rollback && (
              <Rollback
                rollback={self.rollback}
                onStarted={(s) => setData({ ...data, selfupdate: s })}
              />
            )}
          </>
        )
      ) : (
        <p className="muted">
          {t(
            'Das Selbstupdate ist auf diesem Server nicht eingeschaltet. Aktualisiert wird dann von Hand durch den Betreiber (docs/betrieb.md).',
          )}
        </p>
      )}
    </div>
  )
}

function LastResult({ result }: { result: NonNullable<SelfUpdate['result']> }) {
  const when = result.zeit ? formatDateTime(result.zeit) : ''
  const version = result.version ?? ''
  if (result.status === 'ok') {
    return (
      <Alert kind="success">
        {t('Letzte Aktualisierung auf {x} erfolgreich ({y}).', { x: version, y: when })}
      </Alert>
    )
  }
  if (result.status === 'fehler') {
    return (
      <Alert kind="error">
        {t('Letzte Aktualisierung auf {x} fehlgeschlagen ({y}).', { x: version, y: when })}{' '}
        {result.text}
      </Alert>
    )
  }
  // „laeuft“: Zwischenstand des Aktualisierers (Text vom Server)
  return result.text ? <p className="muted">{result.text}</p> : null
}

/** Changelog der Releases bis zum angebotenen, mit „Kein Rückweg“ und „Von Hand nötig“ (U1) */
function PlanNotes({ plan, version }: { plan: UpdatePlan; version: string }) {
  return (
    <section aria-labelledby="update-aenderungen">
      <h3 id="update-aenderungen">{t('Das ändert sich')}</h3>
      {plan.no_way_back && (
        <Alert kind="error">
          {t(
            'Kein Rückweg: Dieses Update ändert die Datenbank so, dass die bisherige Version danach nicht mehr läuft. Der Server sichert deshalb in jedem Fall vorher.',
          )}
        </Alert>
      )}
      {plan.manual.length > 0 && (
        <Alert kind="error">
          {t('Von Hand nötig, bevor der Server aktualisieren kann:')}
          <ul>
            {plan.manual.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          {t(
            'Der Betreiber erledigt das auf dem Server und trägt danach in die .env ein: HUBIPLAN_VON_HAND_ERLEDIGT={x}. Ohne diesen Eintrag lehnt der Server das Update ab.',
            { x: version },
          )}
        </Alert>
      )}
      {!plan.complete && (
        <p className="muted">
          {t(
            'Die Änderungen aller Releases seit der laufenden Version ließen sich nicht laden. Der Server sichert deshalb vorher.',
          )}
        </p>
      )}
      {plan.releases
        .slice()
        .reverse()
        .map((r, i) => (
          <details key={r.version} open={i === 0}>
            <summary>{t('HUBIplan {x}', { x: r.version })}</summary>
            <div className="mail-body">{r.notes || t('(ohne Änderungshinweise)')}</div>
          </details>
        ))}
    </section>
  )
}

const BACKUP_REASONS: Record<BackupReason, () => string> = {
  no_way_back: () => t('das Update hat keinen Rückweg'),
  skip: () => t('es überspringt Releases'),
  backup_old: () => t('die letzte vollständige Sicherung ist älter als 24 Stunden'),
}

function StartUpdate({
  version,
  plan,
  onStarted,
}: {
  version: string
  plan: UpdatePlan | null
  onStarted: (s: SelfUpdate) => void
}) {
  const [password, setPassword] = useState('')
  const [backupWanted, setBackupWanted] = useState(true)
  const [manualDone, setManualDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const reasons = plan?.backup_required ?? ['skip']
  const backup = backupWanted || reasons.length > 0
  const manual = (plan?.manual.length ?? 0) > 0
  const last = plan?.backup
  async function start(ev: FormEvent) {
    ev.preventDefault()
    setBusy(true)
    setMessage(null)
    try {
      onStarted(
        await platformApi.startUpdate(version, password, { backup, manual_done: manualDone }),
      )
      setPassword('')
    } catch (err) {
      setMessage(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={start}>
      <h3>{t('Jetzt aktualisieren')}</h3>
      <p>
        {t(
          'Der Server prüft die Signatur des Releases, sichert auf Wunsch vorher und spielt es dann ein. Schlägt etwas fehl, läuft die bisherige Version weiter. Der Betreiber bekommt beim Anstoßen und mit dem Ergebnis eine Mail.',
        )}
      </p>
      <p className="muted">
        {last?.last_ok
          ? t('Letzte vollständige Sicherung: {x}.', { x: formatDateTime(last.last_ok) })
          : t('Vom Backup-Dienst ist noch kein Stand bekannt.')}
      </p>
      <Checkbox
        label={t('Vorher sichern (Datenbank und Dateien)')}
        checked={backup}
        disabled={reasons.length > 0}
        onChange={setBackupWanted}
        hint={
          reasons.length > 0
            ? t('Nötig, weil {x}.', { x: reasons.map((r) => BACKUP_REASONS[r]()).join(', ') })
            : t('Ohne Sicherung geht es einige Minuten schneller.')
        }
      />
      {manual && (
        <Checkbox
          label={t('Die Schritte von Hand sind auf dem Server erledigt.')}
          checked={manualDone}
          onChange={setManualDone}
        />
      )}
      {message && <Alert kind="error">{message}</Alert>}
      <Field
        label={t('Dein Passwort zur Bestätigung')}
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        hint={t('Nur mit Zwei-Faktor-Anmeldung möglich.')}
      />
      <button
        type="submit"
        className="button button-primary"
        disabled={busy || !password || (manual && !manualDone)}
      >
        {t('Auf {x} aktualisieren', { x: version })}
      </button>
    </form>
  )
}

/** Zurück zur Fassung vor dem letzten Selbstupdate (U3); der Server prüft Frist und Stand. */
function Rollback({
  rollback,
  onStarted,
}: {
  rollback: { version: string; until: string }
  onStarted: (s: SelfUpdate) => void
}) {
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  async function start(ev: FormEvent) {
    ev.preventDefault()
    setBusy(true)
    setMessage(null)
    try {
      onStarted(await platformApi.rollbackUpdate(password))
      setPassword('')
    } catch (err) {
      setMessage(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  const version = rollback.version || t('(unbekannt)')
  return (
    <form onSubmit={start}>
      <h3>{t('Zur vorigen Version zurück')}</h3>
      <p>
        {t(
          'Läuft die neue Version, macht aber Probleme, kann der Server bis {y} zu {x} zurückwechseln. Daten, die seit dem Update eingegeben wurden, bleiben erhalten.',
          { x: version, y: formatDateTime(rollback.until) },
        )}
      </p>
      {message && <Alert kind="error">{message}</Alert>}
      <Field
        label={t('Dein Passwort zur Bestätigung')}
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" className="button" disabled={busy || !password}>
        {t('Zurück auf {x}', { x: version })}
      </button>
    </form>
  )
}
