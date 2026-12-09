// Datenschutzkonzept Stufe 3: gemessene Maßnahmen (Betreiber und Verein), Löschkonzept mit dem
// letzten Lauf der Löschjobs und Rechte je Rolle. Nur Anzeige; Hinweise ohne Wertung.
import { useState } from 'react'
import { conceptApi } from '../../api/dsgvo.ts'
import type { ConceptApproval, Measure, PledgeOverview } from '../../api/dsgvo.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { errorMessage, formatDate, formatDateTime, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, LoadError, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import './dsgvo.css'

function MeasureList({ items }: { items: Measure[] }) {
  return (
    <dl className="dsgvo-fields">
      {items.map((m) => (
        <div key={m.label}>
          <dt>{m.label}</dt>
          <dd>
            {m.value}
            {m.state === 'hint' && (
              <>
                {' '}
                <span className="badge badge-open">{t('bitte prüfen')}</span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function ApprovalCard({
  base,
  approval,
  onApproved,
}: {
  base: string
  approval: ConceptApproval
  onApproved: () => void
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const latest = approval.latest
  const approve = async () => {
    const yes = await confirmDialog({
      danger: false,
      message: t(
        'Datenschutzkonzept freigeben? Das PDF wird mit deinem Namen und dem heutigen Datum abgelegt und lässt sich danach nicht mehr ändern.',
      ),
      confirmLabel: t('Freigeben'),
    })
    if (!yes) return
    setBusy(true)
    setError(null)
    try {
      await conceptApi.approve(base)
      onApproved()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="card card-wide stack">
      <div className="card-head">
        <h2>{t('Datenschutzkonzept')}</h2>
        <div className="button-row">
          <a className="button" href={conceptApi.pdfUrl(base)} target="_blank" rel="noreferrer">
            {t('Entwurf als PDF')}
          </a>
          {approval.can_approve && (
            <button
              type="button"
              className="button button-primary"
              disabled={busy}
              onClick={() => void approve()}
            >
              {t('Freigeben')}
            </button>
          )}
        </div>
      </div>
      <p className="muted small">
        {t(
          'Fasst Verzeichnis, Maßnahmen, Löschkonzept, Auftragsverarbeiter und Berechtigungen in einem PDF zusammen. Wer den Verein vertritt, gibt es frei; jede Fassung bleibt drei Jahre abrufbar.',
        )}
      </p>
      {latest ? (
        <p>
          {t('Fassung {number}, freigegeben am {date} von {name}', {
            number: latest.number,
            date: formatDate(latest.approved_at),
            name: latest.approved_by,
          })}{' '}
          {approval.changed ? (
            <span className="badge badge-open">{t('seitdem geändert')}</span>
          ) : (
            <span className="badge badge-public">{t('aktuell')}</span>
          )}
        </p>
      ) : (
        <p>{t('Noch keine Fassung freigegeben.')}</p>
      )}
      {!approval.represents && (
        <p className="muted small">
          {t('Freigeben dürfen Personen, die den Verein nach § 26 BGB vertreten.')}
        </p>
      )}
      {approval.represents && !approval.has_mfa && (
        <Alert kind="info">
          {t('Für die Freigabe braucht dein Konto die Zwei-Faktor-Anmeldung.')}
        </Alert>
      )}
      {error && <Alert kind="error">{error}</Alert>}
      {approval.versions.length > 0 && (
        <ul className="plain-list small">
          {approval.versions.map((v) => (
            <li key={v.id}>
              <a href={conceptApi.versionPdfUrl(base, v.id)} target="_blank" rel="noreferrer">
                {t('Fassung {number}', { number: v.number })}
              </a>{' '}
              <span className="muted">
                {formatDateTime(v.approved_at)} · {v.approved_by}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function PledgeSettings({ base, pledge }: { base: string; pledge: PledgeOverview }) {
  const [roles, setRoles] = useState(pledge.roles)
  const [version, setVersion] = useState(pledge.settings_version)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const toggle = async (id: number, required: boolean) => {
    const next = roles.map((r) => (r.id === id ? { ...r, required } : r))
    setBusy(true)
    setError(null)
    try {
      const saved = await conceptApi.savePledgeRoles(
        base,
        next.filter((r) => !r.required).map((r) => r.id),
        version,
      )
      setRoles(next)
      setVersion(saved.version)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="card card-wide stack">
      <h2>{t('Verpflichtung auf Vertraulichkeit')}</h2>
      <p className="muted small">
        {t(
          'Wer eine Rolle hat, bestätigt einmal, Personendaten vertraulich und nur für den Verein zu nutzen. Die Bitte steht bei den Betroffenen unter „Zu erledigen“.',
        )}
      </p>
      <p>
        {pledge.required
          ? t('Bestätigt von {m} von {n}', { m: pledge.confirmed, n: pledge.required })
          : t('Für keine Rolle verlangt')}
      </p>
      {error && <Alert kind="error">{error}</Alert>}
      {roles.length > 0 && (
        <fieldset className="stack">
          <legend>{t('Verlangt für')}</legend>
          {roles.map((r) => (
            <Checkbox
              key={r.id}
              label={r.name}
              checked={r.required}
              disabled={!pledge.can_edit}
              busy={busy}
              onChange={(v) => void toggle(r.id, v)}
            />
          ))}
        </fieldset>
      )}
    </section>
  )
}

export function ConceptArea({ base }: { base: string }) {
  const { data, error, reload } = useLoad(() => conceptApi.concept(base), [base])
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  const { measures, deletion, rights } = data
  return (
    <div className="stack">
      <ApprovalCard base={base} approval={data.approval} onApproved={reload} />
      <section className="card card-wide stack">
        <h2>{t('Technische und organisatorische Maßnahmen')}</h2>
        <p className="muted small">
          {t(
            'Was HUBIplan selbst feststellen kann, mit dem heutigen Stand. Was sich nicht messen lässt (etwa Zutritt zum Rechenzentrum oder Umgang mit Ausdrucken), steht im Freitext der Maßnahmen im Reiter Verzeichnis.',
          )}
        </p>
        <h3>{t('Betrieb der Plattform')}</h3>
        <MeasureList items={measures.operator} />
        <h3>{t('Im Verein')}</h3>
        <MeasureList items={measures.club} />
        {measures.text && (
          <>
            <h3>{t('Ergänzt vom Verein')}</h3>
            <p className="small pre-line">{measures.text}</p>
          </>
        )}
      </section>
      <section className="card card-wide stack">
        <h2>{t('Löschkonzept')}</h2>
        <p className="muted small">
          {t(
            'Je Verarbeitungstätigkeit die Frist und, wo HUBIplan selbst löscht, der letzte erfolgreiche Lauf.',
          )}
        </p>
        <ul className="item-list dsgvo-list" aria-label={t('Löschkonzept')}>
          {deletion.map((row) => (
            <li key={row.key || `eigen-${row.id}`} className="item-row">
              <div className="item-row-info">
                <strong>{row.title}</strong>
                <div className="small pre-line">{row.retention}</div>
                <div className="muted small">
                  {row.automatic
                    ? row.jobs.map((j) => (
                        <div key={j.name}>
                          {j.last_success_at
                            ? t('automatisch, zuletzt {date}', {
                                date: formatDateTime(j.last_success_at),
                              })
                            : t('automatisch, noch nicht gelaufen')}
                          {j.overdue && (
                            <>
                              {' '}
                              <span className="badge badge-open">{t('überfällig')}</span>
                            </>
                          )}
                        </div>
                      ))
                    : t('von Hand')}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <PledgeSettings base={base} pledge={data.pledge} />
      <section className="card card-wide stack">
        <h2>{t('Vorprüfung zur Datenschutz-Folgenabschätzung')}</h2>
        <p className="muted small">
          {t(
            'Anzeichen für ein hohes Risiko, die HUBIplan am Verein erkennt. Ob eine Datenschutz-Folgenabschätzung nötig ist, entscheidet der Verein, etwa anhand der Liste der Aufsichtsbehörden (Art. 35 DSGVO).',
          )}
        </p>
        <ul className="plain-list">
          {data.checks.dsfa.items.map((i) => (
            <li key={i.key}>
              {i.label}{' '}
              {i.found ? (
                <span className="badge badge-open">{t('trifft zu')}</span>
              ) : (
                <span className="badge">{t('nicht erkannt')}</span>
              )}
              <div className="muted small">{i.note}</div>
            </li>
          ))}
        </ul>
        <MeasureList items={[data.checks.dpo]} />
      </section>
      <section className="card card-wide stack">
        <h2>{t('Berechtigungen')}</h2>
        <p className="muted small">
          {t(
            'Welche Rolle welchen Bereich lesen oder bearbeiten darf. Wer eine Rolle hat, steht unter Einstellungen › Rollen.',
          )}
        </p>
        {rights.roles.length === 0 ? (
          <p>{t('Noch keine Rollen angelegt.')}</p>
        ) : (
          <ul className="item-list dsgvo-list" aria-label={t('Berechtigungen')}>
            {rights.roles.map((r) => {
              const names = (level: 'view' | 'edit') =>
                rights.areas
                  .filter((a) => r.levels[a.id] === level)
                  .map((a) => a.label)
                  .join(', ')
              return (
                <li key={r.id} className="item-row">
                  <div className="item-row-info">
                    <strong>{r.name}</strong>{' '}
                    <span className="muted small">{t('{n} Inhaber', { n: r.holders })}</span>
                    {names('edit') && (
                      <div className="small">
                        {t('bearbeiten: {areas}', { areas: names('edit') })}
                      </div>
                    )}
                    {names('view') && (
                      <div className="small">{t('lesen: {areas}', { areas: names('view') })}</div>
                    )}
                    {!names('edit') && !names('view') && (
                      <div className="muted small">{t('keine Bereiche')}</div>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
