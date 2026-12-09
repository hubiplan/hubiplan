// Finanzen › Auswertung › Bilanz: Bilanz und Gewinn- und Verlustrechnung zum Ende eines
// Geschäftsjahres, abgeleitet aus Kasse, Rechnungen, Anlagen und Rücklagen
// (backend/finance/balance_sheet.py). Rückstellungen und Abgrenzungen als Abschlussposten.
import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { euro, financeApi, parseAmount } from '../../api/finance.ts'
import type { BalanceSheet, StatementLine, YearEndKind } from '../../api/finance.ts'
import { PERM } from '../../api/orgs.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { useFinanceSettings } from '../../components/masterData.ts'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { Alert, Field, Loading, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { Term, Why } from '../../learning/Aids.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'

export function BalanceSheetPage() {
  const org = useActiveOrg()
  const canEdit = org.permissions.includes(PERM.financeEdit)
  const settings = useFinanceSettings(org.id)
  const [year, setYear] = useState<number | null>(null)
  const current = year ?? settings.data?.current_year ?? null
  const report = useLoad(
    () => (current === null ? Promise.resolve(null) : financeApi.balanceSheet(org.id, current)),
    [org.id, current],
  )
  const loadError = settings.error ?? report.error
  if (loadError) return <Alert kind="error">{loadError}</Alert>
  if (!settings.data || !report.data) return <Loading />
  const d = report.data

  return (
    <div className="stack">
      <h2 className="section-heading">{t('Bilanz')}</h2>
      <div className="card card-wide filters">
        <label>
          {t('Geschäftsjahr')}{' '}
          <select value={d.year} onChange={(e) => setYear(Number(e.target.value))}>
            {settings.data.years.map((y) => (
              <option key={y.year} value={y.year}>
                {y.label}
              </option>
            ))}
          </select>
        </label>
        <span className="muted small">{t('Stand am {d}', { d: formatDate(d.end_date) })}</span>
      </div>
      <p className="muted small">
        {t(
          'Die Bilanz entsteht aus dem Kassenbuch, den offenen Rechnungen, dem Anlagenverzeichnis und den Rücklagen. Rückstellungen und Abgrenzungen trägst du unten als Abschlussposten ein. Eine zweite Buchführung ist nicht nötig.',
        )}
      </p>
      <Why k="balance_sheet_when" />
      {d.warnings.map((w) => (
        <Alert key={w.kind} kind="info">
          {w.text}
        </Alert>
      ))}
      <div className="grid-2">
        <Aktiva d={d} />
        <Passiva d={d} />
      </div>
      <IncomeStatement d={d} />
      <YearEndItems d={d} canEdit={canEdit && !d.closed} onChanged={() => void report.reload()} />
    </div>
  )
}

function Row({
  label,
  value,
  strong,
  note,
}: {
  label: ReactNode
  value: string
  strong?: boolean
  note?: string
}) {
  const Cell = strong ? 'th' : 'td'
  return (
    <tr>
      <Cell>
        {label}
        {note && <div className="muted small">{note}</div>}
      </Cell>
      <Cell className="num">{euro(value)}</Cell>
    </tr>
  )
}

function Aktiva({ d }: { d: BalanceSheet }) {
  const a = d.aktiva
  return (
    <div className="card" data-testid="aktiva">
      <h3>{t('Aktiva')}</h3>
      <table className="table">
        <tbody>
          <Row
            label={t('Anlagevermögen')}
            value={a.fixed_assets}
            note={t('Buchwerte laut Anlagenverzeichnis')}
          />
          <Row
            label={t('Forderungen')}
            value={a.receivables}
            note={t('{n} Rechnungen, am Stichtag nicht bezahlt', { n: a.receivables_count })}
          />
          {a.accounts.map((x) => (
            <Row key={x.id} label={x.name} value={x.balance} />
          ))}
          <Row label={t('Kasse und Bank')} value={a.cash} strong />
          {a.prepaid !== '0.00' && (
            <Row
              label={<Term k="accrual">{t('Aktive Rechnungsabgrenzung')}</Term>}
              value={a.prepaid}
            />
          )}
          <Row label={t('Summe Aktiva')} value={a.total} strong />
        </tbody>
      </table>
    </div>
  )
}

function Passiva({ d }: { d: BalanceSheet }) {
  const p = d.passiva
  return (
    <div className="card" data-testid="passiva">
      <h3>{t('Passiva')}</h3>
      <table className="table">
        <tbody>
          <Row label={t('Vereinsvermögen')} value={p.club_capital} />
          {p.reserve_items.map((r) => (
            <Row key={r.name} label={t('Rücklage: {n}', { n: r.name })} value={r.balance} />
          ))}
          <Row label={t('Jahresergebnis')} value={p.result} />
          <Row label={t('Eigenkapital')} value={p.equity} strong />
          {p.provisions !== '0.00' && (
            <Row label={<Term k="provision">{t('Rückstellungen')}</Term>} value={p.provisions} />
          )}
          <Row
            label={t('Verbindlichkeiten')}
            value={p.liabilities}
            note={t('{n} Eingangsrechnungen, am Stichtag nicht bezahlt', {
              n: p.liabilities_count,
            })}
          />
          {p.deferred !== '0.00' && (
            <Row label={t('Passive Rechnungsabgrenzung')} value={p.deferred} />
          )}
          <Row label={t('Summe Passiva')} value={p.total} strong />
        </tbody>
      </table>
    </div>
  )
}

function IncomeStatement({ d }: { d: BalanceSheet }) {
  const s = d.income_statement
  return (
    <div className="card card-wide" data-testid="income-statement">
      <h3>{t('Gewinn- und Verlustrechnung')}</h3>
      <h4>{t('Erträge')}</h4>
      <Lines rows={s.income} areas={d.tax_areas_enabled} label={t('Erträge')} />
      <h4>{t('Aufwendungen')}</h4>
      <Lines rows={s.expense} areas={d.tax_areas_enabled} label={t('Aufwendungen')} />
      <table className="table">
        <tbody>
          <Row label={t('Einnahmen')} value={s.income_total} />
          <Row label={t('Ausgaben')} value={`-${s.expense_total}`} />
          <Row label={t('Ergebnis laut Kassenbuch')} value={s.cash_result} strong />
          {s.corrections.map((c) => (
            <Row key={c.key} label={c.label} value={c.amount} />
          ))}
          <Row label={t('Jahresergebnis')} value={s.result} strong />
        </tbody>
      </table>
    </div>
  )
}

function Lines({ rows, areas, label }: { rows: StatementLine[]; areas: boolean; label: string }) {
  const search = useRowSearch(rows, (r) => `${r.name} ${r.account} ${r.area_label}`, label)
  const sorting = useRowSort(search.shown, {
    account: (r) => r.account,
    name: (r) => r.name,
    amount: (r) => Number(r.amount),
  })
  if (rows.length === 0) return <p className="muted small">{t('Keine Buchungen.')}</p>
  return (
    <>
      {search.field}
      <table className="table">
        <thead>
          <tr>
            {sorting.head('account', t('Sachkonto'))}
            {sorting.head('name', t('Kategorie'))}
            {areas && <th>{t('Bereich')}</th>}
            {sorting.head('amount', t('Betrag'), { className: 'num' })}
          </tr>
        </thead>
        <tbody>
          {sorting.rows.map((r) => (
            <tr key={r.id}>
              <td>{r.account || '–'}</td>
              <td>{r.name}</td>
              {areas && <td className="small">{r.area_label}</td>}
              <td className="num">{euro(r.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

function YearEndItems({
  d,
  canEdit,
  onChanged,
}: {
  d: BalanceSheet
  canEdit: boolean
  onChanged: () => void
}) {
  const org = useActiveOrg()
  const [kind, setKind] = useState<YearEndKind>('provision')
  const [text, setText] = useState('')
  const [amount, setAmount] = useState('')
  const [area, setArea] = useState('')
  const [error, setError] = useState<string | null>(null)
  const kinds = Object.fromEntries(d.item_kinds.map((k) => [k.value, k.label]))

  async function add(e: FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await financeApi.createYearEndItem(org.id, {
        year: d.year,
        kind,
        text: text.trim(),
        amount: parseAmount(amount),
        tax_area: area,
      })
      setText('')
      setAmount('')
      onChanged()
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  async function remove(id: number, name: string) {
    const ok = await confirmDialog({
      title: t('Abschlussposten entfernen?'),
      message: name,
      confirmLabel: t('Entfernen'),
      final: true,
    })
    if (!ok) return
    try {
      await financeApi.deleteYearEndItem(org.id, id)
      onChanged()
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <div className="card card-wide" data-testid="year-end-items">
      <h3>{t('Abschlussposten')}</h3>
      <p className="muted small">
        {t(
          'Rückstellung: Kosten dieses Jahres, die erst später bezahlt werden. Aktive Rechnungsabgrenzung: in diesem Jahr bezahlt, gehört aber zum nächsten. Passive Rechnungsabgrenzung: in diesem Jahr eingenommen, gehört aber zum nächsten. Jeder Posten gilt zum Jahresende und wird im Folgejahr aufgelöst.',
        )}
      </p>
      {d.items.length === 0 ? (
        <p className="muted small">{t('Keine Abschlussposten.')}</p>
      ) : (
        <ul className="plain-list">
          {d.items.map((i) => (
            <li key={i.id} className="item-row">
              <span>
                {kinds[i.kind] ?? i.kind}: {i.text}
              </span>
              <span>
                {euro(i.amount)}{' '}
                {canEdit && (
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => void remove(i.id, i.text)}
                  >
                    {t('Entfernen')}
                  </button>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
      {d.closed && <p className="muted small">{t('Das Geschäftsjahr ist abgeschlossen.')}</p>}
      {canEdit && (
        <form className="stack" onSubmit={(e) => void add(e)}>
          <div className="grid-4">
            <SelectField
              label={t('Art')}
              value={kind}
              onChange={(e) => setKind(e.target.value as YearEndKind)}
            >
              {d.item_kinds.map((k) => (
                <option key={k.value} value={k.value}>
                  {k.label}
                </option>
              ))}
            </SelectField>
            <Field
              label={t('Bezeichnung')}
              required
              maxLength={200}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Field
              label={t('Betrag')}
              inputMode="decimal"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            {d.tax_areas_enabled && (
              <SelectField
                label={t('Bereich')}
                value={area}
                onChange={(e) => setArea(e.target.value)}
              >
                <option value="">–</option>
                {d.tax_areas.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
              </SelectField>
            )}
          </div>
          <div className="actions">
            <button type="submit" className="button">
              {t('Posten hinzufügen')}
            </button>
          </div>
        </form>
      )}
      {error && <Alert kind="error">{error}</Alert>}
    </div>
  )
}
