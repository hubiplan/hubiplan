import { useEffect, useRef, useState } from 'react'
import { contentApi } from '../../api/website.ts'
import type {
  HomeSection,
  HomeSectionData,
  SectionOptions,
  SectionSite,
} from '../../api/website.ts'
import { useLoad } from '../../components/forms.ts'
import { Modal } from '../../components/Modal.tsx'
import { Field } from '../../components/ui.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'
import { ImageChoice } from './ImageChoice.tsx'
import type { Unit } from './imagesHelpers.ts'
import { Segments } from './Segments.tsx'
import { SectionLook } from './SectionLook.tsx'
import { SectionContent } from './SectionContent.tsx'
import { DaysField } from './DaysField.tsx'

export function SectionDialog({
  data,
  website,
  section,
  title,
  design,
  sideColumn = false,
  contentOnly = false,
  fresh = false,
  onSave,
  onTemplate,
  onClose,
}: {
  data: SectionOptions
  website: SectionSite
  section: HomeSection
  title: string
  design: string
  /** Textseite mit Randspalte (W6 f): Spalte wählbar wie im Design „Zeitung“ */
  sideColumn?: boolean
  contentOnly?: boolean
  /** Gerade gewählter, neuer Abschnitt: Fokus ins erste Feld (UX-Audit WS-17) */
  fresh?: boolean
  onSave: (next: HomeSection) => void
  /** Übernehmen und als Vorlage speichern (webseite-individueller W9) */
  onTemplate?: (next: HomeSection) => void
  onClose: () => void
}) {
  const org = useActiveOrg()
  const [s, setS] = useState(section)
  const body = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!fresh) return
    body.current?.querySelector<HTMLElement>('input, textarea, select')?.focus()
  }, [fresh])
  // Wasserzeichen „Bild“ auch, solange noch keins gewählt ist (Webseite #123)
  const [markImage, setMarkImage] = useState(typeof section.mark === 'number')
  const images = useLoad(() => contentApi.images(org.id), [org.id])
  const d = s.data ?? {}
  const setData = (patch: Partial<HomeSectionData>) => setS({ ...s, data: { ...d, ...patch } })
  const imageField = (
    fieldLabel: string,
    id: number | null | undefined,
    set: (v: number | null) => void,
  ) => (
    <ImageChoice
      label={fieldLabel}
      value={id ?? null}
      images={images.data ?? []}
      units={data.units as Unit[]}
      onChange={set}
      onImagesChanged={() => void images.reload()}
    />
  )

  // Das Titelbild steht immer oben in voller Breite: kein Aussehen zu wählen
  const looks = !contentOnly && s.kind !== 'cover'

  return (
    <Modal title={title} onClose={onClose}>
      <div className="home-section-dialog" ref={body}>
        {s.kind && (
          <SectionContent
            data={data}
            website={website}
            section={s}
            setData={setData}
            imageField={imageField}
          />
        )}
        {s.key === 'results' && !s.kind && (
          <DaysField
            value={s.days}
            hint={t(
              'Ein Wettbewerb verschwindet so viele Tage nach dem Wettbewerbstag. Laufende und vorläufige Wettbewerbe bleiben stehen. Ist nichts mehr aktuell, verschwindet der Abschnitt.',
            )}
            onChange={(days) => setS({ ...s, days })}
          />
        )}
        {s.key === 'carousel' && !s.kind && !contentOnly && (
          <>
            <div className="field">
              <label className="field-label" htmlFor="abschnitt-titelzeilen">
                {t('Titelzeilen auf dem Titelfoto (optional)')}
              </label>
              <textarea
                id="abschnitt-titelzeilen"
                rows={4}
                value={s.title ?? ''}
                aria-describedby="abschnitt-titelzeilen-hinweis"
                onChange={(e) => setS({ ...s, title: e.target.value })}
              />
              <small className="muted" id="abschnitt-titelzeilen-hinweis">
                {t(
                  'Nur bei Feinabstimmung › Titelbild und Startseite › Breite „randlos“ oder „in Inhaltsbreite“. Eine Zeile je Titel, höchstens 6; mehrere wechseln mit den Bildern des Karussells.',
                )}
              </small>
            </div>
            <Field
              label={t('Oberzeile (optional)')}
              hint={t('Kleine Zeile über dem Titel, z. B. „Gegründet 1920“.')}
              value={s.kicker ?? ''}
              maxLength={60}
              onChange={(e) => setS({ ...s, kicker: e.target.value })}
            />
          </>
        )}
        {looks && (
          <SectionLook
            data={data}
            section={s}
            design={design}
            sideColumn={sideColumn}
            setS={setS}
            imageField={imageField}
            markFields={
              <>
                <Segments
                  label={t('Wasserzeichen')}
                  value={s.mark === 'logo' ? 'logo' : markImage ? 'image' : 'none'}
                  options={[
                    ['none', t('keins')],
                    ['logo', t('Wappen')],
                    ['image', t('Bild')],
                  ]}
                  onChange={(v) => {
                    setMarkImage(v === 'image')
                    setS({
                      ...s,
                      mark:
                        v === 'logo'
                          ? 'logo'
                          : v === 'image' && typeof s.mark === 'number'
                            ? s.mark
                            : null,
                    })
                  }}
                />
                {markImage &&
                  imageField(
                    t('Bild für das Wasserzeichen'),
                    typeof s.mark === 'number' ? s.mark : null,
                    (v) => setS({ ...s, mark: v }),
                  )}
                <small className="muted">
                  {t(
                    'Groß, zart und rechts angeschnitten hinter dem Text, z. B. ein einfarbig weißes Wappentier mit durchsichtigem Hintergrund.',
                  )}
                </small>
              </>
            }
          />
        )}
        <div className="button-row">
          <button type="button" className="button" onClick={() => onSave(s)}>
            {t('Übernehmen')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
          {onTemplate && s.kind && (
            <button type="button" className="button button-ghost" onClick={() => onTemplate(s)}>
              {t('Als Vorlage speichern')}
            </button>
          )}
        </div>
      </div>
    </Modal>
  )
}
