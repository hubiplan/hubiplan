// Familien- und Firmenbeitrag (Konzept Familien, Haushalte und Firmen, H3): wirkt auf die
// Summe der Einzelbeiträge einer Rechnung an einen Haushalt bzw. eine Firma.
import { useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError, sendingVersion } from '../../api/client.ts'
import { parseAmount } from '../../api/finance.ts'
import { householdBillingApi } from '../../api/households.ts'
import type { FeeRuleMode, HouseholdFeeRule } from '../../api/households.ts'
import { errorMessage, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, Field, Loading, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import type { TermKey } from '../../learning/content.ts'

const MODE_LABELS: Record<FeeRuleMode, string> = {
  none: t('keine Ermäßigung'),
  cap: t('Höchstbetrag'),
  flat: t('Pauschalbetrag'),
  stagger: t('Staffel'),
}

/** Begriffserklärung je Form; der Firmenbeitrag hat keine eigene */
const TERM_OF_KIND: Partial<Record<HouseholdFeeRule['kind'], TermKey>> = {
  family: 'family_fee',
}

/** Formularstand einer Regel: Zahlen als eingegebener Text */
interface Draft {
  mode: FeeRuleMode
  amount: string
  minPersons: string
  adult: boolean
  second: string
  third: string
}

const comma = (v: string | null) => (v ? v.replace('.', ',') : '')

function toDraft(rule: HouseholdFeeRule): Draft {
  return {
    mode: rule.mode,
    amount: comma(rule.amount),
    minPersons: String(rule.min_persons),
    adult: rule.adult_required,
    second: comma(rule.second_percent),
    third: comma(rule.third_percent),
  }
}

/**
 * Familien- und Firmenbeitrag in einem Formular: beide Formen nebeneinander, die Angaben zur
 * gewählten Form darunter, ein gemeinsamer Knopf (Ralf 09.12.2026: vorher zwei Kästen mit je
 * eigenem Speichern und viel Leerraum).
 */
export function HouseholdFeeRulesCard({ orgId, canEdit }: { orgId: number; canEdit: boolean }) {
  const { data, error, setData } = useLoad(() => householdBillingApi.feeRules(orgId), [orgId])
  return (
    <section className="card card-wide" aria-label={t('Familien- und Firmenbeitrag')}>
      <h2>{t('Familien- und Firmenbeitrag')}</h2>
      <p className="muted small">
        {t(
          'Gilt für Rechnungen an einen Haushalt oder eine Firma (Mitglieder mit „Beitrag über den Haushalt“ und eingetragenem Zahler). Die Einzelbeiträge bleiben auf der Rechnung sichtbar, die Ermäßigung steht als eigener Posten darunter.',
        )}
      </p>
      {error && <Alert kind="error">{error}</Alert>}
      {!data && !error && <Loading />}
      {data && <RulesForm orgId={orgId} rules={data} canEdit={canEdit} onSaved={setData} />}
    </section>
  )
}

function RulesForm({
  orgId,
  rules,
  canEdit,
  onSaved,
}: {
  orgId: number
  rules: HouseholdFeeRule[]
  canEdit: boolean
  onSaved: (rules: HouseholdFeeRule[]) => void
}) {
  const [drafts, setDrafts] = useState<Record<string, Draft>>(() =>
    Object.fromEntries(rules.map((r) => [r.kind, toDraft(r)])),
  )
  const [errors, setErrors] = useState<Record<string, Record<string, string>>>({})
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  function change(kind: string, patch: Partial<Draft>) {
    setDrafts((d) => ({ ...d, [kind]: { ...d[kind], ...patch } }))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMessage(null)
    setErrors({})
    let current = rules
    for (const rule of rules) {
      const d = drafts[rule.kind]
      // Nur geänderte Regeln senden: eine unveränderte behält ihre Fassung
      if (!d || JSON.stringify(d) === JSON.stringify(toDraft(rule))) continue
      try {
        current = await sendingVersion(rule.version, () =>
          householdBillingApi.saveFeeRule(orgId, {
            kind: rule.kind,
            mode: d.mode,
            amount: d.amount.trim() ? parseAmount(d.amount) : null,
            min_persons: Number(d.minPersons) || 1,
            adult_required: d.adult,
            second_percent: d.second.trim() ? parseAmount(d.second) : '0',
            third_percent: d.third.trim() ? parseAmount(d.third) : '0',
          }),
        )
        onSaved(current)
      } catch (err) {
        if (err instanceof ApiError) setErrors({ [rule.kind]: err.fieldErrors })
        setMessage({ kind: 'error', text: errorMessage(err) })
        setBusy(false)
        return
      }
    }
    setDrafts(Object.fromEntries(current.map((r) => [r.kind, toDraft(r)])))
    setMessage({ kind: 'success', text: t('Gespeichert.') })
    setBusy(false)
  }

  return (
    <form className="stack" onSubmit={submit}>
      {message && <Alert kind={message.kind}>{message.text}</Alert>}
      <div className="grid-2">
        {rules.map((rule) => (
          <RuleFields
            key={rule.kind}
            kind={rule.kind}
            draft={drafts[rule.kind] ?? toDraft(rule)}
            errors={errors[rule.kind] ?? {}}
            canEdit={canEdit}
            onChange={(patch) => change(rule.kind, patch)}
          />
        ))}
      </div>
      {canEdit && (
        <div className="button-row">
          <button type="submit" className="button" disabled={busy}>
            {t('Speichern')}
          </button>
        </div>
      )}
    </form>
  )
}

/** Eine Spalte: Form der Ermäßigung, darunter nur die Angaben, die diese Form braucht. */
function RuleFields({
  kind,
  draft: d,
  errors,
  canEdit,
  onChange,
}: {
  kind: HouseholdFeeRule['kind']
  draft: Draft
  errors: Record<string, string>
  canEdit: boolean
  onChange: (patch: Partial<Draft>) => void
}) {
  return (
    <div className="household-rule">
      <SelectField
        label={kind === 'company' ? t('Firmenbeitrag') : t('Familienbeitrag')}
        term={TERM_OF_KIND[kind]}
        value={d.mode}
        disabled={!canEdit}
        error={errors.mode}
        onChange={(e) => onChange({ mode: e.target.value as FeeRuleMode })}
      >
        {(Object.keys(MODE_LABELS) as FeeRuleMode[]).map((m) => (
          <option key={m} value={m}>
            {MODE_LABELS[m]}
          </option>
        ))}
      </SelectField>
      {(d.mode === 'cap' || d.mode === 'flat') && (
        <Field
          label={t('Betrag (€ im Jahr)')}
          inputMode="decimal"
          required
          disabled={!canEdit}
          value={d.amount}
          error={errors.amount}
          onChange={(e) => onChange({ amount: e.target.value })}
        />
      )}
      {d.mode === 'stagger' && (
        <>
          <Field
            label={t('zweite Person weniger (%)')}
            inputMode="decimal"
            disabled={!canEdit}
            value={d.second}
            error={errors.second_percent}
            onChange={(e) => onChange({ second: e.target.value })}
          />
          <Field
            label={t('ab der dritten Person weniger (%)')}
            inputMode="decimal"
            disabled={!canEdit}
            value={d.third}
            error={errors.third_percent}
            onChange={(e) => onChange({ third: e.target.value })}
          />
        </>
      )}
      {d.mode !== 'none' && (
        <Field
          label={t('ab Personen')}
          type="number"
          min={1}
          disabled={!canEdit}
          value={d.minPersons}
          error={errors.min_persons}
          onChange={(e) => onChange({ minPersons: e.target.value })}
        />
      )}
      {d.mode !== 'none' && kind === 'family' && (
        <Checkbox
          label={t('nur mit mindestens einem Erwachsenen')}
          checked={d.adult}
          disabled={!canEdit}
          onChange={(adult) => onChange({ adult })}
        />
      )}
    </div>
  )
}
