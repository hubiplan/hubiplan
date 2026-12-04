// Festzeiten (Konzept webseite-individueller W8): im Zeitraum eine andere Gestaltung, danach
// von selbst wieder die normale. Gehört zum Entwurf, also mit Vorschau und Veröffentlichen.
import type { DesignInfo, Season } from '../../api/website.ts'
import { contentApi } from '../../api/website.ts'
import { Checkbox, Field, SelectField } from '../../components/ui.tsx'
import { useLoad } from '../../components/forms.ts'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'
import { ImageChoice } from './ImageChoice.tsx'
import type { Unit } from './imagesHelpers.ts'
import { ROWS } from './styleTuningCatalog.ts'
import { MAX_SEASONS, newSeason, seasonState, withStyle } from './seasonsHelpers.ts'

export function Seasons({
  value,
  designs,
  units,
  onChange,
}: {
  value: Season[]
  designs: DesignInfo[]
  units: Unit[]
  onChange: (next: Season[]) => void
}) {
  const org = useActiveOrg()
  const images = useLoad(() => contentApi.images(org.id), [org.id])
  const rows = Object.fromEntries(ROWS().map((r) => [r.key, r]))
  const update = (i: number, patch: Partial<Season>) =>
    onChange(value.map((s, n) => (n === i ? { ...s, ...patch } : s)))
  // „In der Vorschau zeigen“ gilt immer nur für eine Festzeit
  const preview = (i: number, on: boolean) =>
    onChange(value.map((s, n) => ({ ...s, preview: n === i ? on : false })))

  return (
    <div className="stack">
      <p className="muted small">
        {t(
          'Eine Festzeit zeigt in ihrem Zeitraum ein anderes Aussehen, etwa in der Woche des Schützenfests. Danach sieht die Webseite von selbst wieder aus wie sonst.',
        )}
      </p>
      {value.map((season, i) => {
        const state = seasonState(season)
        return (
          <fieldset key={season.id} className="season">
            <legend>
              {season.name || t('Festzeit')}
              {state === 'now' && <span className="badge">{t('gilt gerade')}</span>}
              {state === 'past' && <span className="badge">{t('vorbei')}</span>}
            </legend>
            <Field
              label={t('Name')}
              value={season.name}
              maxLength={60}
              onChange={(e) => update(i, { name: e.target.value })}
            />
            <div className="grid-2">
              <Field
                label={t('Von')}
                type="date"
                value={season.start}
                onChange={(e) => update(i, { start: e.target.value })}
              />
              <Field
                label={t('Bis')}
                type="date"
                value={season.end}
                min={season.start || undefined}
                onChange={(e) => update(i, { end: e.target.value })}
              />
            </div>
            <SelectField
              label={t('Design')}
              value={season.design}
              onChange={(e) => update(i, { design: e.target.value })}
            >
              <option value="">{t('wie die Webseite')}</option>
              {designs.map((d) => (
                <option key={d.key} value={d.key}>
                  {d.label}
                </option>
              ))}
            </SelectField>
            {(['font', 'heading_font'] as const).map((key) =>
              rows[key]?.options ? (
                <SelectField
                  key={key}
                  label={rows[key].label}
                  value={String(season.style[key] ?? '')}
                  onChange={(e) =>
                    update(i, { style: withStyle(season.style, key, e.target.value) })
                  }
                >
                  <option value="">{t('wie die Webseite')}</option>
                  {Object.entries(rows[key].options).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </SelectField>
              ) : null,
            )}
            <ImageChoice
              label={t('Kopfbild der Festzeit')}
              value={season.header_image[0] ?? null}
              images={images.data ?? []}
              units={units}
              onChange={(id) => update(i, { header_image: id === null ? [] : [id] })}
              onImagesChanged={() => void images.reload()}
            />
            <Field
              label={t('Hinweis oben auf der Webseite')}
              value={season.notice}
              maxLength={160}
              hint={t('optional, etwa „Wir feiern Schützenfest!“')}
              onChange={(e) => update(i, { notice: e.target.value })}
            />
            <Checkbox
              label={t('In der Vorschau zeigen')}
              hint={t('auch außerhalb des Zeitraums')}
              checked={season.preview}
              onChange={(on) => preview(i, on)}
            />
            <div className="button-row">
              <button
                type="button"
                className="button button-ghost"
                onClick={() => onChange(value.filter((_, n) => n !== i))}
              >
                {t('Festzeit entfernen')}
              </button>
            </div>
          </fieldset>
        )
      })}
      {value.length < MAX_SEASONS && (
        <div className="button-row">
          <button
            type="button"
            className="button button-ghost"
            onClick={() =>
              onChange([...value.map((s) => ({ ...s, preview: false })), newSeason(value)])
            }
          >
            {t('Festzeit hinzufügen')}
          </button>
        </div>
      )}
    </div>
  )
}
