// Zehner- und Punktekarten in der Verwaltung des Vereins (docs/training.md): Übersicht,
// Karten verkaufen, Kartenarten pflegen, Verlauf einer Karte mit Stempeln.
import { useState, type FormEvent } from 'react'
import type { PickedMember } from '../../api/members.ts'
import { punchCardApi } from '../../api/punchcards.ts'
import type { CardPayment, PunchCard, PunchCardData } from '../../api/punchcards.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { MemberPicker } from '../../components/MemberPicker.tsx'
import { Modal } from '../../components/Modal.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, Checkbox, Field, LoadError, Loading, SelectField } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'
import { Why } from '../../learning/Aids.tsx'
import { CardTypes } from './PunchCardTypes.tsx'

export function PunchCards({ orgId }: { orgId: number }) {
  const [all, setAll] = useState(false)
  const { data, error, reload } = useLoad(() => punchCardApi.list(orgId, all), [orgId, all])
  const [open, setOpen] = useState<number | null>(null)
  if (error) return <LoadError message={error} onRetry={reload} />
  if (!data) return <Loading />
  return (
    <div className="stack">
      <Overview data={data} />
      {data.can_edit && data.types.some((ct) => ct.active) && (
        <SellCard
          orgId={orgId}
          data={data}
          onSold={(card) => {
            void reload()
            setOpen(card.id)
          }}
        />
      )}
      <CardList data={data} all={all} onAll={setAll} onOpen={(id) => setOpen(id)} />
      <CardTypes orgId={orgId} data={data} onChanged={() => void reload()} />
      {open !== null && (
        <CardDialog
          orgId={orgId}
          id={open}
          canEdit={data.can_edit}
          onClose={() => {
            setOpen(null)
            void reload()
          }}
        />
      )}
    </div>
  )
}

function Overview({ data }: { data: PunchCardData }) {
  const o = data.overview
  return (
    <section className="card stack-sm">
      <h2>{t('Übersicht')}</h2>
      <p>
        {t('{n} gültige Karten mit {units} offenen Einheiten im Wert von {value}.', {
          n: o.active,
          units: o.open_units,
          value: formatEuro(Number(o.open_value)),
        })}
      </p>
      {o.expiring.length > 0 && (
        <>
          <h3>{t('Laufen in den nächsten 30 Tagen ab')}</h3>
          <ul className="plain-list">
            {o.expiring.map((c) => (
              <li key={c.id}>
                {c.member_name}: {c.type_name},{' '}
                {t('noch {n} bis {date}', {
                  n: c.remaining,
                  date: formatDate(c.valid_until ?? ''),
                })}
              </li>
            ))}
          </ul>
        </>
      )}
      {o.revenue.length > 0 && (
        <>
          <h3>{t('Verkauft im Jahr {year}', { year: o.year })}</h3>
          <ul className="plain-list">
            {o.revenue.map((r) => (
              <li key={r.type}>
                {r.name}: {t('{n} Karten', { n: r.count })}, {formatEuro(Number(r.total))}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

function SellCard({
  orgId,
  data,
  onSold,
}: {
  orgId: number
  data: PunchCardData
  onSold: (card: PunchCard) => void
}) {
  const types = data.types.filter((ct) => ct.active)
  const payments: { value: CardPayment; label: string }[] = [
    ...(data.can_invoice ? [{ value: 'invoice' as const, label: t('per Rechnung') }] : []),
    ...(data.can_cash ? [{ value: 'cash' as const, label: t('bar in die Kasse') }] : []),
    { value: 'free', label: t('ohne Bezahlung') },
  ]
  const [type, setType] = useState(String(types[0]?.id ?? ''))
  const [member, setMember] = useState<PickedMember | null>(null)
  const [payment, setPayment] = useState<CardPayment>(payments[0].value)
  const [account, setAccount] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!member) return
    setBusy(true)
    setProblem('')
    try {
      const card = await punchCardApi.sell(orgId, {
        type: Number(type),
        membership: member.id,
        payment,
        account: payment === 'cash' && account ? Number(account) : null,
        note,
      })
      setMember(null)
      setNote('')
      onSold(card)
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="card stack-sm">
      <h2>{t('Karte verkaufen')}</h2>
      <Why k="punchcard_income" />
      <form className="stack-sm" onSubmit={(e) => void submit(e)}>
        <SelectField label={t('Kartenart')} value={type} onChange={(e) => setType(e.target.value)}>
          {types.map((ct) => (
            <option key={ct.id} value={ct.id}>
              {ct.name} ({formatEuro(Number(ct.price))})
            </option>
          ))}
        </SelectField>
        <MemberPicker orgId={orgId} value={member} onChange={setMember} label={t('Mitglied')} />
        <SelectField
          label={t('Bezahlung')}
          value={payment}
          onChange={(e) => setPayment(e.target.value as CardPayment)}
        >
          {payments.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </SelectField>
        {payment === 'cash' && (
          <SelectField
            label={t('Kasse')}
            value={account}
            onChange={(e) => setAccount(e.target.value)}
          >
            <option value="">{t('Bitte wählen')}</option>
            {data.accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </SelectField>
        )}
        <Field
          label={t('Notiz (optional)')}
          maxLength={200}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={busy || !member}>
            {t('Verkaufen')}
          </button>
        </div>
      </form>
    </section>
  )
}

function CardList({
  data,
  all,
  onAll,
  onOpen,
}: {
  data: PunchCardData
  all: boolean
  onAll: (v: boolean) => void
  onOpen: (id: number) => void
}) {
  const search = useRowSearch(
    data.cards,
    (c) => [c.member_name, c.type_name, c.state_label].join(' '),
    t('Karten'),
  )
  const sort = useRowSort(search.shown, {
    member: (c) => c.member_name,
    type: (c) => c.type_name,
    remaining: (c) => c.remaining,
    until: (c) => c.valid_until ?? '9999',
  })
  return (
    <section className="card stack-sm">
      <h2>{t('Karten')}</h2>
      <Checkbox
        label={t('Auch aufgebrauchte und abgelaufene Karten zeigen')}
        checked={all}
        onChange={onAll}
      />
      {data.cards.length === 0 ? (
        <EmptyList title={t('Noch keine gültigen Karten.')} canAdd={false} />
      ) : (
        <>
          {search.field}
          <table className="table">
            <thead>
              <tr>
                {sort.head('member', t('Mitglied'))}
                {sort.head('type', t('Kartenart'))}
                {sort.head('remaining', t('Übrig'), { className: 'num' })}
                {sort.head('until', t('Gültig bis'))}
                <th scope="col">{t('Stand')}</th>
              </tr>
            </thead>
            <tbody>
              {sort.rows.map((c) => (
                <tr key={c.id}>
                  <td>
                    <button type="button" className="link-button" onClick={() => onOpen(c.id)}>
                      {c.member_name}
                    </button>
                  </td>
                  <td>{c.type_name}</td>
                  <td className="num">
                    {c.remaining} / {c.units}
                  </td>
                  <td>{c.valid_until ? formatDate(c.valid_until) : t('ohne Ablauf')}</td>
                  <td>{c.state_label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  )
}

function CardDialog({
  orgId,
  id,
  canEdit,
  onClose,
}: {
  orgId: number
  id: number
  canEdit: boolean
  onClose: () => void
}) {
  const { data, error, reload, setData } = useLoad(() => punchCardApi.card(orgId, id), [orgId, id])
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')

  async function run(action: () => Promise<PunchCard>) {
    setBusy(true)
    setProblem('')
    try {
      setData(await action())
      setNote('')
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={data ? data.type_name : t('Karte')} onClose={onClose} guard={false}>
      {error ? (
        <LoadError message={error} onRetry={reload} />
      ) : !data ? (
        <Loading />
      ) : (
        <div className="stack">
          <p>
            {data.member_name} · {data.scope_label} ·{' '}
            {t('{used} von {units} Einheiten genutzt', { used: data.used, units: data.units })}
          </p>
          <p className="muted small">
            {t('Verkauft am {date}', { date: formatDate(data.sold_on) })} · {data.payment_label}
            {data.invoice_number ? ` ${data.invoice_number}` : ''} ·{' '}
            {data.valid_until
              ? t('gültig bis {date}', { date: formatDate(data.valid_until) })
              : t('ohne Ablauf')}
          </p>
          {canEdit && data.state === 'active' && (
            <div className="button-row">
              <Field
                label={t('Notiz zum Stempel (optional)')}
                maxLength={200}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <button
                type="button"
                className="button button-secondary"
                disabled={busy}
                onClick={() => void run(() => punchCardApi.stamp(orgId, id, { note }))}
              >
                {t('Von Hand stempeln')}
              </button>
            </div>
          )}
          {problem && <Alert kind="error">{problem}</Alert>}
          <h3>{t('Verlauf')}</h3>
          {(data.stamps ?? []).length === 0 ? (
            <p className="muted">{t('Noch keine Stempel.')}</p>
          ) : (
            <ul className="plain-list">
              {(data.stamps ?? []).map((s) => (
                <li key={s.id} className={s.cancelled ? 'muted' : undefined}>
                  {formatDate(s.date)}: {s.session_title || s.source_label}
                  {s.note && ` · ${s.note}`}
                  {s.cancelled && ` · ${t('zurückgenommen')}`}
                  {canEdit && !s.cancelled && (
                    <button
                      type="button"
                      className="button button-ghost"
                      disabled={busy}
                      onClick={() => void run(() => punchCardApi.cancelStamp(orgId, s.id))}
                    >
                      {t('Zurücknehmen')}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Modal>
  )
}
