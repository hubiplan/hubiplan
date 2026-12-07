// Verzehrkonto im Mitgliederbereich: offener Betrag, Obergrenze, offene Striche und Rechnungen.
// Eintragen und Zurücknehmen macht der Thekendienst in der Verwaltung.
import { portalTabApi } from '../../api/tabs.ts'
import { formatDate, useLoad } from '../../components/forms.ts'
import { EmptyState, LoadError, Loading } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'

export function PortalTabs({ accessId }: { accessId: number }) {
  const { data, error, reload } = useLoad(() => portalTabApi.get(accessId), [accessId])
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  return (
    <div className="stack">
      <section className="card stack-sm">
        <h2>{t('Offen: {sum}', { sum: formatEuro(Number(data.balance)) })}</h2>
        {data.limit && (
          <p className="muted">{t('Obergrenze: {sum}', { sum: formatEuro(Number(data.limit)) })}</p>
        )}
        <p className="muted small">
          {t(
            'Der Verein rechnet das Offene gesammelt per Rechnung ab. Fehlt ein Strich oder ist einer zu viel, sag dem Thekendienst Bescheid.',
          )}
        </p>
        {data.open.length === 0 ? (
          <EmptyState title={t('Nichts offen')}>
            {t('Auf deinem Verzehrkonto steht gerade nichts.')}
          </EmptyState>
        ) : (
          <ul className="plain-list">
            {data.open.map((e) => (
              <li key={e.id}>
                {formatDate(e.day)}: {e.quantity} × {e.name} ({formatEuro(Number(e.total))})
                {e.event_title && <span className="muted small"> · {e.event_title}</span>}
              </li>
            ))}
          </ul>
        )}
      </section>
      {data.invoices.length > 0 && (
        <section className="card stack-sm">
          <h2>{t('Abgerechnet')}</h2>
          <ul className="plain-list">
            {data.invoices.map((i) => (
              <li key={i.id}>
                {formatDate(i.date)}: {i.number}, {i.subject} ({formatEuro(Number(i.total))})
              </li>
            ))}
          </ul>
          <p className="muted small">{t('Die Rechnungen findest du unter Rechnungen.')}</p>
        </section>
      )}
    </div>
  )
}
