import { useState, type FormEvent } from 'react'
import { onlinePayApi } from '../../api/onlinepay.ts'
import type { OnlinePaymentRow, OnlinePaymentSettings, ProviderId } from '../../api/onlinepay.ts'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDateTime, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, Field, Loading, SelectField } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'
import { Why } from '../../learning/Aids.tsx'

/** Online-Bezahlung: Anbieter wählen, eigene Zugangsdaten hinterlegen, prüfen, einschalten. */
export function OnlinePaymentCard({ orgId }: { orgId: number }) {
  const { data, error, setData } = useLoad(() => onlinePayApi.settings(orgId), [orgId])
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />
  return (
    <>
      <ProviderForm
        key={`${data.provider}-${data.checked_at}`}
        orgId={orgId}
        data={data}
        onSaved={setData}
      />
      {data.provider && (
        <DonationSettings
          key={`${data.donations}-${data.donation_category}`}
          orgId={orgId}
          data={data}
          onSaved={setData}
        />
      )}
      {data.provider && <PaymentList orgId={orgId} />}
    </>
  )
}

function ProviderForm({
  orgId,
  data,
  onSaved,
}: {
  orgId: number
  data: OnlinePaymentSettings
  onSaved: (d: OnlinePaymentSettings) => void
}) {
  const [provider, setProvider] = useState<ProviderId | ''>(data.provider)
  const [creds, setCreds] = useState<Record<string, string>>({ ...data.values })
  const [account, setAccount] = useState(data.account ? String(data.account) : '')
  const [feeCategory, setFeeCategory] = useState(data.fee_category ? String(data.fee_category) : '')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const info = data.providers.find((p) => p.id === provider)
  const same = provider === data.provider
  const canEdit = data.can_edit

  async function run(action: () => Promise<OnlinePaymentSettings>) {
    setBusy(true)
    setProblem(null)
    try {
      onSaved(await action())
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!provider) return
    void run(() =>
      onlinePayApi.save(orgId, {
        provider,
        credentials: creds,
        account: account ? Number(account) : null,
        fee_category: feeCategory ? Number(feeCategory) : null,
      }),
    )
  }

  return (
    <div className="card card-wide">
      <h2>{t('Online-Bezahlung')}</h2>
      <p className="muted">
        {t(
          'Mitglieder bezahlen offene Rechnungen im Mitgliederbereich mit dem Anbieter, den ihr hier wählt. Das Geld geht vom Anbieter direkt an euch; HUBIplan sieht nur, ob bezahlt wurde. Die Zugangsdaten bekommt ihr bei eurem Konto beim Anbieter.',
        )}
      </p>
      <form onSubmit={submit}>
        <SelectField
          label={t('Anbieter')}
          value={provider}
          disabled={!canEdit || busy}
          onChange={(e) => {
            setProvider(e.target.value as ProviderId | '')
            setCreds(e.target.value === data.provider ? { ...data.values } : {})
          }}
        >
          <option value="">{t('Kein Anbieter')}</option>
          {data.providers.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </SelectField>
        {info?.fields.map((f) =>
          f.choices.length > 0 ? (
            <SelectField
              key={f.name}
              label={f.label}
              hint={f.hint || undefined}
              value={creds[f.name] ?? ''}
              disabled={!canEdit || busy}
              onChange={(e) => setCreds({ ...creds, [f.name]: e.target.value })}
            >
              <option value="">{t('Bitte wählen')}</option>
              {f.choices.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </SelectField>
          ) : (
            <Field
              key={f.name}
              label={f.label}
              hint={f.hint || undefined}
              type={f.secret ? 'password' : 'text'}
              autoComplete="off"
              spellCheck={false}
              placeholder={
                f.secret && same && data.stored[f.name]
                  ? t('hinterlegt – leer lassen, um ihn zu behalten')
                  : ''
              }
              value={creds[f.name] ?? ''}
              disabled={!canEdit || busy}
              onChange={(e) => setCreds({ ...creds, [f.name]: e.target.value })}
            />
          ),
        )}
        {provider && (
          <>
            <SelectField
              label={t('Konto in der Kasse')}
              hint={t('Darauf gehen die Zahlungen ein, etwa ein Konto „Mollie“ ohne IBAN.')}
              value={account}
              disabled={!canEdit || busy}
              onChange={(e) => setAccount(e.target.value)}
            >
              <option value="">{t('Bitte wählen')}</option>
              {data.accounts.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </SelectField>
            <Why k="online_payment_account" />
            <SelectField
              label={t('Kategorie für Gebühren (optional)')}
              hint={
                info?.fee_known
                  ? t('Die Gebühr des Anbieters wird damit als eigene Ausgabe gebucht.')
                  : t(
                      'Dieser Anbieter nennt die Gebühr erst mit der Abrechnung; sie kommt dann über den Kontoauszug in die Kasse.',
                    )
              }
              value={feeCategory}
              disabled={!canEdit || busy}
              onChange={(e) => setFeeCategory(e.target.value)}
            >
              <option value="">{t('Gebühr nicht buchen')}</option>
              {data.fee_categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </SelectField>
          </>
        )}
        {canEdit && provider && (
          <div className="actions">
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {t('Zugangsdaten hinterlegen und prüfen')}
            </button>
            {same && (
              <button
                type="button"
                className="btn"
                disabled={busy}
                onClick={() => void run(() => onlinePayApi.check(orgId))}
              >
                {t('Verbindung prüfen')}
              </button>
            )}
          </div>
        )}
      </form>
      {problem && <Alert kind="error">{problem}</Alert>}
      {data.provider && data.checked_at && (
        <Alert kind={data.check_ok ? 'success' : 'error'}>
          {data.check_message}{' '}
          {data.check_ok &&
            (data.live
              ? t('Echtbetrieb: Es wird echtes Geld bewegt.')
              : t('Testbetrieb: Es wird kein echtes Geld bewegt.'))}
        </Alert>
      )}
      {data.provider && (
        <Checkbox
          label={t('Online-Bezahlung im Mitgliederbereich anbieten')}
          checked={data.active}
          disabled={!canEdit || (!data.active && !data.check_ok)}
          busy={busy}
          hint={!data.check_ok ? t('geht erst, wenn die Verbindung geprüft ist') : undefined}
          onChange={(value) => void run(() => onlinePayApi.save(orgId, { active: value }))}
        />
      )}
      {data.hook_url && (
        <p className="muted small">
          {t(
            'Adresse für Benachrichtigungen des Anbieters (Webhook, optional; ohne sie gleicht HUBIplan alle 15 Minuten ab):',
          )}{' '}
          <code>{data.hook_url}</code>
        </p>
      )}
    </div>
  )
}

/** Spenden über die Webseite: öffentliche Spendenseite in HUBIplan, die Webseite verlinkt sie. */
function DonationSettings({
  orgId,
  data,
  onSaved,
}: {
  orgId: number
  data: OnlinePaymentSettings
  onSaved: (d: OnlinePaymentSettings) => void
}) {
  const [category, setCategory] = useState(
    data.donation_category ? String(data.donation_category) : '',
  )
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const canEdit = data.can_edit

  async function save(input: { donations?: boolean; donation_category?: number | null }) {
    setBusy(true)
    setProblem(null)
    try {
      onSaved(await onlinePayApi.save(orgId, input))
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card card-wide">
      <h2>{t('Spenden über die Webseite')}</h2>
      <Why k="online_donation_receipt" />
      <p className="muted">
        {t(
          'HUBIplan stellt eine Spendenseite bereit. Der Baustein „Spendenaufruf“ der Webseite zeigt dann den Knopf „Online spenden“. Jede bezahlte Spende wird als Einnahme gebucht und, wenn Zuwendungsbestätigungen eingeschaltet sind, als Zuwendung erfasst.',
        )}
      </p>
      <SelectField
        label={t('Kategorie für Spenden')}
        value={category}
        disabled={!canEdit || busy}
        onChange={(e) => {
          setCategory(e.target.value)
          if (data.donations && e.target.value)
            void save({ donation_category: Number(e.target.value) })
        }}
      >
        <option value="">{t('Bitte wählen')}</option>
        {data.donation_categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </SelectField>
      <Checkbox
        label={t('Spenden über die Webseite annehmen')}
        checked={data.donations}
        disabled={!canEdit || (!data.donations && !category)}
        busy={busy}
        hint={!category ? t('geht erst, wenn eine Kategorie gewählt ist') : undefined}
        onChange={(value) =>
          void save({ donations: value, donation_category: category ? Number(category) : null })
        }
      />
      {problem && <Alert kind="error">{problem}</Alert>}
      {data.donations && !data.donation_url && (
        <Alert kind="info">
          {t(
            'Die Spendenseite erscheint, sobald die Online-Bezahlung eingeschaltet und die Verbindung geprüft ist.',
          )}
        </Alert>
      )}
      {data.donation_url && (
        <p className="small">
          {t('Spendenseite:')}{' '}
          <a href={data.donation_url} target="_blank" rel="noopener noreferrer">
            {data.donation_url}
          </a>
        </p>
      )}
    </div>
  )
}

function PaymentList({ orgId }: { orgId: number }) {
  const { data, error, setData } = useLoad(() => onlinePayApi.payments(orgId), [orgId])
  const [busy, setBusy] = useState(false)
  const rows: OnlinePaymentRow[] = data?.payments ?? []
  const search = useRowSearch(
    rows,
    (r) => [r.invoice_number, r.recipient, r.status_label, r.note].join(' '),
    t('Online-Zahlungen'),
  )
  const sort = useRowSort(search.shown, {
    created: (r) => r.created_at,
    invoice: (r) => r.invoice_number,
    recipient: (r) => r.recipient,
    amount: (r) => Number(r.amount),
    status: (r) => r.status_label,
  })
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data || rows.length === 0) return null
  return (
    <div className="card card-wide">
      <h2>{t('Online-Zahlungen')}</h2>
      <div className="actions">
        <button
          type="button"
          className="btn"
          disabled={busy}
          onClick={async () => {
            setBusy(true)
            try {
              setData(await onlinePayApi.syncPayments(orgId))
            } finally {
              setBusy(false)
            }
          }}
        >
          {t('Offene jetzt abgleichen')}
        </button>
      </div>
      {search.field}
      <table className="table">
        <thead>
          <tr>
            {sort.head('created', t('Begonnen'))}
            {sort.head('invoice', t('Rechnung oder Spende'))}
            {sort.head('recipient', t('Empfänger'))}
            {sort.head('amount', t('Betrag'), { className: 'num' })}
            {sort.head('status', t('Stand'))}
          </tr>
        </thead>
        <tbody>
          {sort.rows.map((r) => (
            <tr key={r.id}>
              <td>{formatDateTime(r.created_at)}</td>
              <td>{r.invoice_number}</td>
              <td>{r.recipient}</td>
              <td className="num">
                {formatEuro(Number(r.amount))}
                {r.fee && (
                  <div className="muted small">
                    {t('Gebühr {fee}', { fee: formatEuro(Number(r.fee)) })}
                  </div>
                )}
              </td>
              <td>
                {r.status_label}
                {!r.live && <span className="muted small"> · {t('Test')}</span>}
                {r.note && <div className="small">{r.note}</div>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
