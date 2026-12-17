// Rechnungen im Abteilungsbereich (Sammelrechnungen) und im Mitgliederbereich.
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { FormEvent, ReactNode } from 'react'
import { portalBillingApi } from '../../api/billing.ts'
import type { InvoiceRow } from '../../api/billing.ts'
import { portalPayApi } from '../../api/onlinepay.ts'
import type { PayCheck } from '../../api/onlinepay.ts'
import { ApiError } from '../../api/client.ts'
import { euro } from '../../api/finance.ts'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, Field, Loading } from '../../components/ui.tsx'
import { StatusBadge } from './StatusBadge.tsx'
import { confirmDialog } from '../../components/dialog.ts'
import { useOrg } from '../../org/OrgContext.tsx'
import { useTerms } from '../../org/terms.ts'
import { t } from '../../i18n/index.ts'
import { HiddenTh } from '../../components/HiddenTh.tsx'

export function DeptInvoices({ deptId }: { deptId: number }) {
  const { data, error } = useLoad(() => portalBillingApi.deptInvoices(deptId), [deptId])
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />
  if (data.length === 0)
    return (
      <div className="card empty-state">
        <p>{t('Noch keine Sammelrechnungen.')}</p>
      </div>
    )
  return (
    <div className="stack">
      {data.map((inv) => (
        <div key={inv.id} className="card card-wide">
          <div className="card-head">
            <h2>
              {inv.number} <StatusBadge row={inv} />
            </h2>
            <a
              className="button button-ghost push-right"
              href={portalBillingApi.deptPdfUrl(deptId, inv.id)}
              target="_blank"
              rel="noreferrer"
            >
              PDF
            </a>
          </div>
          <p>
            {inv.subject} {t('· vom {x} · fällig', { x: formatDate(inv.date) })}{' '}
            {formatDate(inv.due_date)}
          </p>
          <table className="table">
            <thead>
              <tr>
                <th>{t('Mitglied')}</th>
                <HiddenTh label={t('Angaben')} />
                <th className="num">{t('Beitrag')}</th>
              </tr>
            </thead>
            <tbody>
              {inv.lines.map((l) => (
                <tr key={l.id}>
                  <td>{l.text}</td>
                  <td className="muted small">{l.detail}</td>
                  <td className="num">{euro(l.amount)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th>{t('Gesamt')}</th>
                <td />
                <th className="num">{euro(inv.total)}</th>
              </tr>
              {Number(inv.paid) > 0 && (
                <tr>
                  <th>{t('bezahlt')}</th>
                  <td />
                  <th className="num">{euro(inv.paid)}</th>
                </tr>
              )}
            </tfoot>
          </table>
        </div>
      ))}
    </div>
  )
}

export function PortalInvoices({ accessId, empty }: { accessId: number; empty?: ReactNode }) {
  const tm = useTerms()
  const { data, error, reload } = useLoad(() => portalBillingApi.invoices(accessId), [accessId])
  const returned = usePayReturn(accessId, reload)
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return null
  if (data.invoices.length === 0 && data.collective.length === 0) return empty ?? null
  return (
    <div className="card card-wide">
      <h2>{t('Meine Rechnungen')}</h2>
      {returned}
      {data.invoices.length > 0 && (
        <table className="table">
          <tbody>
            {data.invoices.map((inv) => (
              <tr key={inv.id}>
                <td>
                  <a
                    href={portalBillingApi.pdfUrl(accessId, inv.id)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {inv.number}
                  </a>
                  <div className="muted small">
                    {inv.issuer_name && t('{issuer_name} · ', { issuer_name: inv.issuer_name })}
                    {inv.subject} {t('· fällig')} {formatDate(inv.due_date)}
                  </div>
                  {inv.has_cancellation_pdf && (
                    <div className="small">
                      <a
                        href={portalBillingApi.cancellationPdfUrl(accessId, inv.id)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t('Stornorechnung')}
                      </a>
                    </div>
                  )}
                </td>
                <td>
                  <StatusBadge row={inv} />
                </td>
                <td className="num">
                  {euro(inv.total)}
                  {Number(inv.paid) > 0 && Number(inv.outstanding) > 0 && (
                    <div className="muted small">
                      {t('offen')} {euro(inv.outstanding)}
                    </div>
                  )}
                  {inv.status === 'open' && Number(inv.outstanding) > 0 && (
                    <OnlinePayButton accessId={accessId} invoice={inv} />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {data.collective.length > 0 && (
        <>
          <p className="muted small">
            {t('Diese Beiträge laufen über die Sammelrechnung {deines}:', { deines: tm.deines })}
          </p>
          <ul>
            {data.collective.map((c) => (
              <li key={c.id}>
                {c.subject} ({c.department_name}): {euro(c.amount)} · {c.status_label}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

/** Rückkehr von der Bezahlseite des Anbieters: Stand abfragen und melden. */
function usePayReturn(accessId: number, reload: () => void) {
  const [params, setParams] = useSearchParams()
  const [result, setResult] = useState<PayCheck | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const done = useRef(false)
  const { portal, select } = useOrg()
  const invoice = Number(params.get('bezahlt'))
  const target = Number(params.get('zugang'))
  const forMe = target === accessId && invoice > 0
  // Zurück von der Bezahlseite, aber ein anderer Zugang ist gewählt: zum richtigen wechseln
  useEffect(() => {
    if (invoice > 0 && target !== accessId && portal.some((a) => a.id === target))
      select(`p:${target}`)
  }, [invoice, target, accessId, portal, select])
  useEffect(() => {
    if (!forMe || done.current) return
    done.current = true
    portalPayApi
      .check(accessId, invoice)
      .then((r) => {
        setResult(r)
        reload()
      })
      .catch((err) => setProblem(errorMessage(err)))
      .finally(() => {
        const next = new URLSearchParams(params)
        next.delete('bezahlt')
        next.delete('zugang')
        next.delete('abgebrochen')
        setParams(next, { replace: true })
      })
  }, [forMe, accessId, invoice, params, setParams, reload])
  if (problem) return <Alert kind="error">{problem}</Alert>
  if (!result) return null
  if (result.status === 'paid')
    return <Alert kind="success">{t('Danke, die Zahlung ist angekommen.')}</Alert>
  if (result.status === 'open')
    return (
      <Alert kind="info">
        {t('Die Zahlung ist noch nicht bestätigt. Das kann ein paar Minuten dauern.')}
      </Alert>
    )
  if (result.status === 'cancelled')
    return <Alert kind="info">{t('Die Zahlung wurde abgebrochen.')}</Alert>
  return <Alert kind="error">{t('Die Zahlung hat nicht geklappt.')}</Alert>
}

/** „Jetzt online bezahlen“, wenn der ausstellende Verein einen Anbieter eingerichtet hat. */
function OnlinePayButton({ accessId, invoice }: { accessId: number; invoice: InvoiceRow }) {
  const { data } = useLoad(() => portalPayApi.info(accessId, invoice.id), [accessId, invoice.id])
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  if (!data?.available) return null
  return (
    <div className="small">
      <button
        type="button"
        className="btn btn-primary btn-small"
        disabled={busy}
        onClick={async () => {
          setBusy(true)
          setProblem(null)
          try {
            const started = await portalPayApi.start(accessId, invoice.id)
            portalPayApi.go(started.url)
          } catch (err) {
            setProblem(errorMessage(err))
            setBusy(false)
          }
        }}
      >
        {t('Jetzt online bezahlen')}
      </button>
      <div className="muted">
        {t('über {provider}', { provider: data.provider_label })}
        {data.test_mode && ` · ${t('Testbetrieb')}`}
      </div>
      {problem && <Alert kind="error">{problem}</Alert>}
    </div>
  )
}

export function PortalMandate({ accessId }: { accessId: number }) {
  const { data, error, setData } = useLoad(() => portalBillingApi.mandate(accessId), [accessId])
  const [holder, setHolder] = useState('')
  const [iban, setIban] = useState('')
  const [bic, setBic] = useState('')
  const [consent, setConsent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  if (error) return <Alert kind="error">{error}</Alert>
  if (!data || !data.available) return null
  const m = data.mandate

  async function grant(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setNotice(null)
    setFieldErrors({})
    try {
      setData(await portalBillingApi.grantMandate(accessId, { holder, iban, bic, consent }))
      setNotice({
        kind: 'success',
        text: t('Danke, das Mandat ist erteilt. Du bekommst eine Bestätigung per E-Mail.'),
      })
    } catch (err) {
      if (err instanceof ApiError) setFieldErrors(err.fieldErrors)
      setNotice({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  async function revoke() {
    if (
      !(await confirmDialog({
        final: true,
        title: t('Lastschriftmandat widerrufen?'),
        message: t('Beiträge musst du dann überweisen.'),
        confirmLabel: t('Widerrufen'),
      }))
    )
      return
    setBusy(true)
    try {
      await portalBillingApi.revokeMandate(accessId)
      setData(await portalBillingApi.mandate(accessId))
      setNotice({ kind: 'success', text: t('Das Mandat ist widerrufen.') })
    } catch (err) {
      setNotice({ kind: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card card-wide">
      <h2>{t('SEPA-Lastschrift')}</h2>
      {notice && <Alert kind={notice.kind}>{notice.text}</Alert>}
      {m ? (
        <>
          <p>
            {data.club_name} {t('zieht deine Beiträge per Lastschrift von deinem Konto ein.')}
          </p>
          <dl className="facts">
            <dt>{t('Kontoinhaber')}</dt>
            <dd>{m.holder}</dd>
            <dt>IBAN</dt>
            <dd>{m.iban_masked}</dd>
            <dt>{t('Mandatsreferenz')}</dt>
            <dd>{m.reference}</dd>
            <dt>{t('erteilt am')}</dt>
            <dd>{formatDate(m.signed_on)}</dd>
          </dl>
          <button
            type="button"
            className="button button-ghost"
            disabled={busy}
            onClick={() => void revoke()}
          >
            {t('Mandat widerrufen')}
          </button>
        </>
      ) : (
        <form onSubmit={grant}>
          <p className="muted small">
            {t(
              'Statt zu überweisen kannst du {club_name} erlauben, deine Beiträge einzuziehen. Vor jedem Einzug bekommst du eine Ankündigung.',
              { club_name: data.club_name },
            )}
          </p>
          <div className="grid-3">
            <Field
              label={t('Kontoinhaber')}
              required
              value={holder}
              error={fieldErrors.holder}
              onChange={(e) => setHolder(e.target.value)}
            />
            <Field
              label="IBAN"
              required
              value={iban}
              error={fieldErrors.iban}
              onChange={(e) => setIban(e.target.value)}
            />
            <Field
              label={t('BIC (optional)')}
              value={bic}
              error={fieldErrors.bic}
              onChange={(e) => setBic(e.target.value)}
            />
          </div>
          <p className="small">{data.text}</p>
          <Checkbox
            label={t('Ich erteile dieses SEPA-Lastschriftmandat.')}
            checked={consent}
            onChange={setConsent}
          />
          <button type="submit" className="button button-primary" disabled={busy || !consent}>
            {t('Mandat erteilen')}
          </button>
        </form>
      )}
    </div>
  )
}
