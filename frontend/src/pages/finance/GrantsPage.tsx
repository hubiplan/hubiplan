// Kasse: Zuschüsse und Fördermittel (Modul „Zuschüsse“). Ein Zuschuss hat Stand, Fristen und
// Beträge; Auszahlungen und Ausgaben sind Buchungen im Kassenbuch, die auf den Zuschuss zeigen.
// Daraus entsteht der zahlenmäßige Verwendungsnachweis (Excel).
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { euro } from '../../api/finance.ts'
import { grantApi } from '../../api/grants.ts'
import type { Grant } from '../../api/grants.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { Why } from '../../learning/Aids.tsx'
import { useActiveOrg } from '../../org/OrgContext.tsx'
import { GrantDialog } from './GrantDialog.tsx'

export function GrantsPage({ canEdit }: { canEdit: boolean }) {
  const org = useActiveOrg()
  const { data, error, reload } = useLoad(() => grantApi.list(org.id), [org.id])
  const [editing, setEditing] = useState<Grant | 'new' | null>(null)
  const [problem, setProblem] = useState('')
  const [params] = useSearchParams()
  const focus = Number(params.get('zuschuss')) || null

  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />

  async function remove(g: Grant) {
    const yes = await confirmDialog({
      title: t('Zuschuss löschen?'),
      message: t('„{name}“ wird gelöscht.', { name: g.name }),
      confirmLabel: t('Löschen'),
      danger: true,
      final: true,
    })
    if (!yes) return
    setProblem('')
    try {
      await grantApi.remove(org.id, g.id)
      await reload()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  return (
    <div className="card card-wide stack-sm">
      <div className="card-head">
        <h2>{t('Zuschüsse')}</h2>
        {canEdit && (
          <button
            type="button"
            className="button button-ghost push-right"
            onClick={() => setEditing('new')}
          >
            {t('Neuer Zuschuss')}
          </button>
        )}
      </div>
      <p className="muted small">
        {t(
          'Hier stehen Anträge auf Fördermittel, etwa von Stadt, Land, Sportbund oder Stiftung, mit Stand und Fristen. Ordne im Kassenbuch die Auszahlung des Geldgebers (Einnahme) und die bezahlten Rechnungen (Ausgaben) dem Zuschuss zu; daraus entsteht der Verwendungsnachweis.',
        )}
      </p>
      <Why k="grant_assign" />
      {problem && <Alert kind="error">{problem}</Alert>}
      {data.length === 0 ? (
        <EmptyList
          title={t('Noch keine Zuschüsse.')}
          canAdd={canEdit}
          action={{ label: t('Neuer Zuschuss'), onClick: () => setEditing('new') }}
        />
      ) : (
        data.map((g) => (
          <GrantCard
            key={g.id}
            grant={g}
            orgId={org.id}
            open={focus === g.id}
            canEdit={canEdit}
            onEdit={() => setEditing(g)}
            onRemove={() => void remove(g)}
          />
        ))
      )}
      {editing !== null && (
        <GrantDialog
          orgId={org.id}
          initial={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null)
            await reload()
          }}
        />
      )}
    </div>
  )
}

function deadlineText(g: Grant): string {
  if (!g.deadline) return ''
  const date = formatDate(g.deadline.date)
  if (g.deadline.kind === 'apply')
    return g.deadline.overdue
      ? t('Antragsfrist am {date} verstrichen', { date })
      : t('Antrag stellen bis {date}', { date })
  return g.deadline.overdue
    ? t('Verwendungsnachweis seit {date} überfällig', { date })
    : t('Verwendungsnachweis einreichen bis {date}', { date })
}

function GrantCard({
  grant: g,
  orgId,
  open: initiallyOpen,
  canEdit,
  onEdit,
  onRemove,
}: {
  grant: Grant
  orgId: number
  open: boolean
  canEdit: boolean
  onEdit: () => void
  onRemove: () => void
}) {
  const [open, setOpen] = useState(initiallyOpen)
  const rows: [string, string | null][] = [
    [t('Beantragt'), g.amount_requested],
    [t('Bewilligt'), g.amount_granted],
    [t('Eigenanteil'), g.own_share],
    [t('Ausgezahlt'), g.received],
    [t('Ausgegeben'), g.used],
    [t('Noch nicht verwendet'), g.unused],
    [t('Noch ausstehend'), g.outstanding],
  ]
  return (
    <section className="card stack-sm" id={`zuschuss-${g.id}`}>
      <div className="card-head">
        <h3>{g.name}</h3>
        <span className="badge push-right">{g.status_label}</span>
      </div>
      <p className="muted small">
        {g.funder}
        {g.file_number && ` · ${t('Aktenzeichen {nr}', { nr: g.file_number })}`}
        {(g.period_from || g.period_until) &&
          ` · ${t('Förderzeitraum {von} bis {bis}', {
            von: formatDate(g.period_from) || '…',
            bis: formatDate(g.period_until) || '…',
          })}`}
      </p>
      {g.deadline && <Alert kind={g.deadline.overdue ? 'error' : 'info'}>{deadlineText(g)}</Alert>}
      {g.purpose && <p>{g.purpose}</p>}
      <table className="table">
        <tbody>
          {rows
            .filter(([, value]) => value !== null)
            .map(([label, value]) => (
              <tr key={label}>
                <td>{label}</td>
                <td className="num">{euro(value)}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <div className="button-row">
        <button type="button" className="button button-ghost" onClick={() => setOpen(!open)}>
          {open ? t('Buchungen ausblenden') : t('Buchungen ({n})', { n: g.bookings })}
        </button>
        <a className="button button-ghost" href={grantApi.proofUrl(orgId, g.id)}>
          {t('Verwendungsnachweis (Excel)')}
        </a>
        {canEdit && (
          <button type="button" className="button button-ghost" onClick={onEdit}>
            {t('Bearbeiten')}
          </button>
        )}
        {canEdit && g.bookings === 0 && (
          <button type="button" className="button button-ghost" onClick={onRemove}>
            {t('Löschen')}
          </button>
        )}
      </div>
      {open && <GrantBookings orgId={orgId} grant={g} />}
    </section>
  )
}

function GrantBookings({ orgId, grant }: { orgId: number; grant: Grant }) {
  const { data, error } = useLoad(
    () => grantApi.bookings(orgId, grant.id),
    [orgId, grant.id, grant.bookings],
  )
  if (error) return <Alert kind="error">{error}</Alert>
  if (!data) return <Loading />
  if (data.length === 0)
    return (
      <p className="muted small">
        {t(
          'Noch keine Buchungen. Im Kassenbuch beim Erfassen oder Bearbeiten einer Buchung den Zuschuss auswählen.',
        )}
      </p>
    )
  return <GrantBookingsTable rows={data} />
}

type GrantBooking = Awaited<ReturnType<typeof grantApi.bookings>>[number]

function GrantBookingsTable({ rows }: { rows: GrantBooking[] }) {
  const search = useRowSearch(
    rows,
    (b) => `${b.display_number} ${b.text} ${b.counterparty ?? ''} ${b.kind_label}`,
    t('Buchungen'),
  )
  const sorting = useRowSort(search.shown, {
    date: (b) => b.date,
    amount: (b) => Number(b.kind === 'expense' ? `-${b.amount}` : b.amount),
  })
  return (
    <>
      {search.field}
      <table className="table">
        <thead>
          <tr>
            <th>{t('Nr.')}</th>
            {sorting.head('date', t('Datum'))}
            <th>{t('Art')}</th>
            <th>{t('Buchungstext')}</th>
            {sorting.head('amount', t('Betrag'), { className: 'num' })}
          </tr>
        </thead>
        <tbody>
          {sorting.rows.map((b) => (
            <tr key={b.id}>
              <td>{b.display_number}</td>
              <td>{formatDate(b.date)}</td>
              <td>{b.kind_label}</td>
              <td>
                {b.text}
                {b.counterparty && <span className="muted small"> · {b.counterparty}</span>}
              </td>
              <td className="num">{euro(b.kind === 'expense' ? `-${b.amount}` : b.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
