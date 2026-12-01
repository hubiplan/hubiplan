import { t } from '../i18n/index.ts'
import { Alert } from './ui.tsx'

/** Öffentliche Seite mit Link-Schlüssel: Server nicht erreichbar, erneut versuchen. */
export function PublicUnavailable({ onRetry }: { onRetry: () => void }) {
  return (
    <>
      <Alert kind="error">
        {t('Die Seite kann gerade nicht geladen werden. Bitte später erneut versuchen.')}
      </Alert>
      <div className="button-row">
        <button type="button" className="button button-primary" onClick={onRetry}>
          {t('Erneut versuchen')}
        </button>
      </div>
    </>
  )
}
