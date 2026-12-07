// Finanzen › Steuern › Umsatzsteuer: Datei für Mein ELSTER (Stufe 1, ohne ERiC). Steuernummer
// und Land des Finanzamts; die Datei übernimmt Mein ELSTER ins Formular, gesendet wird dort.
import { useState } from 'react'
import { financeApi } from '../../api/finance.ts'
import type { FinanceSettings, VatPeriod } from '../../api/finance.ts'
import { Alert, Field, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'

export function VatElster({
  orgId,
  s,
  year,
  period,
  index,
  editable,
  reloadSettings,
}: {
  orgId: number
  s: FinanceSettings
  year: number
  period: VatPeriod
  index: number
  editable: boolean
  reloadSettings: () => void
}) {
  const [number, setNumber] = useState(s.vat_tax_number ?? '')
  const [state, setState] = useState(s.vat_state ?? '')
  const [saving, setSaving] = useState(false)
  const [failure, setFailure] = useState<string | null>(null)
  const changed = number !== (s.vat_tax_number ?? '') || state !== (s.vat_state ?? '')
  const ready = !!s.vat_registered && !!s.vat_tax_number && !!s.vat_state && period !== 'year'

  async function save() {
    setSaving(true)
    setFailure(null)
    try {
      await financeApi.updateSettings(orgId, { vat_tax_number: number.trim(), vat_state: state })
      reloadSettings()
    } catch (err) {
      setFailure(err instanceof Error ? err.message : String(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="card card-wide stack" data-testid="vat-elster">
      <h3>{t('An ELSTER übergeben')}</h3>
      <p className="muted small">
        {t(
          'HUBIplan erstellt eine Datei mit den Kennzahlen. In Mein ELSTER öffnen Sie das Formular „Umsatzsteuer-Voranmeldung“, laden die Datei hoch, prüfen die übernommenen Werte und senden selbst mit dem ELSTER-Zugang des Vereins.',
        )}
      </p>
      {ready ? (
        <p>
          <a className="button" href={financeApi.vatElsterUrl(orgId, year, period, index)}>
            {t('Datei für ELSTER herunterladen')}
          </a>
        </p>
      ) : (
        <p className="muted small">
          {period === 'year'
            ? t('Eine Voranmeldung gibt es nur monatlich oder vierteljährlich.')
            : !s.vat_registered
              ? t('Als Kleinunternehmer gibt der Verein keine Voranmeldung ab.')
              : t('Dafür braucht es die Steuernummer und das Bundesland des Finanzamts.')}
        </p>
      )}
      <Field
        label={t('Steuernummer')}
        hint={t('Wie im Bescheid des Finanzamts, z. B. 133/8150/8159')}
        value={number}
        maxLength={20}
        disabled={!editable || saving}
        onChange={(e) => setNumber(e.target.value)}
      />
      <SelectField
        label={t('Bundesland des Finanzamts')}
        value={state}
        disabled={!editable || saving}
        onChange={(e) => setState(e.target.value)}
      >
        <option value="">{t('bitte wählen')}</option>
        {(s.vat_states ?? []).map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </SelectField>
      {editable && changed && (
        <p>
          <button type="button" disabled={saving} onClick={() => void save()}>
            {t('Speichern')}
          </button>
        </p>
      )}
      {failure && <Alert kind="error">{failure}</Alert>}
    </div>
  )
}
