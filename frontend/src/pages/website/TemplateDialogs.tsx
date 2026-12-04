// Abschnitts- und Seitenvorlagen (webseite-individueller W9): als Vorlage speichern und eine
// Vorlage oder Startvorlage auf die ganze Seite anwenden.
import { useState } from 'react'
import { websiteApi } from '../../api/website.ts'
import type { HomeSection, SectionTemplates, TemplateKind } from '../../api/website.ts'
import { errorMessage } from '../../components/forms.ts'
import { Modal } from '../../components/Modal.tsx'
import { Alert, Checkbox, Field } from '../../components/ui.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'

export function SaveTemplateDialog({
  kind,
  sections,
  canShare,
  suggestion,
  onSaved,
  onClose,
}: {
  kind: TemplateKind
  sections: HomeSection[]
  canShare: boolean
  suggestion: string
  onSaved: () => void
  onClose: () => void
}) {
  const org = useActiveOrg()
  const [name, setName] = useState(suggestion)
  const [forAll, setForAll] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function save() {
    setBusy(true)
    setError(null)
    try {
      await websiteApi.addTemplate(org.id, { name, kind, sections, for_all: forAll })
      onSaved()
    } catch (err) {
      setError(errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <Modal title={t('Als Vorlage speichern')} onClose={onClose}>
      <div className="stack">
        <p className="muted small">
          {kind === 'section'
            ? t(
                'Die Vorlage merkt sich Inhalt und Aussehen des Abschnitts. Bilder, Termine und Ansprechpartner bleiben Verweise, es wird nichts kopiert.',
              )
            : t(
                'Die Vorlage merkt sich alle Abschnitte der Seite mit Reihenfolge, Inhalt und Aussehen. Bilder, Termine und Ansprechpartner bleiben Verweise.',
              )}
        </p>
        <Field
          label={t('Name der Vorlage')}
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
        />
        {canShare && (
          <Checkbox
            label={t('Für alle Einheiten freigeben')}
            hint={t('ohne Bilder, Termine und Ansprechpartner')}
            checked={forAll}
            onChange={setForAll}
          />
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
            {t('Als Vorlage speichern')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export function ApplyTemplateDialog({
  kind,
  templates,
  onApply,
  onRemoved,
  onClose,
}: {
  kind: 'home' | 'page'
  templates: SectionTemplates
  onApply: (sections: HomeSection[]) => void
  onRemoved: () => void
  onClose: () => void
}) {
  const org = useActiveOrg()
  const [error, setError] = useState<string | null>(null)
  const own = templates.templates.filter((x) => x.kind === kind)
  // Startvorlagen gibt es nur für die Startseite; die passende zuerst
  const starters =
    kind === 'home'
      ? [...templates.starters].sort(
          (a, b) => Number(b.key === templates.suggested) - Number(a.key === templates.suggested),
        )
      : []

  async function remove(id: number) {
    setError(null)
    try {
      await websiteApi.removeTemplate(org.id, id)
      onRemoved()
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <Modal
      title={kind === 'home' ? t('Startseite neu aufbauen') : t('Seite aus Vorlage')}
      onClose={onClose}
    >
      <div className="stack">
        <p className="muted small">
          {t(
            'Die Vorlage ersetzt die Abschnitte im Entwurf. Besucher sehen das erst nach „Veröffentlichen“; bis dahin holt „Rückgängig“ oder „Entwurf verwerfen“ den bisherigen Stand zurück.',
          )}
        </p>
        {starters.length > 0 && (
          <>
            <h3>{t('Startvorlagen')}</h3>
            <ul className="home-kinds">
              {starters.map((s) => (
                <li key={s.key}>
                  <button type="button" className="home-kind" onClick={() => onApply(s.sections)}>
                    <strong>{s.label}</strong>
                    <span className="muted small">
                      {s.hint}
                      {s.key === templates.suggested && <> · {t('passt zu deinen Modulen')}</>}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        <h3>{t('Eigene Vorlagen')}</h3>
        {own.length === 0 ? (
          <p className="muted">
            {t('Noch keine. „Seite als Vorlage speichern“ legt eine aus der jetzigen Seite an.')}
          </p>
        ) : (
          <ul className="plain-list">
            {own.map((x) => (
              <li key={x.id} className="home-content-row">
                <span>
                  <strong>{x.name}</strong>
                  {x.for_all && <span className="muted small"> · {t('für alle Einheiten')}</span>}
                </span>
                <span className="button-row">
                  <button type="button" className="button" onClick={() => onApply(x.sections)}>
                    {t('Anwenden')}
                  </button>
                  {x.can_delete && (
                    <button
                      type="button"
                      className="button button-ghost"
                      aria-label={t('{x} löschen', { x: x.name })}
                      onClick={() => void remove(x.id)}
                    >
                      {t('Löschen')}
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
        {error && <Alert kind="error">{error}</Alert>}
      </div>
    </Modal>
  )
}
