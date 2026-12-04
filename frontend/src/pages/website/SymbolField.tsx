// Symbol für Knöpfe, Kacheln und Zahlen (webseite-individueller W6 d)
import { SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { SYMBOL_LABELS, Symbol } from './symbols.tsx'

export function SymbolField({
  value,
  onChange,
}: {
  value: string | undefined
  onChange: (icon: string | undefined) => void
}) {
  const labels = SYMBOL_LABELS()
  return (
    <div className="symbol-field">
      <SelectField
        label={t('Symbol')}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value || undefined)}
      >
        <option value="">{t('kein Symbol')}</option>
        {Object.entries(labels)
          .sort((a, b) => a[1].localeCompare(b[1]))
          .map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
      </SelectField>
      {value && <Symbol name={value} />}
    </div>
  )
}
