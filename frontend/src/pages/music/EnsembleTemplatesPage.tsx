import { EditAt, EditSlot, editKey } from '../../components/EditInPlace.tsx'
import { useState } from 'react'
import { api, newRequestKey } from '../../api/client.ts'
import { errorMessage, useAutoSave, useLoad } from '../../components/forms.ts'
import { confirmLeave, useDraftGuard } from '../../components/leaveGuard.ts'
import { Alert, Loading, SaveStatus } from '../../components/ui.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'
import { PageHeader } from '../../components/PageHeader.tsx'
import { MusicHeader, MusicEmptyState } from './MusicLayout.tsx'
import { InstrumentSelect, loadInstruments } from './InstrumentSelect.tsx'
import type { Instrument } from './InstrumentSelect.tsx'
import { PERM } from '../../api/orgs.ts'

export type TemplatePosition = { instrument: string; register: string; required: number }
export type EnsembleTemplate = {
  id: number
  name: string
  note: string
  active: boolean
  positions: TemplatePosition[]
}

export function EnsembleTemplatesPage() {
  const org = useActiveOrg(),
    url = `/api/orgs/${org.id}/music/ensemble-templates/`
  const load = useLoad(async () => {
    const [templates, instruments] = await Promise.all([
      api.get<EnsembleTemplate[]>(url),
      loadInstruments(org.id),
    ])
    return { templates, instruments }
  }, [org.id])
  const [selected, setSelected] = useState<EnsembleTemplate | 'new' | null>(null)
  if (load.error)
    return (
      <>
        <PageHeader />
        <Alert kind="error">{load.error}</Alert>
      </>
    )
  if (!load.data)
    return (
      <>
        <PageHeader />
        <Loading />
      </>
    )
  const canEdit = org.permissions.includes(PERM.musicEdit)
  return (
    <section className="stack music-page">
      <MusicHeader
        title={t('Besetzungsvorlagen')}
        description={t(
          'Vorlagen speichern Instrumente, Stimmen und Sollzahlen. Änderungen an einer Vorlage wirken erst beim erneuten Anwenden auf einen Auftritt.',
        )}
      />
      {canEdit && (
        <button
          className="button button-primary"
          onClick={async () => {
            if (await confirmLeave()) setSelected('new')
          }}
        >
          {t('Vorlage anlegen')}
        </button>
      )}
      {canEdit && selected && (
        <EditAt at={selected === 'new' ? null : editKey('ensemble', selected.id)}>
          <TemplateForm
            key={selected === 'new' ? 'new' : selected.id}
            initial={selected === 'new' ? undefined : selected}
            url={url}
            instruments={load.data.instruments}
            onClose={() => setSelected(null)}
            onSaved={() => load.reload()}
          />
        </EditAt>
      )}
      {!load.data.templates.length && <MusicEmptyState />}
      {load.data.templates.map((row) => (
        <article className="card stack music-record" key={row.id}>
          <strong>
            {row.name} · {row.active ? t('Aktiv') : t('Archiviert')}
          </strong>
          <p>{row.note}</p>
          {row.positions.map((p, i) => (
            <p key={i}>
              {p.instrument} {p.register} · {t('Sollbesetzung')}: {p.required}
            </p>
          ))}
          {canEdit && (
            <button
              className="button button-ghost"
              onClick={async () => {
                if (await confirmLeave()) setSelected(row)
              }}
            >
              {t('Bearbeiten')}
            </button>
          )}
          <EditSlot id={editKey('ensemble', row.id)} />
        </article>
      ))}
    </section>
  )
}

function TemplateForm({
  initial,
  url,
  instruments,
  onClose,
  onSaved,
}: {
  initial?: EnsembleTemplate
  url: string
  instruments: Instrument[]
  onClose: () => void
  onSaved: () => Promise<unknown>
}) {
  const [values, setValues] = useState(() => ({
      name: initial?.name || '',
      note: initial?.note || '',
      active: initial?.active ?? true,
      positions: initial?.positions.map((p) => ({ ...p })) || [
        { instrument: '', register: '', required: 1 },
      ],
    })),
    [clean] = useState(() => JSON.stringify(values)),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(''),
    [key, setKey] = useState(newRequestKey)
  const [, setErrors] = useState<Record<string, string>>({})
  // Vorhandene Vorlagen speichern automatisch, neue erst mit „Speichern“
  const auto = useAutoSave(
    { values, setErrors, setValues },
    async (changes) => {
      await api.patch(`${url}${initial!.id}/`, changes)
      await onSaved()
    },
    { enabled: !!initial },
  )
  useDraftGuard(!initial && JSON.stringify(values) !== clean)
  function update(next: typeof values) {
    setValues(next)
    setKey(newRequestKey())
  }
  return (
    <form
      className="card stack"
      onSubmit={async (e) => {
        e.preventDefault()
        if (initial) return
        setBusy(true)
        setError('')
        try {
          await api.post(url, values, key)
          await onSaved()
          onClose()
        } catch (e) {
          setError(errorMessage(e))
        } finally {
          setBusy(false)
        }
      }}
    >
      {initial && <SaveStatus auto={auto} />}
      {error && <Alert kind="error">{error}</Alert>}
      <fieldset disabled={busy} className="music-form-fields">
        <label>
          {t('Name der Besetzungsvorlage')}
          <input
            required
            maxLength={150}
            value={values.name}
            onChange={(e) => update({ ...values, name: e.target.value })}
          />
        </label>
        <label className="music-field-wide">
          {t('Hinweis')}
          <textarea
            maxLength={1000}
            value={values.note}
            onChange={(e) => update({ ...values, note: e.target.value })}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={values.active}
            onChange={(e) => update({ ...values, active: e.target.checked })}
          />
          {t('Aktiv')}
        </label>
        {values.positions.map((p, i) => (
          <fieldset className="music-position-fields" key={i}>
            <legend>
              {t('Besetzungsposition')} {i + 1}
            </legend>
            <label>
              {t('Instrument')}
              <InstrumentSelect
                instruments={instruments}
                value={p.instrument}
                onChange={(instrument) =>
                  update({
                    ...values,
                    positions: values.positions.map((v, n) => (n === i ? { ...v, instrument } : v)),
                  })
                }
              />
            </label>
            <label>
              {t('Register / Stimme')}
              <input
                maxLength={100}
                value={p.register}
                onChange={(e) =>
                  update({
                    ...values,
                    positions: values.positions.map((v, n) =>
                      n === i ? { ...v, register: e.target.value } : v,
                    ),
                  })
                }
              />
            </label>
            <label>
              {t('Sollbesetzung')}
              <input
                required
                type="number"
                min={1}
                max={500}
                value={p.required}
                onChange={(e) =>
                  update({
                    ...values,
                    positions: values.positions.map((v, n) =>
                      n === i ? { ...v, required: Number(e.target.value) } : v,
                    ),
                  })
                }
              />
            </label>
            <button
              type="button"
              className="button button-ghost"
              disabled={values.positions.length === 1}
              onClick={() =>
                update({ ...values, positions: values.positions.filter((_, n) => n !== i) })
              }
            >
              {t('Entfernen')}
            </button>
          </fieldset>
        ))}
        <button
          type="button"
          className="button button-ghost"
          disabled={values.positions.length >= 100}
          onClick={() =>
            update({
              ...values,
              positions: [...values.positions, { instrument: '', register: '', required: 1 }],
            })
          }
        >
          {t('Besetzungsposition hinzufügen')}
        </button>
        <div className="actions">
          {initial ? (
            <button
              type="button"
              className="button"
              onClick={async () => {
                // Schließt erst, wenn alles gespeichert ist
                if (await auto.flush()) onClose()
              }}
            >
              {t('Schließen')}
            </button>
          ) : (
            <>
              <button className="button button-primary">{t('Speichern')}</button>
              <button
                type="button"
                className="button button-ghost"
                onClick={async () => {
                  if (await confirmLeave()) onClose()
                }}
              >
                {t('Abbrechen')}
              </button>
            </>
          )}
        </div>
      </fieldset>
    </form>
  )
}
