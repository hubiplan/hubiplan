// Finanzen › Konten: Kontenrahmen SKR 42 oder SKR 49 wählen und die Sachkonten für Konten und
// Kategorien aus Vorschlägen übernehmen. DATEV-Export und Bilanz nutzen die Sachkonten.
import { useState } from 'react'
import { financeApi } from '../../api/finance.ts'
import type { ChartName, ChartRow, ChartSuggestions } from '../../api/finance.ts'
import { errorMessage } from '../../components/forms.ts'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { Alert, Checkbox } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'

const key = (r: ChartRow) => `${r.type}-${r.id}`

export function ChartSuggestionsCard({
  orgId,
  canEdit,
  onApplied,
}: {
  orgId: number
  canEdit: boolean
  onApplied: () => void
}) {
  const [data, setData] = useState<ChartSuggestions | null>(null)
  const [values, setValues] = useState<Record<string, string>>({})
  const [onlyEmpty, setOnlyEmpty] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  async function load(chart?: ChartName) {
    setError(null)
    setDone(false)
    try {
      const next = await financeApi.chart(orgId, chart)
      if (!next.chart && !chart) {
        setData({ ...next, rows: [] })
        return
      }
      setData(next)
      setValues(Object.fromEntries(next.rows.map((r) => [key(r), r.suggestion])))
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  async function apply() {
    if (!data?.chart) return
    setBusy(true)
    setError(null)
    try {
      const items = data.rows
        .filter((r) => !onlyEmpty || !r.current)
        .map((r) => ({ type: r.type, id: r.id, datev_account: values[key(r)] ?? '' }))
      const next = await financeApi.applyChart(orgId, data.chart, items)
      setData(next)
      setValues(Object.fromEntries(next.rows.map((r) => [key(r), r.suggestion])))
      setDone(true)
      onApplied()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  if (!data)
    return (
      <div className="stack">
        <h3>{t('Kontenrahmen')}</h3>
        <p className="muted small">
          {t(
            'HUBIplan schlägt für jedes Konto und jede Kategorie ein Sachkonto aus dem Kontenrahmen SKR 42 oder SKR 49 vor. Der DATEV-Export und die Bilanz nutzen diese Sachkonten.',
          )}
        </p>
        <div className="actions">
          <button type="button" className="button" onClick={() => void load()}>
            {t('Sachkonten vorschlagen')}
          </button>
        </div>
        {error && <Alert kind="error">{error}</Alert>}
      </div>
    )

  return (
    <div className="stack" data-testid="chart-suggestions">
      <h3>{t('Kontenrahmen')}</h3>
      <div className="filters">
        <label>
          {t('Kontenrahmen')}{' '}
          <select
            value={data.chart}
            onChange={(e) => void load(e.target.value as ChartName)}
            aria-label={t('Kontenrahmen')}
          >
            {!data.chart && <option value="">{t('bitte wählen')}</option>}
            {data.charts.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        {data.current && (
          <span className="muted small">
            {t('eingestellt: {c}', {
              c: data.charts.find((c) => c.value === data.current)?.label ?? data.current,
            })}
          </span>
        )}
      </div>
      <p className="muted small">
        {t(
          'SKR 49 ist der bisherige Kontenrahmen für Vereine, SKR 42 der neuere mit der Gliederung des Handelsgesetzbuchs. Die Vorschläge richten sich nach dem Namen der Kategorie und ihrem steuerlichen Bereich. Bitte mit der Steuerberatung abstimmen.',
        )}
      </p>
      {data.chart && (
        <ChartTable
          rows={data.rows}
          values={values}
          canEdit={canEdit}
          onChange={(k, v) => setValues((old) => ({ ...old, [k]: v }))}
        />
      )}
      {data.chart && canEdit && (
        <>
          <Checkbox
            label={t('Nur Konten und Kategorien ohne Sachkonto ändern')}
            checked={onlyEmpty}
            onChange={setOnlyEmpty}
          />
          <div className="actions">
            <button
              type="button"
              className="button button-primary"
              disabled={busy}
              onClick={() => void apply()}
            >
              {t('Vorschläge übernehmen')}
            </button>
          </div>
        </>
      )}
      {done && <Alert kind="success">{t('Sachkonten übernommen.')}</Alert>}
      {error && <Alert kind="error">{error}</Alert>}
    </div>
  )
}

function ChartTable({
  rows,
  values,
  canEdit,
  onChange,
}: {
  rows: ChartRow[]
  values: Record<string, string>
  canEdit: boolean
  onChange: (key: string, value: string) => void
}) {
  const search = useRowSearch(rows, (r) => `${r.name} ${r.detail} ${r.current}`, t('Sachkonten'))
  const sorting = useRowSort(search.shown, {
    name: (r) => r.name,
    current: (r) => r.current,
  })
  return (
    <>
      {search.field}
      <table className="table">
        <thead>
          <tr>
            {sorting.head('name', t('Konto oder Kategorie'))}
            <th>{t('Art')}</th>
            {sorting.head('current', t('bisher'))}
            <th>{t('Vorschlag')}</th>
          </tr>
        </thead>
        <tbody>
          {sorting.rows.map((r) => (
            <tr key={key(r)} className={r.active ? undefined : 'muted'}>
              <td>{r.name}</td>
              <td className="small">{r.detail}</td>
              <td>{r.current || '–'}</td>
              <td>
                {canEdit ? (
                  <input
                    className="input-narrow"
                    inputMode="numeric"
                    aria-label={t('Sachkonto für {n}', { n: r.name })}
                    value={values[key(r)] ?? ''}
                    onChange={(e) => onChange(key(r), e.target.value.replace(/\D/g, ''))}
                  />
                ) : (
                  values[key(r)] || '–'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
