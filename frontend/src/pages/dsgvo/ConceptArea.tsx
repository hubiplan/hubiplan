// Datenschutzkonzept Stufe 3: gemessene Maßnahmen (Betreiber und Verein), Löschkonzept mit dem
// letzten Lauf der Löschjobs und Rechte je Rolle. Nur Anzeige; Hinweise ohne Wertung.
import { conceptApi } from '../../api/dsgvo.ts'
import type { Measure } from '../../api/dsgvo.ts'
import { formatDateTime, useLoad } from '../../components/forms.ts'
import { LoadError, Loading } from '../../components/ui.tsx'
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

export function ConceptArea({ base }: { base: string }) {
  const { data, error, reload } = useLoad(() => conceptApi.concept(base), [base])
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  const { measures, deletion, rights } = data
  return (
    <div className="stack">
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
        <div className="table-scroll">
          <table className="table" aria-label={t('Löschkonzept')}>
            <thead>
              <tr>
                <th>{t('Tätigkeit')}</th>
                <th>{t('Löschfrist')}</th>
                <th>{t('Löschung')}</th>
              </tr>
            </thead>
            <tbody>
              {deletion.map((row) => (
                <tr key={row.key || `eigen-${row.id}`}>
                  <td>{row.title}</td>
                  <td className="pre-line">{row.retention}</td>
                  <td>
                    {row.automatic ? (
                      <ul className="plain-list small">
                        {row.jobs.map((j) => (
                          <li key={j.name}>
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
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="muted small">{t('von Hand')}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
          <div className="table-scroll">
            <table className="table dsgvo-rights" aria-label={t('Berechtigungen')}>
              <thead>
                <tr>
                  <th>{t('Bereich')}</th>
                  {rights.roles.map((r) => (
                    <th key={r.id}>
                      {r.name}
                      <div className="muted small">{t('{n} Inhaber', { n: r.holders })}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rights.areas.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">{a.label}</th>
                    {rights.roles.map((r) => (
                      <td key={r.id}>
                        {r.levels[a.id] === 'edit'
                          ? t('bearbeiten')
                          : r.levels[a.id] === 'view'
                            ? t('lesen')
                            : '–'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
