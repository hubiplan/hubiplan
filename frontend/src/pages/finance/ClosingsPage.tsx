// Kasse: Jahresabschluss mit Kassenbericht; danach ist das Geschäftsjahr gesperrt.
import { NextcloudSave } from '../../components/NextcloudFiles.tsx'
import { useState } from 'react'
import { financeApi } from '../../api/finance.ts'
import type { Closings, Retention } from '../../api/finance.ts'
import { errorMessage, formatDate, formatDateTime, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, LoadError, Loading } from '../../components/ui.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { confirmDialog, promptDialog } from '../../components/dialog.ts'
import { Term, Why } from '../../learning/Aids.tsx'
import { Checklist } from '../../learning/Checklist.tsx'
import { closingChecks } from '../../learning/checks.ts'
import { t } from '../../i18n/index.ts'
import { useFinanceSettings } from '../../components/masterData.ts'
import { HiddenTh } from '../../components/HiddenTh.tsx'

function todayIso(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function ClosingsPage() {
  const org = useActiveOrg()
  const { data, error, reload, setData } = useLoad(() => financeApi.closings(org.id), [org.id])
  const settings = useFinanceSettings(org.id)
  const [lockDate, setLockDate] = useState('')
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  if (error) return <LoadError message={error} onRetry={() => void reload()} />
  if (!data) return <Loading />
  // Prüfliste für das älteste Jahr, das jetzt abgeschlossen werden kann
  const next = [...data.years]
    .sort((a, b) => a.year - b.year)
    .find((y) => !y.closed && !y.running && y.checks)

  async function close(year: number, label: string) {
    if (
      !(await confirmDialog({
        title: t('Geschäftsjahr {label} abschließen?', { label }),
        message: t(
          'Danach lassen sich Buchungen dieses Jahres nicht mehr ändern, löschen oder neu nummerieren.',
        ),
        confirmLabel: t('Abschließen'),
        danger: false,
      }))
    )
      return
    setBusy(true)
    setNotice(null)
    try {
      setData(await financeApi.closeYear(org.id, year))
      setNotice({ kind: 'success', text: t('Geschäftsjahr {label} ist abgeschlossen.', { label }) })
    } catch (err) {
      setNotice({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  const fourEyes = !!data.reopen_four_eyes

  async function reopen(year: number, label: string) {
    const reason = await promptDialog({
      title: fourEyes
        ? t('Aufheben des Abschlusses {label} beantragen?', { label })
        : t('Abschluss {label} aufheben?', { label }),
      message:
        (fourEyes
          ? t('Eine andere Person mit Rollenverwaltung muss den Antrag bestätigen. ')
          : '') +
        t('Der bisherige Stand bleibt mit Grund gespeichert. Beim erneuten Abschluss siehst du, ') +
        t('was sich gegenüber diesem Stand geändert hat.'),
      label: t('Grund'),
      confirmLabel: fourEyes ? t('Beantragen') : t('Aufheben'),
    })
    if (reason === null) return
    await run(
      () => financeApi.reopenYear(org.id, year, reason),
      fourEyes
        ? t('Aufheben von {label} beantragt. Jetzt muss eine zweite Person bestätigen.', { label })
        : t('Abschluss {label} aufgehoben.', { label }),
    )
  }

  async function confirmReopen(year: number, label: string) {
    if (
      !(await confirmDialog({
        final: false,
        title: t('Abschluss {label} aufheben?', { label }),
        message: t('Du bestätigst den Antrag als zweite Person. Danach ist das Jahr wieder offen.'),
        confirmLabel: t('Bestätigen und aufheben'),
      }))
    )
      return
    await run(
      () => financeApi.confirmReopen(org.id, year),
      t('Abschluss {label} aufgehoben.', { label }),
    )
  }

  async function run(action: () => Promise<Closings>, success: string) {
    setBusy(true)
    setNotice(null)
    try {
      setData(await action())
      setNotice({ kind: 'success', text: success })
    } catch (err) {
      setNotice({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  async function purge(year: number, label: string, records: boolean) {
    if (
      !(await confirmDialog({
        final: true,
        title: t('Geschäftsjahr {label} bereinigen?', { label }),
        message: records
          ? t('Die Aufbewahrungsfrist ist abgelaufen. Belegdateien und PDFs werden gelöscht; ') +
            t('Namen, Anschriften, Buchungstexte und Bankdaten werden anonymisiert. Beträge, ') +
            t('Konten und Kategorien bleiben. Das lässt sich nicht rückgängig machen.')
          : t(
              'Die Aufbewahrungsfrist für Belege ist abgelaufen. Belegdateien, archivierte PDFs, ',
            ) +
            t(
              'Kontoauszugs- und SEPA-Dateien sowie Unterschriften werden gelöscht. Die Buchungen ',
            ) +
            t('bleiben. Das lässt sich nicht rückgängig machen.'),
        confirmLabel: t('Endgültig bereinigen'),
        danger: true,
      }))
    )
      return
    setBusy(true)
    setNotice(null)
    try {
      const result = await financeApi.purgeYear(org.id, year)
      setNotice({
        kind: 'success',
        text: t('Geschäftsjahr {label}: {done}.', { label, done: result.done }),
      })
      await reload()
    } catch (err) {
      setNotice({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  /** Löschsperre setzen (reason) oder aufheben (leer); Fachfrage FQ10 */
  async function hold(year: number, label: string, active: boolean) {
    let reason = ''
    if (active) {
      if (
        !(await confirmDialog({
          title: t('Löschsperre für {label} aufheben?', { label }),
          message: t(
            'Nach Ablauf der Aufbewahrungsfrist lassen sich die Daten dann wieder bereinigen.',
          ),
          confirmLabel: t('Aufheben'),
          danger: false,
        }))
      )
        return
    } else {
      const given = await promptDialog({
        title: t('Löschsperre für {label} setzen?', { label }),
        message: t(
          'Solange die Sperre gilt, wird für dieses Geschäftsjahr nichts gelöscht, auch nach Ablauf der Aufbewahrungsfrist. Zum Beispiel bei einer laufenden Prüfung oder einem Rechtsstreit.',
        ),
        label: t('Grund'),
        confirmLabel: t('Sperre setzen'),
      })
      if (given === null || !given.trim()) return
      reason = given
    }
    setBusy(true)
    setNotice(null)
    try {
      await financeApi.setRetentionHold(org.id, year, reason)
      setNotice({
        kind: 'success',
        text: active
          ? t('Löschsperre für {label} aufgehoben.', { label })
          : t('Löschsperre für {label} gesetzt.', { label }),
      })
      await reload()
    } catch (err) {
      setNotice({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  async function lock() {
    if (!lockDate) return
    if (
      !(await confirmDialog({
        title: t('Kasse bis {x} festschreiben?', { x: formatDate(lockDate) }),
        message:
          t('Buchungen bis zu diesem Tag lassen sich danach nicht mehr ändern oder löschen, nur ') +
          t('stornieren. Das lässt sich nicht zurücknehmen.'),
        confirmLabel: t('Festschreiben'),
        danger: false,
      }))
    )
      return
    setBusy(true)
    setNotice(null)
    try {
      settings.setData(await financeApi.lockUntil(org.id, lockDate))
      setLockDate('')
      setNotice({
        kind: 'success',
        text: t('Kasse bis {x} festgeschrieben.', { x: formatDate(lockDate) }),
      })
    } catch (err) {
      setNotice({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  const fixedUntil = settings.data
    ? [settings.data.locked_until, settings.data.auto_locked_until]
        .filter((x): x is string => !!x)
        .sort()
        .pop()
    : undefined

  return (
    <div className="card card-wide">
      {settings.data && (
        <section className="subcard">
          <h2>{t('Festschreibung')}</h2>
          <p className="muted small">
            {t(
              'Buchungen werden automatisch festgeschrieben, sobald der Folgemonat vorbei ist; danach lassen sie sich nur noch stornieren. Nachträglich erfasste Buchungen bleiben bis zum Ende des Folgemonats ihrer Erfassung änderbar.',
            )}
          </p>
          {/* Aufklapper nicht in <p>: <details> und sein Text sind kein Fließtext (W-20 b) */}
          <Why k="booking_fixed" />
          <p>
            {t('Festgeschrieben bis')} <strong>{fixedUntil ? formatDate(fixedUntil) : '–'}</strong>
            {settings.data.locked_until && (
              <span className="muted small">
                {' '}
                {t('(von Hand bis {x})', { x: formatDate(settings.data.locked_until) })}
              </span>
            )}
          </p>
          {settings.data.can_edit && (
            <div className="button-row">
              <label>
                <span className="sr-only">{t('Festschreiben bis')}</span>
                <input
                  type="date"
                  aria-label={t('Festschreiben bis')}
                  value={lockDate}
                  max={todayIso()}
                  onChange={(e) => setLockDate(e.target.value)}
                />
              </label>
              <button
                type="button"
                className="button button-ghost"
                disabled={busy || !lockDate}
                onClick={() => void lock()}
              >
                {t('Früher festschreiben')}
              </button>
            </div>
          )}
        </section>
      )}
      <h2>{t('Jahresabschluss')}</h2>
      <p className="muted small">
        {t('Der')} <Term k="cash_report">{t('Kassenbericht')}</Term>{' '}
        {t(
          'zeigt Anfangs- und Endbestand je Konto sowie Einnahmen und Ausgaben nach Kategorie, mit Feldern für die Unterschriften der',
        )}{' '}
        <Term k="auditors">{t('Kassenprüfer')}</Term>
        {t(
          '. Nach dem Abschluss ist das Geschäftsjahr gesperrt. Korrekturen laufen dann als neue Buchung im laufenden Jahr. Der Datenexport (ZIP) dient der',
        )}{' '}
        <Term k="data_access">{t('Datenträgerüberlassung')}</Term>{' '}
        {t('bei einer Prüfung. Nach Ablauf der')}{' '}
        <Term k="retention_period">{t('Aufbewahrungsfrist')}</Term>{' '}
        {t('lassen sich Belege löschen und Bücher anonymisieren.')}
      </p>
      <Why k="closing_lock" />
      {data.can_confirm_reopen && data.can_request_reopen && (
        <Checkbox
          label={t('Abschluss nur zu zweit aufheben (Kasse beantragt, Vorstand bestätigt)')}
          checked={fourEyes}
          disabled={busy}
          onChange={(on) =>
            void run(
              async () => {
                await financeApi.updateSettings(org.id, { reopen_four_eyes: on })
                return financeApi.closings(org.id)
              },
              on
                ? t('Ein Abschluss lässt sich jetzt nur noch zu zweit aufheben.')
                : t('Ein Abschluss lässt sich wieder allein aufheben.'),
            )
          }
        />
      )}
      {data.can_reopen && <Why k="reopen_closing" />}
      {data.years.some((y) => y.retention?.documents_due || y.retention?.records_due) && (
        <Why k="retention_end" />
      )}
      {next?.checks && data.can_close && (
        <Checklist
          title={t('Vor dem Abschluss {label}', { label: next.label })}
          items={closingChecks(next.checks)}
        />
      )}
      {notice && <Alert kind={notice.kind}>{notice.text}</Alert>}
      <table className="table">
        <thead>
          <tr>
            <th>
              <Term k="fiscal_year_term">{t('Geschäftsjahr')}</Term>
            </th>
            <th>{t('Stand')}</th>
            <HiddenTh />
          </tr>
        </thead>
        <tbody>
          {data.years.map((y) => (
            <tr key={y.year}>
              <td>
                <strong>{y.label}</strong>
                <div className="muted small">{t('bis {x}', { x: formatDate(y.end_date) })}</div>
              </td>
              <td>
                {y.closed
                  ? t('abgeschlossen {x}{x2}', {
                      x: y.closed_at ? formatDateTime(y.closed_at) : '',
                      x2: y.closed_by ? t(' von {name}', { name: y.closed_by }) : '',
                    })
                  : y.running
                    ? t('läuft noch')
                    : t('offen')}
                {y.reopen_request && (
                  <div className="small">
                    {t('Aufheben beantragt von {by} am {at}: {reason}', {
                      by: y.reopen_request.by,
                      at: formatDateTime(y.reopen_request.at),
                      reason: y.reopen_request.reason,
                    })}
                  </div>
                )}
                {(y.reopened ?? []).map((h) => (
                  <div key={h.reopened_at} className="muted small">
                    {t('Abschluss vom {x} aufgehoben am', { x: formatDateTime(h.closed_at) })}{' '}
                    {formatDateTime(h.reopened_at)}
                    {h.reopened_by
                      ? t(' von {reopened_by}', { reopened_by: h.reopened_by })
                      : ''}: {h.reason}
                  </div>
                ))}
                {y.retention && <RetentionNote r={y.retention} />}
                {y.closed && (y.changes ?? []).length > 0 && (
                  <details className="small">
                    <summary>{t('Änderungen gegenüber dem aufgehobenen Stand')}</summary>
                    <ul>
                      {(y.changes ?? []).map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </td>
              <td className="actions">
                <a
                  className="link-button"
                  href={financeApi.reportUrl(org.id, y.year)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t('Kassenbericht')}
                </a>{' '}
                <NextcloudSave
                  source={financeApi.reportUrl(org.id, y.year)}
                  filename={`kassenbericht-${y.year}.pdf`}
                  category="finance"
                  target="finance"
                />{' '}
                <a
                  className="link-button"
                  href={financeApi.exportUrl(org.id, y.year)}
                  title={t(
                    'Alle Finanzdaten des Jahres mit Belegen, Rechnungen, Kontoauszügen und Protokoll als ZIP, z. B. für das Finanzamt',
                  )}
                >
                  {t('Datenexport (ZIP)')}
                </a>{' '}
                {settings.data?.datev_enabled && (
                  <>
                    <a
                      className="link-button"
                      href={financeApi.datevUrl(org.id, y.year)}
                      title={t('Buchungsstapel im DATEV-Format für die Steuerberatung')}
                    >
                      DATEV
                    </a>{' '}
                  </>
                )}
                {data.can_close && !y.closed && !y.running && (
                  <button
                    type="button"
                    className="link-button"
                    disabled={busy}
                    onClick={() => void close(y.year, y.label)}
                  >
                    {t('Abschließen')}
                  </button>
                )}
                {(fourEyes ? data.can_request_reopen && !y.reopen_request : data.can_reopen) &&
                  y.closed &&
                  !y.retention?.documents_purged_at &&
                  !y.retention?.records_purged_at && (
                    <button
                      type="button"
                      className="link-button"
                      disabled={busy}
                      onClick={() => void reopen(y.year, y.label)}
                    >
                      {fourEyes ? t('Aufheben beantragen') : t('Abschluss aufheben')}
                    </button>
                  )}
                {y.reopen_request && data.can_confirm_reopen && !y.reopen_request.mine && (
                  <button
                    type="button"
                    className="link-button"
                    disabled={busy}
                    onClick={() => void confirmReopen(y.year, y.label)}
                  >
                    {t('Bestätigen und aufheben')}
                  </button>
                )}
                {y.reopen_request && (y.reopen_request.mine || data.can_confirm_reopen) && (
                  <>
                    {' '}
                    <button
                      type="button"
                      className="link-button"
                      disabled={busy}
                      onClick={() =>
                        void run(
                          () => financeApi.withdrawReopen(org.id, y.year),
                          t('Antrag zurückgezogen.'),
                        )
                      }
                    >
                      {t('Antrag zurückziehen')}
                    </button>
                  </>
                )}
                {data.can_reopen && y.retention && !y.retention.records_purged_at && (
                  <>
                    {' '}
                    <button
                      type="button"
                      className="link-button"
                      disabled={busy}
                      onClick={() => void hold(y.year, y.label, !!y.retention?.hold)}
                    >
                      {y.retention.hold ? t('Löschsperre aufheben') : t('Löschsperre setzen')}
                    </button>
                  </>
                )}
                {data.can_reopen &&
                  !y.retention?.hold &&
                  (y.retention?.documents_due || y.retention?.records_due) && (
                    <>
                      {' '}
                      <button
                        type="button"
                        className="link-button"
                        disabled={busy}
                        onClick={() => void purge(y.year, y.label, !!y.retention?.records_due)}
                      >
                        {y.retention?.records_due ? t('Daten bereinigen') : t('Belege löschen')}
                      </button>
                    </>
                  )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Aufbewahrungsfrist: Belege 8 Jahre, Bücher 10 Jahre nach Ende des Kalenderjahres. */
function RetentionNote({ r }: { r: Retention }) {
  return (
    <div className="muted small">
      {r.hold && (
        <div>
          <strong>
            {t('Löschsperre seit {x}{x2}: {reason}', {
              x: r.hold_at ? formatDateTime(r.hold_at) : '',
              x2: r.hold_by ? t(' von {name}', { name: r.hold_by }) : '',
              reason: r.hold,
            })}
          </strong>
        </div>
      )}
      {r.records_purged_at
        ? t('Bücher anonymisiert am {x}{x2}', {
            x: formatDateTime(r.records_purged_at),
            x2: r.purged_by ? t(' von {name}', { name: r.purged_by }) : '',
          })
        : r.documents_purged_at
          ? t('Belege gelöscht am {x}{x2}; Bücher ab {x3} zu anonymisieren', {
              x: formatDateTime(r.documents_purged_at),
              x2: r.purged_by ? t(' von {name}', { name: r.purged_by }) : '',
              x3: formatDate(r.records_from),
            })
          : r.documents_due || r.records_due
            ? t('Aufbewahrungsfrist abgelaufen: Daten können bereinigt werden.')
            : t('Aufbewahrungsfrist: Belege löschbar ab {x}, Bücher ab {x2}', {
                x: formatDate(r.documents_from),
                x2: formatDate(r.records_from),
              })}
    </div>
  )
}
