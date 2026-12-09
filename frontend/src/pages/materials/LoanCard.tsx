// Ausgabe an Mitglieder und Wartung für jedes Material (Prüfung der Modularisierung, F4):
// Uniformen, Trikots, Instrumente oder Schlüssel. Vorher nur in der Musikausstattung.
import { useState } from 'react'
import { api } from '../../api/client.ts'
import type { Material } from '../../api/materials.ts'
import { errorMessage, useLoad } from '../../components/forms.ts'
import { t } from '../../i18n/index.ts'
import { conditionLabel } from './materialsHelpers.ts'
import { MaterialPicker } from './MaterialPicker.tsx'

interface LoanRow {
  id: number
  member: number | null
  name: string
  issued_at: string
  due_date: string
  returned_at: string | null
  overdue: boolean
  note: string
  return_note: string
}

interface LoanData {
  size: string
  maintenance_due: string | null
  maintenance_overdue: boolean
  active_loan: number | null
  loans: LoanRow[]
  maintenance: {
    id: number
    date: string
    next_due: string | null
    condition: string
    note: string
  }[]
}

type Mode = 'issue' | 'return' | 'maintenance' | null

const today = () => new Date().toISOString().slice(0, 10)

export function LoanCard({
  base,
  item,
  editable,
  onChanged,
}: {
  base: string
  item: Material
  editable: boolean
  onChanged: () => Promise<unknown> | void
}) {
  const url = `${base}${item.id}/loans/`
  const { data, error, reload } = useLoad(() => api.get<LoanData>(url), [url, item.version])
  const [mode, setMode] = useState<Mode>(null)
  const [values, setValues] = useState<Record<string, string>>({})
  const [memberName, setMemberName] = useState('')
  const [failure, setFailure] = useState('')
  const [busy, setBusy] = useState(false)
  if (error) return <p role="alert">{error}</p>
  if (!data) return null
  const active = data.loans.find((row) => row.id === data.active_loan)
  const set = (key: string, value: string) => setValues({ ...values, [key]: value })
  const open = (next: Mode) => {
    setFailure('')
    setMemberName('')
    setValues(
      next === 'issue'
        ? { member: '', name: '', due_date: '', note: '' }
        : next === 'return'
          ? { condition: item.condition === 'retired' ? 'ready' : item.condition, note: '' }
          : { date: today(), next_due: '', condition: 'ready', note: '' },
    )
    setMode(next)
  }
  async function save() {
    setBusy(true)
    setFailure('')
    try {
      const body: Record<string, unknown> = { action: mode, version: item.version }
      if (mode === 'issue')
        Object.assign(body, {
          member: values.member ? Number(values.member) : null,
          name: values.member ? '' : values.name,
          due_date: values.due_date,
          note: values.note,
        })
      if (mode === 'return')
        Object.assign(body, {
          loan: data?.active_loan,
          restore_location: true,
          condition: values.condition,
          note: values.note,
        })
      if (mode === 'maintenance')
        Object.assign(body, {
          date: values.date,
          next_due: values.next_due || null,
          condition: values.condition,
          note: values.note,
        })
      await api.post(url, body, crypto.randomUUID())
      setMode(null)
      await onChanged()
      await reload()
    } catch (err) {
      setFailure(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }
  const conditions = ['ready', 'limited', 'defective', 'retired']
  return (
    <section className="card">
      <h2>{t('Ausgabe und Wartung')}</h2>
      {data.size && (
        <p>
          {t('Größe / Ausführung')}: {data.size}
        </p>
      )}
      {active ? (
        <p>
          {t('Ausgegeben an {name} bis {date}', { name: active.name, date: active.due_date })}
          {active.overdue ? ` · ${t('überfällig')}` : ''}
        </p>
      ) : (
        <p className="muted">{t('Nicht ausgegeben.')}</p>
      )}
      {data.maintenance_due && (
        <p>
          {t('Nächste Wartung')}: {data.maintenance_due}
          {data.maintenance_overdue ? ` · ${t('fällig')}` : ''}
        </p>
      )}
      {editable && mode === null && (
        <p className="button-row">
          {!active && item.condition !== 'retired' && item.condition !== 'defective' && (
            <button className="button" onClick={() => open('issue')}>
              {t('Ausgeben')}
            </button>
          )}
          {active && (
            <button className="button" onClick={() => open('return')}>
              {t('Zurücknehmen')}
            </button>
          )}
          <button className="button button-ghost" onClick={() => open('maintenance')}>
            {t('Wartung eintragen')}
          </button>
        </p>
      )}
      {mode !== null && (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault()
            void save()
          }}
        >
          {mode === 'issue' && (
            <>
              <p>{memberName || t('An ein Mitglied ausgeben oder einen Namen eintragen.')}</p>
              <MaterialPicker
                base={base}
                kind="member"
                onSelect={(m) => {
                  setMemberName(m.title)
                  setValues({ ...values, member: String(m.id), name: '' })
                }}
              />
              {!values.member && (
                <label>
                  {t('Name (ohne Mitgliedschaft)')}
                  <input value={values.name} onChange={(e) => set('name', e.target.value)} />
                </label>
              )}
              <label>
                {t('Rückgabe bis')}
                <input
                  type="date"
                  required
                  value={values.due_date}
                  onChange={(e) => set('due_date', e.target.value)}
                />
              </label>
            </>
          )}
          {mode === 'maintenance' && (
            <>
              <label>
                {t('Wartung am')}
                <input
                  type="date"
                  required
                  value={values.date}
                  onChange={(e) => set('date', e.target.value)}
                />
              </label>
              <label>
                {t('Nächste Wartung')}
                <input
                  type="date"
                  value={values.next_due}
                  onChange={(e) => set('next_due', e.target.value)}
                />
              </label>
            </>
          )}
          {mode !== 'issue' && (
            <label>
              {t('Zustand')}
              <select value={values.condition} onChange={(e) => set('condition', e.target.value)}>
                {conditions.map((c) => (
                  <option key={c} value={c}>
                    {conditionLabel(c, 'material')}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            {t('Notiz')}
            <input value={values.note} onChange={(e) => set('note', e.target.value)} />
          </label>
          {failure && <p role="alert">{failure}</p>}
          <p className="button-row">
            <button className="button" type="submit" disabled={busy}>
              {t('Speichern')}
            </button>
            <button className="button button-ghost" type="button" onClick={() => setMode(null)}>
              {t('Abbrechen')}
            </button>
          </p>
        </form>
      )}
      {(data.loans.length > 0 || data.maintenance.length > 0) && (
        <details>
          <summary>{t('Frühere Ausgaben und Wartungen')}</summary>
          <ul className="plain-list">
            {data.loans.map((row) => (
              <li key={`l${row.id}`}>
                {t('Ausgabe an {name}', { name: row.name })} · {row.issued_at.slice(0, 10)}
                {row.returned_at
                  ? ` – ${row.returned_at.slice(0, 10)}`
                  : ` · ${t('bis {date}', { date: row.due_date })}`}
                {row.note ? ` · ${row.note}` : ''}
                {row.return_note ? ` · ${row.return_note}` : ''}
              </li>
            ))}
            {data.maintenance.map((row) => (
              <li key={`m${row.id}`}>
                {t('Wartung')} · {row.date} · {conditionLabel(row.condition, 'material')}
                {row.note ? ` · ${row.note}` : ''}
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  )
}
