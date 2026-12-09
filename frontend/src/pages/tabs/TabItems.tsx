// Artikel des Verzehrkontos (Preis, Steuersatz, im Angebot) und Einstellungen (Obergrenze je
// Konto, Einnahme-Kategorie der Rechnungen).
import { useState, type FormEvent } from 'react'
import { tabsApi } from '../../api/tabs.ts'
import type { TabItem, TabItemInput, TabOverview } from '../../api/tabs.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { Modal } from '../../components/Modal.tsx'
import { errorMessage } from '../../components/forms.ts'
import { Alert, Checkbox, Field, SelectField } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'
import { Why } from '../../learning/Aids.tsx'

export function TabItems({
  orgId,
  data,
  onChanged,
}: {
  orgId: number
  data: TabOverview
  onChanged: () => void
}) {
  const [editing, setEditing] = useState<TabItem | 'new' | null>(null)
  const [problem, setProblem] = useState('')

  async function remove(item: TabItem) {
    const yes = await confirmDialog({
      title: t('Artikel löschen?'),
      message: t('„{name}“ wird gelöscht.', { name: item.name }),
      confirmLabel: t('Löschen'),
      danger: true,
      final: true,
    })
    if (!yes) return
    setProblem('')
    try {
      await tabsApi.deleteItem(orgId, item.id)
      onChanged()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  return (
    <div className="stack">
      <section className="card stack-sm">
        <h2>{t('Artikel')}</h2>
        {data.items.length === 0 && (
          <p className="muted">{t('Noch keine Artikel. Lege an, was es an der Theke gibt.')}</p>
        )}
        <ul className="plain-list">
          {data.items.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong>: {formatEuro(Number(item.price))}, {item.vat_label}
              {!item.active && <span className="muted small"> · {t('nicht im Angebot')}</span>}
              {data.can_edit && (
                <span className="button-row">
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => setEditing(item)}
                  >
                    {t('Bearbeiten')}
                  </button>
                  {!item.used && (
                    <button
                      type="button"
                      className="button button-ghost"
                      onClick={() => void remove(item)}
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
              {t('Neuer Artikel')}
            </button>
          </div>
        )}
      </section>
      {data.can_edit && <SettingsForm orgId={orgId} data={data} onSaved={onChanged} />}
      {editing !== null && (
        <ItemDialog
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
    </div>
  )
}

function SettingsForm({
  orgId,
  data,
  onSaved,
}: {
  orgId: number
  data: TabOverview
  onSaved: () => void
}) {
  const [limit, setLimit] = useState(data.settings.limit ?? '')
  const [category, setCategory] = useState(
    data.settings.category ? String(data.settings.category) : '',
  )
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [saved, setSaved] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    setSaved(false)
    try {
      await tabsApi.saveSettings(orgId, { limit, category: category ? Number(category) : null })
      setSaved(true)
      onSaved()
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="card stack-sm">
      <h2>{t('Einstellungen')}</h2>
      <form className="stack-sm" onSubmit={(e) => void submit(e)}>
        <Field
          label={t('Obergrenze je Konto in Euro')}
          inputMode="decimal"
          hint={t('leer: ohne Grenze. Darüber trägt die Strichliste nichts mehr ein.')}
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
        />
        <SelectField
          label={t('Kategorie für Einnahmen (optional)')}
          hint={t('leer: die Kategorie der Rechnungen allgemein')}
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
        {problem && <Alert kind="error">{problem}</Alert>}
        {saved && <Alert kind="success">{t('Gespeichert.')}</Alert>}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={busy}>
            {t('Speichern')}
          </button>
        </div>
      </form>
    </section>
  )
}

function ItemDialog({
  orgId,
  data,
  initial,
  onClose,
  onSaved,
}: {
  orgId: number
  data: TabOverview
  initial: TabItem | null
  onClose: () => void
  onSaved: () => void
}) {
  const [name, setName] = useState(initial?.name ?? '')
  const [price, setPrice] = useState(initial?.price ?? '')
  const [rate, setRate] = useState(initial?.vat_rate ?? '19')
  const [position, setPosition] = useState(String(initial?.position ?? 0))
  const [active, setActive] = useState(initial?.active ?? true)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    const body: TabItemInput = {
      name,
      price,
      vat_rate: rate,
      position: Number(position) || 0,
      active,
    }
    try {
      if (initial) await tabsApi.updateItem(orgId, initial.id, body)
      else await tabsApi.createItem(orgId, body)
      onSaved()
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={initial ? initial.name : t('Neuer Artikel')} onClose={onClose}>
      <form className="stack-sm" onSubmit={(e) => void submit(e)}>
        <Field
          label={t('Bezeichnung')}
          required
          maxLength={100}
          value={name}
          placeholder={t('z. B. Pils 0,3 l')}
          onChange={(e) => setName(e.target.value)}
        />
        <Field
          label={t('Preis in Euro')}
          inputMode="decimal"
          required
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <SelectField
          label={t('Umsatzsteuer')}
          hint={t('Speisen meist 7 %, Getränke 19 %; ohne Umsatzsteuerpflicht „keine“.')}
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        >
          {data.vat_rates.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </SelectField>
        <Why k="tabs_vat" />
        <Field
          label={t('Reihenfolge')}
          type="number"
          min={0}
          max={999}
          hint={t('kleinere Zahlen stehen in der Strichliste weiter vorn')}
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />
        <Checkbox label={t('Im Angebot')} checked={active} onChange={setActive} />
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
