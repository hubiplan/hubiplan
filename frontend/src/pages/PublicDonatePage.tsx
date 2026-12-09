// Öffentliche Spendenseite eines Vereins (docs/online-bezahlung.md, Abschnitt Spenden).
// Die Webseite verlinkt hierher; bezahlt wird auf der Seite des Anbieters, danach kommt man
// mit ?vorgang=… zurück und HUBIplan fragt den Stand beim Anbieter ab.
import { useEffect, useState, type FormEvent } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { ApiError } from '../api/client.ts'
import { donateApi, portalPayApi } from '../api/onlinepay.ts'
import type { DonateCheck, DonateInfo } from '../api/onlinepay.ts'
import { errorMessage } from '../components/forms.ts'
import { Logo } from '../components/Logo.tsx'
import { usePageTitle } from '../components/pageTitle.ts'
import { Segmented } from '../components/PageHeader.tsx'
import { PublicUnavailable } from '../components/PublicUnavailable.tsx'
import { usePublicImprint } from '../components/publicImprint.ts'
import { Alert, Checkbox, Field, Loading } from '../components/ui.tsx'
import { formatEuro } from '../i18n/format.ts'
import { t } from '../i18n/index.ts'

const OTHER = 'other'

export function PublicDonatePage() {
  const key = useParams().key ?? ''
  const token = useSearchParams()[0].get('vorgang') ?? ''
  const [info, setInfo] = useState<DonateInfo | null>(null)
  // Vereinsname steht im Kopf beim Logo, nicht noch einmal in der Überschrift (Ralf 09.12.)
  usePageTitle(info ? t('Spende an {club}', { club: info.club }) : null)
  const [invalid, setInvalid] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<DonateCheck | null>(null)
  usePublicImprint(info?.imprint_key, info?.club)

  useEffect(() => {
    let alive = true
    donateApi
      .info(key)
      .then((d) => alive && setInfo(d))
      .catch((err) => {
        if (!alive) return
        if (err instanceof ApiError && err.status >= 400 && err.status < 500) setInvalid(true)
        else setUnavailable(true)
      })
    if (token) {
      donateApi
        .check(key, token)
        .then((r) => alive && setResult(r))
        .catch(() => undefined)
    }
    return () => {
      alive = false
    }
  }, [key, token, attempt])

  return (
    <main className="login-page">
      <div className="card public-photo stack">
        <div className="login-logo">
          <Logo name={info?.club} logoUrl={null} />
        </div>
        <h1>{t('Spenden')}</h1>
        {invalid && (
          <Alert kind="error">{t('Über diesen Link sind gerade keine Spenden möglich.')}</Alert>
        )}
        {unavailable && (
          <PublicUnavailable
            onRetry={() => {
              setUnavailable(false)
              setAttempt((n) => n + 1)
            }}
          />
        )}
        {!info && !invalid && !unavailable && <Loading />}
        {result && <ResultNote result={result} />}
        {info && result?.status !== 'paid' && <DonateForm donateKey={key} info={info} />}
      </div>
    </main>
  )
}

function ResultNote({ result }: { result: DonateCheck }) {
  const amount = formatEuro(Number(result.amount))
  if (result.status === 'paid')
    return (
      <Alert kind="success">
        {t('Vielen Dank für Ihre Spende über {amount}! Sie ist bei uns angekommen.', { amount })}
      </Alert>
    )
  if (result.status === 'open')
    return (
      <Alert kind="info">
        {t(
          'Ihre Spende über {amount} ist noch nicht bestätigt. Das kann beim Anbieter einen Moment dauern.',
          { amount },
        )}
      </Alert>
    )
  return (
    <Alert kind="error">
      {t('Die Spende wurde nicht abgeschlossen ({status}). Sie können es erneut versuchen.', {
        status: result.status_label,
      })}
    </Alert>
  )
}

function DonateForm({ donateKey, info }: { donateKey: string; info: DonateInfo }) {
  const [choice, setChoice] = useState(info.presets[1] ?? info.presets[0] ?? OTHER)
  const [own, setOwn] = useState('')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [receipt, setReceipt] = useState(false)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [problem, setProblem] = useState<string | null>(null)
  const amount = choice === OTHER ? own : choice

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setErrors({})
    setProblem(null)
    try {
      const { url } = await donateApi.start(donateKey, { amount, name, address, receipt, note })
      portalPayApi.go(url)
    } catch (err) {
      if (err instanceof ApiError) setErrors(err.fieldErrors)
      setProblem(errorMessage(err))
      setBusy(false)
    }
  }

  const options = [
    ...info.presets.map((p) => ({ value: p, label: formatEuro(Number(p)) })),
    { value: OTHER, label: t('Anderer Betrag') },
  ]
  return (
    <form className="stack" onSubmit={(e) => void submit(e)} noValidate>
      <p>
        {t(
          'Sie bezahlen sicher über {provider}. Das Geld geht direkt an {club}; Ihre Zahlungsdaten sehen wir nicht.',
          { provider: info.provider_label, club: info.club },
        )}
      </p>
      {info.test_mode && (
        <Alert kind="info">{t('Testbetrieb: Es wird kein echtes Geld bewegt.')}</Alert>
      )}
      <Segmented label={t('Betrag')} options={options} value={choice} onChange={setChoice} />
      {choice === OTHER && (
        <Field
          label={t('Betrag in Euro')}
          inputMode="decimal"
          required
          value={own}
          hint={t('zwischen {min} und {max}', {
            min: formatEuro(Number(info.min)),
            max: formatEuro(Number(info.max)),
          })}
          error={errors.amount}
          onChange={(e) => setOwn(e.target.value)}
        />
      )}
      {choice !== OTHER && errors.amount && <Alert kind="error">{errors.amount}</Alert>}
      <Field
        label={t('Ihr Name')}
        autoComplete="name"
        required
        maxLength={200}
        value={name}
        error={errors.name}
        onChange={(e) => setName(e.target.value)}
      />
      {info.receipt && (
        <Checkbox
          label={t('Ich möchte eine Zuwendungsbestätigung (Spendenquittung)')}
          checked={receipt}
          onChange={setReceipt}
        />
      )}
      {(receipt || !info.receipt) && (
        <label className="field">
          <span>{receipt ? t('Anschrift') : t('Anschrift (optional)')}</span>
          <textarea
            value={address}
            rows={3}
            maxLength={500}
            autoComplete="street-address"
            aria-invalid={!!errors.address}
            onChange={(e) => setAddress(e.target.value)}
          />
          {errors.address && <small className="field-error">{errors.address}</small>}
        </label>
      )}
      <Field
        label={t('Nachricht an den Verein (optional)')}
        maxLength={200}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      {problem && <Alert kind="error">{problem}</Alert>}
      <div className="actions">
        <button type="submit" className="btn btn-primary" disabled={busy || !amount}>
          {t('Weiter zur Bezahlung')}
        </button>
      </div>
    </form>
  )
}
