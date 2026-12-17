// Rundschreiben: eigener Bereich für Dachverband, Verein und Abteilung.
// Reiter „Verfassen“ (eigene Rundschreiben), „Verteiler“ (Rundschreiben aus dem
// eigenen Mailprogramm) und beim Verein mit Dachverband „Empfangen“
// (Rundschreiben des Dachverbands an die Vorstände). Im Verein dazu „Glückwünsche“
// zu Geburtstag und Jubiläum.
import { useState } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import { PERM } from '../../api/orgs.ts'
import { circularBase, receivedApi } from '../../api/circulars.ts'
import type { CircularBase, ReceivedCircular } from '../../api/circulars.ts'
import { CircularsArea } from '../../components/circulars/CircularsArea.tsx'
import { GreetingsArea } from '../../components/circulars/GreetingsArea.tsx'
import { MailingListsArea } from '../../components/circulars/MailingListsArea.tsx'
import { MarkupPreview } from '../../components/circulars/MarkupEditor.tsx'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, Tabs } from '../../components/ui.tsx'
import { PageHeader } from '../../components/PageHeader.tsx'
import { LetterheadPage } from '../LetterheadPage.tsx'
import { useOrg } from '../../org/OrgContext.tsx'
import { useTerms } from '../../org/terms.ts'
import { canWriteCirculars, circularsPaused, receivesCirculars } from './access.ts'
import { MfaCircularsNotice } from '../../components/MfaBookingNotice.tsx'
import { t } from '../../i18n/index.ts'
import { NoAccessPage } from '../NoticePages.tsx'

const ROOT = '/rundschreiben'

/** Alte Adressen (/mitglieder/rundschreiben/…, /abteilung/rundschreiben/…) weiterleiten. */
export function MovedCirculars() {
  const rest = useParams()['*'] ?? ''
  return <Navigate to={rest ? `${ROOT}/${rest}` : ROOT} replace />
}

export function CircularsPage() {
  const { active, activeDept } = useOrg()
  let base: CircularBase | null = null
  let write = false
  let receive = false
  if (active && (active.type === 'club' || active.type === 'federation')) {
    base = circularBase.org(active.id)
    write = canWriteCirculars(active)
    receive = receivesCirculars(active)
  } else if (activeDept && activeDept.permissions.includes(PERM.circularsEdit)) {
    base = circularBase.dept(activeDept.id)
    write = true
  }
  const paused = circularsPaused(active)
  // Verfassen ruht in der Frist für die Zwei-Faktor-Anmeldung: Grund nennen (W-02)
  if (paused && !receive)
    return (
      <section>
        <PageHeader />
        <MfaCircularsNotice />
      </section>
    )
  // Keine stille Umleitung auf die Startseite (UX-Audit 16.11. VW-35)
  if (!base || (!write && !receive))
    return <NoAccessPage reason={active || activeDept ? 'right' : 'workspace'} />
  const orgId = active?.id ?? 0
  // Glückwünsche gibt es nur im Verein selbst (nicht im Dachverband, nicht in Untereinheiten)
  const greetings = !!active && active.type === 'club' && base !== null && 'org' in base && write
  const tabs = [
    ...(write ? [{ to: ROOT, label: t('Verfassen') }] : []),
    ...(write ? [{ to: `${ROOT}/verteiler`, label: t('Verteiler') }] : []),
    ...(write ? [{ to: '/rundschreiben/brief', label: t('Brief') }] : []),
    ...(greetings ? [{ to: `${ROOT}/glueckwuensche`, label: t('Glückwünsche') }] : []),
    ...(receive ? [{ to: `${ROOT}/empfangen`, label: t('Empfangen') }] : []),
  ]
  return (
    <section>
      <PageHeader />
      {paused && <MfaCircularsNotice />}
      {tabs.length > 1 && <Tabs items={tabs} />}
      <Routes>
        {receive ? (
          <Route path="empfangen" element={<ReceivedList orgId={orgId} />} />
        ) : (
          <Route path="empfangen" element={<Navigate to={ROOT} replace />} />
        )}
        {write && (
          <Route
            path="verteiler/*"
            element={
              <MailingListsArea base={base} root={`${ROOT}/verteiler`} circularsRoot={ROOT} />
            }
          />
        )}
        {write && <Route path="brief" element={<LetterheadPage embedded />} />}
        {greetings && <Route path="glueckwuensche" element={<GreetingsArea orgId={orgId} />} />}
        {write ? (
          <Route path="*" element={<CircularsArea base={base} root={ROOT} />} />
        ) : (
          <Route path="*" element={<Navigate to={`${ROOT}/empfangen`} replace />} />
        )}
      </Routes>
    </section>
  )
}

function ReceivedList({ orgId }: { orgId: number }) {
  const tm = useTerms()
  const list = useLoad(() => receivedApi.list(orgId), [orgId])
  const [open, setOpen] = useState<ReceivedCircular | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function show(id: number) {
    setError(null)
    if (open?.id === id) {
      setOpen(null)
      return
    }
    try {
      setOpen(await receivedApi.get(orgId, id))
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <div className="card card-wide">
      <h2>{tm.dv_Vom}</h2>
      <p className="muted small">
        {t('Rundschreiben {dv_gen} an die Vorstände {e_gen}.', {
          dv_gen: tm.dv_gen,
          e_gen: tm.e_gen,
        })}
      </p>
      {list.data && list.data.length === 0 && (
        <p className="muted">{t('Noch keine Rundschreiben empfangen.')}</p>
      )}
      {list.data && list.data.length > 0 && (
        <ul className="plain-list">
          {list.data.map((c) => (
            <li key={c.id}>
              <button type="button" className="link-button" onClick={() => void show(c.id)}>
                {c.subject}
              </button>{' '}
              <span className="muted small">
                {c.sender} · {formatDate(c.sent_at)}
              </span>
              {open?.id === c.id && open.body !== undefined && (
                <div className="subcard">
                  <MarkupPreview text={open.body} />
                  {open.attachments && open.attachments.length > 0 && (
                    <p>
                      {t('Anhänge:')}{' '}
                      {open.attachments.map((a, i) => (
                        <span key={a.id}>
                          {i > 0 && ', '}
                          <a href={a.url} target="_blank" rel="noreferrer">
                            {a.name}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {(error || list.error) && <Alert kind="error">{error ?? list.error}</Alert>}
    </div>
  )
}
