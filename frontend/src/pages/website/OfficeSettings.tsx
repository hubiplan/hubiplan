// Webseite › Kontaktformular: Geschäftsstelle auf der Kontaktseite (docs/mitarbeitende.md).
// Funktionsadresse, Telefon und Öffnungszeiten; Namen kommen aus den Beschäftigungen mit
// Einwilligung (Einstellungen › Mitarbeitende).
import type { WebsiteSettings } from '../../api/website.ts'
import { Checkbox, Field } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'

const HOURS_MAX = 500

export function OfficeSettings({
  value: v,
  errors,
  onChange: set,
}: {
  value: WebsiteSettings
  errors: Record<string, string>
  onChange: <K extends keyof WebsiteSettings>(key: K, value: WebsiteSettings[K]) => void
}) {
  return (
    <>
      <Checkbox
        label={t('Geschäftsstelle auf der Kontaktseite zeigen')}
        checked={v.office_on ?? false}
        onChange={(on) => set('office_on', on)}
      />
      {v.office_on && (
        <>
          <div className="form-grid">
            <Field
              label={t('E-Mail-Adresse der Geschäftsstelle')}
              type="email"
              value={v.office_email}
              error={errors.office_email}
              hint={t(
                'Funktionsadresse; sie steht öffentlich auf der Webseite. Das Kontaktformular kann direkt dorthin schicken.',
              )}
              onChange={(e) => set('office_email', e.target.value)}
            />
            <Field
              label={t('Telefon der Geschäftsstelle')}
              type="tel"
              maxLength={40}
              value={v.office_phone}
              error={errors.office_phone}
              onChange={(e) => set('office_phone', e.target.value)}
            />
          </div>
          <div className={`field${errors.office_hours ? ' field-invalid' : ''}`}>
            <label className="field-label" htmlFor="office-hours">
              {t('Öffnungszeiten')}
            </label>
            <textarea
              id="office-hours"
              rows={4}
              maxLength={HOURS_MAX}
              value={v.office_hours}
              aria-invalid={!!errors.office_hours}
              aria-describedby="office-hours-hinweis"
              onChange={(e) => set('office_hours', e.target.value)}
            />
            <small
              id="office-hours-hinweis"
              className={errors.office_hours ? 'field-error' : 'muted'}
            >
              {errors.office_hours ?? t('Eine Zeile je Tag, zum Beispiel „Montag 9 bis 12 Uhr“.')}
            </small>
          </div>
          <p className="muted small">
            {t(
              'Namen erscheinen nur, wenn bei der Person unter Einstellungen › Mitarbeitende die Einwilligung für die Webseite eingetragen ist.',
            )}
          </p>
        </>
      )}
    </>
  )
}
