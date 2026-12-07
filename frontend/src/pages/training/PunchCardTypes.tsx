// Kartenarten der Zehner- und Punktekarten: anlegen, ändern, aus dem Verkauf nehmen, löschen.
import { useState, type FormEvent } from 'react'
import { punchCardApi } from '../../api/punchcards.ts'
import type { CardScope, CardType, CardTypeInput, PunchCardData } from '../../api/punchcards.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { Modal } from '../../components/Modal.tsx'
import { errorMessage } from '../../components/forms.ts'
import { Alert, Checkbox, Field, SelectField } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'

export function CardTypes({
  orgId,
  data,
  onChanged,
}: {
  orgId: number
  data: PunchCardData
  onChanged: () => void
}) {
  const [editing, setEditing] = useState<CardType | 'new' | null>(null)
  const [problem, setProblem] = useState('')

  async function remove(ct: CardType) {
    const yes = await confirmDialog({
      title: t('Kartenart löschen?'),
      message: t('„{name}“ wird gelöscht.', { name: ct.name }),
      confirmLabel: t('Löschen'),
      danger: true,
      final: true,
    })
    if (!yes) return
    setProblem('')
    try {
      await punchCardApi.deleteType(orgId, ct.id)
      onChanged()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  return (
    <section className="card stack-sm">
      <h2>{t('Kartenarten')}</h2>
      {data.types.length === 0 && (
        <p className="muted">
          {t('Lege zuerst eine Kartenart an, z. B. eine Zehnerkarte für den Schießstand.')}
        </p>
      )}
      <ul className="plain-list">
        {data.types.map((ct) => (
          <li key={ct.id}>
            <strong>{ct.name}</strong>: {formatEuro(Number(ct.price))},{' '}
            {t('{n} Einheiten', { n: ct.units })}, {ct.scope_label}
            {ct.valid_months
              ? `, ${t('{n} Monate gültig', { n: ct.valid_months })}`
              : `, ${t('ohne Ablauf')}`}
            {!ct.active && <span className="muted small"> · {t('nicht im Verkauf')}</span>}
            {data.can_edit && (
              <span className="button-row">
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => setEditing(ct)}
                >
                  {t('Bearbeiten')}
                </button>
                {!ct.sold && (
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => void remove(ct)}
                  >
                    {t('Löschen')}
                  </button>
                )}
              </span>
            )}
          </li>
        ))}
      </ul>
      {problem && <Alert kind="error">{problem}</Alert>}
      {data.can_edit && (
        <div className="button-row">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => setEditing('new')}
          >
            {t('Neue Kartenart')}
          </button>
        </div>
      )}
      {editing !== null && (
        <TypeDialog
          orgId={orgId}
          data={data}
          initial={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null)
            onChanged()
          }}
        />
      )}
    </section>
  )
}

function TypeDialog({
  orgId,
  data,
  initial,
  onClose,
  onSaved,
}: {
  orgId: number
  data: PunchCardData
  initial: CardType | null
  onClose: () => void
  onSaved: () => void
}) {
  const [name, setName] = useState(initial?.name ?? '')
  const [price, setPrice] = useState(initial?.price ?? '')
  const [units, setUnits] = useState(String(initial?.units ?? 10))
  const [months, setMonths] = useState(initial?.valid_months ? String(initial.valid_months) : '')
  const [scope, setScope] = useState<CardScope>(initial?.scope ?? 'any')
  const [group, setGroup] = useState(initial?.group ? String(initial.group) : '')
  const [kind, setKind] = useState<string>(initial?.kind ?? '')
  const [category, setCategory] = useState(initial?.category ? String(initial.category) : '')
  const [active, setActive] = useState(initial?.active ?? true)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    const body: CardTypeInput = {
      name,
      price,
      units,
      valid_months: months || null,
      scope,
      group: scope === 'group' && group ? Number(group) : null,
      kind: scope === 'kind' ? kind : '',
      category: category ? Number(category) : null,
      active,
    }
    try {
      if (initial) await punchCardApi.updateType(orgId, initial.id, body)
      else await punchCardApi.createType(orgId, body)
      onSaved()
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={initial ? initial.name : t('Neue Kartenart')} onClose={onClose}>
      <form className="stack-sm" onSubmit={(e) => void submit(e)}>
        <Field
          label={t('Bezeichnung')}
          required
          maxLength={100}
          value={name}
          placeholder={t('z. B. Zehnerkarte Schießstand')}
          onChange={(e) => setName(e.target.value)}
        />
        <Field
          label={t('Preis in Euro')}
          inputMode="decimal"
          required
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <Field
          label={t('Einheiten')}
          type="number"
          min={1}
          max={500}
          required
          value={units}
          onChange={(e) => setUnits(e.target.value)}
        />
        <Field
          label={t('Gültigkeit in Monaten')}
          type="number"
          min={1}
          max={60}
          hint={t('leer: ohne Ablauf')}
          value={months}
          onChange={(e) => setMonths(e.target.value)}
        />
        <SelectField
          label={t('Gilt für')}
          value={scope}
          onChange={(e) => setScope(e.target.value as CardScope)}
        >
          <option value="any">{t('jedes Training')}</option>
          <option value="group">{t('eine Trainingsgruppe')}</option>
          <option value="kind">{t('eine Art von Termin')}</option>
        </SelectField>
        {scope === 'group' && (
          <SelectField
            label={t('Trainingsgruppe')}
            value={group}
            onChange={(e) => setGroup(e.target.value)}
          >
            <option value="">{t('Bitte wählen')}</option>
            {data.groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </SelectField>
        )}
        {scope === 'kind' && (
          <SelectField label={t('Art')} value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="">{t('Bitte wählen')}</option>
            {data.kinds.map((k) => (
              <option key={k.value} value={k.value}>
                {k.label}
              </option>
            ))}
          </SelectField>
        )}
        <SelectField
          label={t('Kategorie für Einnahmen (optional)')}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">{t('keine')}</option>
          {data.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </SelectField>
        <Checkbox label={t('Im Verkauf')} checked={active} onChange={setActive} />
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={busy}>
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
