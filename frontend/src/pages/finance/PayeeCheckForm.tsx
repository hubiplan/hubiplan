// Ergebnis der Empfängerüberprüfung (Verification of Payee) vor einer Überweisung per FinTS.
import { useState } from 'react'
import type { PayeeCheck, PayeeCheckRow } from '../../api/bank.ts'
import { formatDateTime } from '../../components/forms.ts'
import { Alert, Checkbox } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'

const PAYEE_STATUS: Record<PayeeCheckRow['status'], () => string> = {
  RCVC: () => t('Name passt'),
  RVMC: () => t('Name passt fast'),
  RVNM: () => t('Name passt nicht'),
  RVNA: () => t('nicht prüfbar'),
  PDNG: () => t('noch in Prüfung'),
  '': () => t('ohne Ergebnis'),
}

/** Ergebnis der Empfängerüberprüfung: je Posten, mit ausdrücklicher Bestätigung bei Abweichung */
export function PayeeCheckForm({
  check,
  busy,
  error,
  expiresAt,
  onConfirm,
  onCancel,
}: {
  check: PayeeCheck
  busy: boolean
  error: string | null
  expiresAt: string
  onConfirm: () => void
  onCancel: () => void
}) {
  const [agreed, setAgreed] = useState(false)
  const deviations = check.results.filter((r) => r.status !== 'RCVC')
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onConfirm()
      }}
    >
      <h3>{t('Empfängerüberprüfung')}</h3>
      <p className="muted small">
        {t(
          'Die Bank hat Name und IBAN jedes Empfängers geprüft. Erst nach deiner Bestätigung folgt die Freigabe mit TAN.',
        )}
      </p>
      {check.all_match ? (
        <Alert kind="success">{t('Bei allen Empfängern passt der Name zur IBAN.')}</Alert>
      ) : (
        <Alert kind="info">
          {t('Bei {n} von {total} Empfängern passt der Name nicht sicher zur IBAN.', {
            n: deviations.length,
            total: check.results.length,
          })}
        </Alert>
      )}
      <ul className="plain-list">
        {check.results.map((r) => (
          <li key={r.ref}>
            <strong>{r.name}</strong> · {r.iban} · {formatEuro(Number(r.amount))}:{' '}
            {PAYEE_STATUS[r.status]()}
            {r.bank_name && (
              <span className="muted small">
                {' '}
                ({t('bei der Bank: {name}', { name: r.bank_name })})
              </span>
            )}
            {r.reason && <span className="muted small"> ({r.reason})</span>}
          </li>
        ))}
      </ul>
      {check.notice && <p className="small">{check.notice}</p>}
      {!check.all_match && (
        <Checkbox
          label={t(
            'Ich habe die Abweichungen geprüft und möchte trotzdem überweisen. Geht das Geld an das falsche Konto, haftet die Bank dafür nicht.',
          )}
          checked={agreed}
          onChange={setAgreed}
        />
      )}
      <p className="muted small">
        {t('Die Freigabe gilt bis {time}.', { time: formatDateTime(expiresAt) })}
      </p>
      {error && <Alert kind="error">{error}</Alert>}
      <div className="button-row">
        <button
          type="submit"
          className="button button-primary"
          disabled={busy || (!check.all_match && !agreed)}
        >
          {t('Weiter zur Freigabe')}
        </button>
        <button type="button" className="button button-ghost" onClick={onCancel}>
          {t('Abbrechen')}
        </button>
      </div>
    </form>
  )
}
