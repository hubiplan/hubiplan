// Übungsleitervergütung aus den Übungsleiterstunden als Sammelauszahlung anlegen: je Person eine
// Aufwandsvergütung in den Auslagen, freigegeben und ausgezahlt wie jede Auslage
// (Lückenliste 09.12.2026, Punkt 3; docs/auslagen.md).
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { expenseApi } from '../../api/expenses.ts'
import type { AllowanceKind, AllowanceResult } from '../../api/expenses.ts'
import type { LeaderHours } from '../../api/training.ts'
import { Modal } from '../../components/Modal.tsx'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, Field, LoadError, Loading, SelectField } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'

type Row = { membership: number; name: string; amount: string; chosen: boolean }

function amountText(value: string) {
  return value.trim().replace(/\./g, '').replace(',', '.')
}

/** Knopf unter den Übungsleiterstunden; nur für die Kasse (Auslagen bearbeiten) im Verein */
export function LeaderPayout({ orgId, data }: { orgId: number; data: LeaderHours }) {
  const [open, setOpen] = useState(false)
  if (!data.people.some((p) => p.membership && Number(p.amount) > 0)) return null
  return (
    <>
      <div className="button-row">
        <button type="button" className="button button-secondary" onClick={() => setOpen(true)}>
          {t('Auszahlung anlegen')}
        </button>
      </div>
      {open && (
        <Modal title={t('Übungsleitervergütung auszahlen')} onClose={() => setOpen(false)}>
          <PayoutForm orgId={orgId} data={data} onDone={() => setOpen(false)} />
        </Modal>
      )}
    </>
  )
}

function PayoutForm({
  orgId,
  data,
  onDone,
}: {
  orgId: number
  data: LeaderHours
  onDone: () => void
}) {
  const options = useLoad(() => expenseApi.options(orgId), [orgId])
  const [kind, setKind] = useState<AllowanceKind>('trainer')
  const [category, setCategory] = useState('')
  const [purpose, setPurpose] = useState(() =>
    t('Übungsleitervergütung {von} bis {bis}', {
      von: formatDate(data.start),
      bis: formatDate(data.end),
    }),
  )
  const [rows, setRows] = useState<Row[]>(() =>
    // Mitarbeitende werden über ihren Vertrag bezahlt, nicht als Auslage
    data.people.flatMap((p) =>
      p.membership
        ? [
            {
              membership: p.membership,
              name: p.name,
              amount: Number(p.amount) > 0 ? Number(p.amount).toFixed(2).replace('.', ',') : '',
              chosen: Number(p.amount) > 0,
            },
          ]
        : [],
    ),
  )
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<AllowanceResult | null>(null)
  const chosen = rows.filter((r) => r.chosen)
  const sum = chosen.reduce((s, r) => s + (Number(amountText(r.amount)) || 0), 0)
  const change = (membership: number, patch: Partial<Row>) =>
    setRows((old) => old.map((r) => (r.membership === membership ? { ...r, ...patch } : r)))

  if (result) {
    const hints = result.claims.filter((c) => c.hint)
    return (
      <div className="stack">
        <Alert kind="success">
          {t('{n} Aufwandsvergütungen angelegt. Freigeben muss sie eine andere Person.', {
            n: result.claims.length,
          })}
        </Alert>
        {hints.map((c) => (
          <Alert kind="info" key={c.id}>
            {`${c.name}: ${c.hint}`}
          </Alert>
        ))}
        <div className="button-row">
          <Link className="button" to="/auslagen">
            {t('Zu den Auslagen')}
          </Link>
          <button type="button" className="button button-secondary" onClick={onDone}>
            {t('Schließen')}
          </button>
        </div>
      </div>
    )
  }
  if (options.error) return <LoadError message={options.error} onRetry={options.reload} />
  if (!options.data) return <Loading />

  const send = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      setResult(
        await expenseApi.createAllowances(orgId, {
          allowance: kind,
          category: Number(category),
          purpose,
          date: data.end,
          rows: chosen.map((r) => ({ membership: r.membership, amount: amountText(r.amount) })),
        }),
      )
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="stack" onSubmit={(e) => void send(e)}>
      <p className="muted">
        {t(
          'Für jede gewählte Person entsteht eine Aufwandsvergütung in den Auslagen. Nach der Freigabe zahlst du sie bar, einzeln oder gesammelt per Überweisung aus; die Bankverbindung kommt aus dem SEPA-Mandat. Die Auszahlung zählt gegen den Freibetrag der Person.',
        )}
      </p>
      <SelectField
        label={t('Art der Vergütung')}
        value={kind}
        onChange={(e) => setKind(e.target.value as AllowanceKind)}
      >
        <option value="trainer">{t('Übungsleiterfreibetrag (§ 3 Nr. 26 EStG)')}</option>
        <option value="volunteer">{t('Ehrenamtspauschale (§ 3 Nr. 26a EStG)')}</option>
      </SelectField>
      <SelectField
        label={t('Kategorie')}
        value={category}
        required
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">{t('Bitte wählen')}</option>
        {options.data.categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </SelectField>
      <Field
        label={t('Zweck')}
        value={purpose}
        required
        onChange={(e) => setPurpose(e.target.value)}
      />
      <fieldset className="stack">
        <legend>{t('Auszahlen')}</legend>
        <ul className="plain-list">
          {rows.map((r) => (
            <li key={r.membership} className="button-row">
              <input
                type="checkbox"
                checked={r.chosen}
                aria-label={t('{name} auszahlen', { name: r.name })}
                onChange={(e) => change(r.membership, { chosen: e.target.checked })}
              />
              <span>{r.name}</span>
              <input
                inputMode="decimal"
                value={r.amount}
                disabled={!r.chosen}
                aria-label={t('Betrag für {name}', { name: r.name })}
                onChange={(e) => change(r.membership, { amount: e.target.value })}
              />
            </li>
          ))}
        </ul>
      </fieldset>
      <p role="status">
        {t('{n} Personen, zusammen {sum}.', { n: chosen.length, sum: formatEuro(sum) })}
      </p>
      {error && <Alert kind="error">{error}</Alert>}
      <div className="button-row">
        <button type="submit" className="button" disabled={busy || chosen.length === 0}>
          {t('Anlegen')}
        </button>
        <button type="button" className="button button-secondary" onClick={onDone}>
          {t('Abbrechen')}
        </button>
      </div>
    </form>
  )
}
