// Offene Verzehrkonten: je Mitglied Summe und Striche, Verlauf eines Kontos, Abrechnen per
// Rechnung bis zu einem Stichtag (braucht zusätzlich das Recht für Rechnungen).
import { useState } from 'react'
import { tabsApi } from '../../api/tabs.ts'
import type { TabAccount, TabEntry, TabOverview } from '../../api/tabs.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, Field, Loading } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'

function isoToday() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function TabAccounts({
  orgId,
  data,
  onChanged,
}: {
  orgId: number
  data: TabOverview
  onChanged: () => void
}) {
  const [open, setOpen] = useState<TabAccount | null>(null)
  const search = useRowSearch(data.accounts, (a) => `${a.name} ${a.number}`, t('Konten'))
  const sorting = useRowSort(search.shown, {
    name: (a) => a.name,
    total: (a) => Number(a.total),
    last: (a) => a.last,
  })
  return (
    <div className="stack">
      {data.can_settle && data.accounts.length > 0 && <Settle orgId={orgId} onDone={onChanged} />}
      <section className="card stack-sm">
        <h2>{t('Offene Konten')}</h2>
        {data.accounts.length === 0 ? (
          <EmptyList title={t('Gerade ist nichts offen.')} canAdd={false} />
        ) : (
          <>
            {search.field}
            <table className="table">
              <thead>
                <tr>
                  {sorting.head('name', t('Mitglied'))}
                  <th className="num">{t('Striche')}</th>
                  {sorting.head('last', t('Zuletzt'))}
                  {sorting.head('total', t('Offen'), { className: 'num' })}
                </tr>
              </thead>
              <tbody>
                {sorting.rows.map((a) => (
                  <tr key={a.membership}>
                    <td>
                      <button
                        type="button"
                        className="button button-ghost"
                        onClick={() => setOpen(open?.membership === a.membership ? null : a)}
                      >
                        {a.name}
                      </button>
                      {a.over_limit && <span className="badge"> {t('über der Obergrenze')}</span>}
                    </td>
                    <td className="num">{a.count}</td>
                    <td>{formatDate(a.last)}</td>
                    <td className="num">{formatEuro(Number(a.total))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </section>
      {open && (
        <AccountEntries
          key={open.membership}
          orgId={orgId}
          account={open}
          canEdit={data.can_edit}
          onChanged={onChanged}
        />
      )}
    </div>
  )
}

function AccountEntries({
  orgId,
  account,
  canEdit,
  onChanged,
}: {
  orgId: number
  account: TabAccount
  canEdit: boolean
  onChanged: () => void
}) {
  const [all, setAll] = useState(false)
  const [problem, setProblem] = useState('')
  const list = useLoad(
    () => tabsApi.entries(orgId, account.membership, all),
    [orgId, account.membership, all],
  )

  async function cancel(entry: TabEntry) {
    setProblem('')
    try {
      await tabsApi.cancel(orgId, entry.id)
      await list.reload()
      onChanged()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  const stateText = (e: TabEntry) =>
    e.state === 'cancelled'
      ? t('zurückgenommen')
      : e.state === 'billed'
        ? t('abgerechnet mit {nr}', { nr: e.invoice_number })
        : ''

  return (
    <section className="card stack-sm">
      <h2>{t('Konto von {name}', { name: account.name })}</h2>
      <Checkbox
        label={t('Auch abgerechnete und zurückgenommene Striche zeigen')}
        checked={all}
        onChange={setAll}
      />
      {problem && <Alert kind="error">{problem}</Alert>}
      {!list.data ? (
        <Loading />
      ) : (
        <ul className="plain-list">
          {list.data.entries.map((e) => (
            <li key={e.id} className={e.state === 'cancelled' ? 'muted' : undefined}>
              {formatDate(e.day)}: {e.quantity} × {e.name} ({formatEuro(Number(e.total))})
              {e.event_title && <span className="muted small"> · {e.event_title}</span>}
              {stateText(e) && <span className="muted small"> · {stateText(e)}</span>}
              {canEdit && e.state === 'open' && (
                <>
                  {' '}
                  <button
                    type="button"
                    className="button button-ghost"
                    onClick={() => void cancel(e)}
                  >
                    {t('Zurücknehmen')}
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function Settle({ orgId, onDone }: { orgId: number; onDone: () => void }) {
  const [until, setUntil] = useState(isoToday())
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [notice, setNotice] = useState('')

  async function run() {
    const yes = await confirmDialog({
      title: t('Verzehrkonten abrechnen?'),
      message: t(
        'Für jedes Mitglied mit offenen Strichen bis {day} entsteht eine festgeschriebene Rechnung. Mitglieder mit Lastschriftmandat sind im nächsten Lastschriftlauf dabei.',
        { day: formatDate(until) },
      ),
      confirmLabel: t('Abrechnen'),
      final: true,
    })
    if (!yes) return
    setBusy(true)
    setProblem('')
    setNotice('')
    try {
      const res = await tabsApi.settle(orgId, { until })
      const sum = res.invoices.reduce((s, i) => s + Number(i.total), 0)
      setNotice(
        t('{n} Rechnungen über zusammen {sum} erstellt.', {
          n: res.invoices.length,
          sum: formatEuro(sum),
        }),
      )
      onDone()
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="card stack-sm">
      <h2>{t('Abrechnen')}</h2>
      <p className="muted">
        {t(
          'Alle offenen Striche bis zum Stichtag gehen je Mitglied auf eine Rechnung, gleiche Artikel in einer Position. Die Rechnungen stehen danach unter Rechnungen.',
        )}
      </p>
      <div className="form-grid">
        <Field
          label={t('Stichtag')}
          type="date"
          max={isoToday()}
          value={until}
          onChange={(e) => setUntil(e.target.value)}
        />
      </div>
      {problem && <Alert kind="error">{problem}</Alert>}
      {notice && <Alert kind="success">{notice}</Alert>}
      <div className="button-row">
        <button
          type="button"
          className="button button-primary"
          disabled={busy}
          onClick={() => void run()}
        >
          {t('Rechnungen erstellen')}
        </button>
      </div>
    </section>
  )
}
