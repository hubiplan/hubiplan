// Zuschuss anlegen oder ändern: Vorhaben, Geldgeber, Stand, Beträge und Fristen.
import { useState, type FormEvent } from 'react'
import { parseAmount } from '../../api/finance.ts'
import { grantApi } from '../../api/grants.ts'
import type { Grant, GrantInput, GrantStatus } from '../../api/grants.ts'
import { Modal } from '../../components/Modal.tsx'
import { errorMessage } from '../../components/forms.ts'
import { Alert, Field, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'

const statusOptions = (): [GrantStatus, string][] => [
  ['planned', t('geplant')],
  ['applied', t('beantragt')],
  ['granted', t('bewilligt')],
  ['rejected', t('abgelehnt')],
  ['proven', t('nachgewiesen')],
  ['closed', t('abgeschlossen')],
]

type Text = Record<
  | 'name'
  | 'funder'
  | 'file_number'
  | 'purpose'
  | 'note'
  | 'amount_requested'
  | 'amount_granted'
  | 'own_share'
  | 'apply_until'
  | 'applied_on'
  | 'decided_on'
  | 'period_from'
  | 'period_until'
  | 'proof_due'
  | 'proof_sent_on',
  string
>

const AMOUNTS = ['amount_requested', 'amount_granted', 'own_share'] as const
const DATES = [
  'apply_until',
  'applied_on',
  'decided_on',
  'period_from',
  'period_until',
  'proof_due',
  'proof_sent_on',
] as const

function start(g: Grant | null): Text {
  const amount = (v: string | null | undefined) => (v ? v.replace('.', ',') : '')
  return {
    name: g?.name ?? '',
    funder: g?.funder ?? '',
    file_number: g?.file_number ?? '',
    purpose: g?.purpose ?? '',
    note: g?.note ?? '',
    amount_requested: amount(g?.amount_requested),
    amount_granted: amount(g?.amount_granted),
    own_share: amount(g?.own_share),
    apply_until: g?.apply_until ?? '',
    applied_on: g?.applied_on ?? '',
    decided_on: g?.decided_on ?? '',
    period_from: g?.period_from ?? '',
    period_until: g?.period_until ?? '',
    proof_due: g?.proof_due ?? '',
    proof_sent_on: g?.proof_sent_on ?? '',
  }
}

export function GrantDialog({
  orgId,
  initial,
  onClose,
  onSaved,
}: {
  orgId: number
  initial: Grant | null
  onClose: () => void
  onSaved: () => void | Promise<void>
}) {
  const [v, setV] = useState<Text>(() => start(initial))
  const [status, setStatus] = useState<GrantStatus>(initial?.status ?? 'planned')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const set = (key: keyof Text) => (e: { target: { value: string } }) =>
    setV((old) => ({ ...old, [key]: e.target.value }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    const body = { ...v, status } as unknown as GrantInput
    for (const key of AMOUNTS) body[key] = parseAmount(v[key]) || null
    for (const key of DATES) body[key] = v[key] || null
    try {
      if (initial) await grantApi.update(orgId, initial.id, body)
      else await grantApi.create(orgId, body)
      await onSaved()
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const date = (key: (typeof DATES)[number], label: string, hint?: string) => (
    <Field label={label} type="date" hint={hint} value={v[key]} onChange={set(key)} />
  )
  const amount = (key: (typeof AMOUNTS)[number], label: string) => (
    <Field label={label} inputMode="decimal" value={v[key]} onChange={set(key)} />
  )

  return (
    <Modal title={initial ? initial.name : t('Neuer Zuschuss')} onClose={onClose}>
      <form className="stack-sm" onSubmit={(e) => void submit(e)}>
        <Field
          label={t('Vorhaben')}
          required
          maxLength={200}
          placeholder={t('z. B. neue Flutlichtanlage')}
          value={v.name}
          onChange={set('name')}
        />
        <Field
          label={t('Geldgeber')}
          required
          maxLength={200}
          placeholder={t('z. B. Stadt, Landessportbund, Stiftung')}
          value={v.funder}
          onChange={set('funder')}
        />
        <Field
          label={t('Aktenzeichen')}
          maxLength={100}
          value={v.file_number}
          onChange={set('file_number')}
        />
        <SelectField
          label={t('Stand')}
          value={status}
          onChange={(e) => setStatus(e.target.value as GrantStatus)}
        >
          {statusOptions().map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
        <label className="field">
          <span>{t('Zweck (optional)')}</span>
          <textarea rows={3} maxLength={2000} value={v.purpose} onChange={set('purpose')} />
        </label>
        <div className="grid-2">
          {amount('amount_requested', t('Beantragt in Euro'))}
          {amount('amount_granted', t('Bewilligt in Euro'))}
          {amount('own_share', t('Eigenanteil in Euro'))}
        </div>
        <div className="grid-2">
          {date('apply_until', t('Antragsfrist'))}
          {date('applied_on', t('Beantragt am'))}
          {date('decided_on', t('Bescheid vom'))}
          {date('period_from', t('Förderzeitraum ab'))}
          {date('period_until', t('Förderzeitraum bis'))}
          {date(
            'proof_due',
            t('Verwendungsnachweis bis'),
            t('30 Tage vorher erscheint der Zuschuss unter „Zu erledigen“'),
          )}
          {date('proof_sent_on', t('Nachweis eingereicht am'))}
        </div>
        <label className="field">
          <span>{t('Notiz (optional)')}</span>
          <textarea rows={2} maxLength={2000} value={v.note} onChange={set('note')} />
        </label>
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button type="submit" className="button" disabled={busy}>
            {t('Speichern')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
