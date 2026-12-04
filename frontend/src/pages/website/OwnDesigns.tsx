// Eigene Designs und Hausstil (Konzept webseite-individueller W5): den jetzigen Stand unter
// einem Namen merken, an Untereinheiten weitergeben und als Plattformverwaltung allen Einheiten
// als Hausstil anbieten. Nur Werte, kein CSS; gewählt wird über den Entwurf.
import { useState } from 'react'
import { websiteApi } from '../../api/website.ts'
import type {
  OwnDesign,
  OwnDesignValues,
  OwnDesigns as OwnDesignList,
  RoleColors,
} from '../../api/website.ts'
import { errorMessage, useLoad } from '../../components/forms.ts'
import { Modal } from '../../components/Modal.tsx'
import { Alert, Checkbox, Field } from '../../components/ui.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'
import { Sketch } from './DesignChooser.tsx'
import { ROWS } from './styleTuningCatalog.ts'

export function OwnDesigns({
  values,
  houseStyle,
  colors,
  onApply,
  onLeave,
}: {
  values: OwnDesignValues
  /** Gewählter Hausstil (Nummer) oder keiner */
  houseStyle: number | null
  colors: Record<string, RoleColors>
  onApply: (item: OwnDesign) => void
  onLeave: () => void
}) {
  const org = useActiveOrg()
  const [n, setN] = useState(0)
  const list = useLoad<OwnDesignList>(() => websiteApi.ownDesigns(org.id), [org.id, n])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const items = list.data?.designs ?? []
  const chosen = items.find((x) => x.id === houseStyle)

  async function remove(item: OwnDesign) {
    setError(null)
    try {
      await websiteApi.removeOwnDesign(org.id, item.id)
      setN((k) => k + 1)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <div className="stack">
      <p className="muted small">
        {t(
          'Merkt sich Design, Farbzuordnung, Feinabstimmung und Darstellung der Bereiche unter einem Namen. Untereinheiten können es für ihre Webseite übernehmen.',
        )}
      </p>
      {chosen && chosen.fixed.length > 0 && (
        <Alert kind="info">
          {t('Der Hausstil „{x}“ legt {n} Regler fest.', {
            x: chosen.name,
            n: chosen.fixed.length,
          })}{' '}
          <button type="button" className="link-button" onClick={onLeave}>
            {t('Hausstil verlassen')}
          </button>
        </Alert>
      )}
      {list.error && <Alert kind="error">{list.error}</Alert>}
      {error && <Alert kind="error">{error}</Alert>}
      {items.length > 0 && (
        <div className="design-grid">
          {items.map((x) => (
            <div key={x.id} className="design-card">
              <Sketch design={x.values.design} colors={colors[x.values.design]} />
              <strong>{x.name}</strong>
              <small className="muted">
                {x.house_style
                  ? t('Hausstil')
                  : x.inherited
                    ? t('von der Einheit darüber')
                    : t('Eigenes Design')}
              </small>
              {x.hint && <small className="muted">{x.hint}</small>}
              <span className="button-row">
                <button type="button" className="button" onClick={() => onApply(x)}>
                  {t('Übernehmen')}
                </button>
                {x.can_delete && (
                  <button
                    type="button"
                    className="button button-ghost"
                    aria-label={t('{x} löschen', { x: x.name })}
                    onClick={() => void remove(x)}
                  >
                    {t('Löschen')}
                  </button>
                )}
              </span>
            </div>
          ))}
        </div>
      )}
      <div className="button-row">
        <button type="button" className="button button-ghost" onClick={() => setSaving(true)}>
          {t('Als eigenes Design speichern')}
        </button>
      </div>
      {saving && (
        <SaveOwnDesign
          values={values}
          canShare={list.data?.can_share ?? false}
          onSaved={() => {
            setSaving(false)
            setN((k) => k + 1)
          }}
          onClose={() => setSaving(false)}
        />
      )}
    </div>
  )
}

function SaveOwnDesign({
  values,
  canShare,
  onSaved,
  onClose,
}: {
  values: OwnDesignValues
  canShare: boolean
  onSaved: () => void
  onClose: () => void
}) {
  const org = useActiveOrg()
  const [name, setName] = useState('')
  const [hint, setHint] = useState('')
  const [house, setHouse] = useState(false)
  const [fixed, setFixed] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  // Festlegen lässt sich nur, was der Stand selbst setzt
  const rows = ROWS().filter((r) => r.key in values.style)

  async function save() {
    setBusy(true)
    setError(null)
    try {
      await websiteApi.addOwnDesign(org.id, {
        name,
        hint,
        values,
        house_style: house,
        fixed: house ? fixed : [],
      })
      onSaved()
    } catch (err) {
      setError(errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <Modal title={t('Als eigenes Design speichern')} onClose={onClose}>
      <div className="stack">
        <p className="muted small">
          {t(
            'Gespeichert wird der jetzige Stand mit Entwurf. Texte, Bilder und Abschnitte gehören nicht dazu.',
          )}
        </p>
        <Field
          label={t('Name des Designs')}
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
        />
        <Field
          label={t('Kurze Beschreibung')}
          value={hint}
          maxLength={200}
          onChange={(e) => setHint(e.target.value)}
        />
        {canShare && (
          <Checkbox
            label={t('Als Hausstil allen Einheiten anbieten')}
            hint={t('nur mit Standarddesign als Grundlage')}
            checked={house}
            onChange={setHouse}
          />
        )}
        {house && rows.length > 0 && (
          <fieldset className="stack">
            <legend>{t('Diese Regler festlegen')}</legend>
            {rows.map((r) => (
              <Checkbox
                key={r.key}
                label={r.label}
                checked={fixed.includes(r.key)}
                onChange={(on) =>
                  setFixed(on ? [...fixed, r.key] : fixed.filter((k) => k !== r.key))
                }
              />
            ))}
          </fieldset>
        )}
        {error && <Alert kind="error">{error}</Alert>}
        <div className="button-row">
          <button
            type="button"
            className="button"
            disabled={!name.trim()}
            aria-busy={busy || undefined}
            onClick={() => void (busy ? undefined : save())}
          >
            {t('Als eigenes Design speichern')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </div>
    </Modal>
  )
}
