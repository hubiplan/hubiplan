// Verpflichtung auf Vertraulichkeit (Datenschutzkonzept Stufe 4): Jede Person mit einer Rolle
// bestätigt einmal, Personendaten vertraulich zu behandeln. Für alle mit einer Rolle, auch ohne
// Recht auf die Datenschutz-Werkzeuge.
import { useState } from 'react'
import { conceptApi, dsgvoBase } from '../../api/dsgvo.ts'
import { PageHeader } from '../../components/PageHeader.tsx'
import { errorMessage, formatDateTime, useLoad } from '../../components/forms.ts'
import { Alert, LoadError, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { useOrg } from '../../org/OrgContext.tsx'
import { NoAccessPage } from '../NoticePages.tsx'

export function PledgePage() {
  const { active } = useOrg()
  if (!active || (active.type !== 'club' && active.type !== 'federation')) {
    return <NoAccessPage reason="workspace" />
  }
  return <PledgeCard base={dsgvoBase(active.id)} />
}

function PledgeCard({ base }: { base: string }) {
  const { data, error, reload, setData } = useLoad(() => conceptApi.pledge(base), [base])
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  return (
    <section className="stack">
      <PageHeader title={t('Verpflichtung auf Vertraulichkeit')} />
      <section className="card stack">
        <p className="pre-line">{data.text}</p>
        {data.confirmed_at ? (
          <Alert kind="success">
            {t('Bestätigt am {date}.', { date: formatDateTime(data.confirmed_at) })}
          </Alert>
        ) : (
          <>
            {!data.required && (
              <p className="muted small">
                {t('Für deine Rollen verlangt der Verein diese Bestätigung nicht.')}
              </p>
            )}
            {actionError && <Alert kind="error">{actionError}</Alert>}
            <div className="button-row">
              <button
                type="button"
                className="button button-primary"
                disabled={busy}
                onClick={async () => {
                  setBusy(true)
                  setActionError(null)
                  try {
                    setData(await conceptApi.confirmPledge(base))
                  } catch (err) {
                    setActionError(errorMessage(err))
                  } finally {
                    setBusy(false)
                  }
                }}
              >
                {t('Verpflichtung bestätigen')}
              </button>
            </div>
          </>
        )}
      </section>
    </section>
  )
}
