// Strichliste für den Thekendienst: Mitglied suchen, Artikel antippen, eintragen. Für Tablets an
// der Theke gebaut: große Knöpfe, nach dem Eintragen ist das nächste Mitglied dran.
import { useEffect, useState } from 'react'
import { tabsApi } from '../../api/tabs.ts'
import type { TabEntry, TabMember, TabOverview } from '../../api/tabs.ts'
import { errorMessage, formatDate } from '../../components/forms.ts'
import { Alert, Field, SelectField } from '../../components/ui.tsx'
import { formatEuro } from '../../i18n/format.ts'
import { t } from '../../i18n/index.ts'

function isoToday() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function TallySheet({
  orgId,
  data,
  onChanged,
}: {
  orgId: number
  data: TabOverview
  onChanged: () => void
}) {
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<TabMember[]>([])
  const [member, setMember] = useState<TabMember | null>(null)
  const [cart, setCart] = useState<Record<number, number>>({})
  const [day, setDay] = useState(isoToday())
  const [event, setEvent] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [notice, setNotice] = useState('')
  const [recent, setRecent] = useState<TabEntry[]>([])
  const items = data.items.filter((i) => i.active)

  useEffect(() => {
    if (member || query.trim().length < 2) return
    let current = true
    const timer = window.setTimeout(() => {
      tabsApi
        .members(orgId, query)
        .then((res) => current && setFound(res.members))
        .catch(() => current && setFound([]))
    }, 250)
    return () => {
      current = false
      window.clearTimeout(timer)
    }
  }, [orgId, query, member])

  const [recentRound, setRecentRound] = useState(0)
  useEffect(() => {
    let current = true
    tabsApi
      .entries(orgId, null)
      .then((res) => current && setRecent(res.entries.slice(0, 15)))
      .catch(() => current && setRecent([]))
    return () => {
      current = false
    }
  }, [orgId, recentRound])

  const lines = Object.entries(cart)
    .filter(([, n]) => n > 0)
    .map(([id, n]) => ({ item: items.find((i) => i.id === Number(id))!, quantity: n }))
    .filter((l) => l.item)
  const sum = lines.reduce((s, l) => s + Number(l.item.price) * l.quantity, 0)

  function tap(id: number, delta: number) {
    setNotice('')
    setCart((c) => ({ ...c, [id]: Math.max(0, Math.min(50, (c[id] ?? 0) + delta)) }))
  }

  function choose(m: TabMember) {
    setMember(m)
    setQuery('')
    setFound([])
    setNotice('')
    setProblem('')
  }

  async function submit() {
    if (!member || lines.length === 0) return
    setBusy(true)
    setProblem('')
    try {
      const res = await tabsApi.add(orgId, {
        membership: member.id,
        lines: lines.map((l) => ({ item: l.item.id, quantity: l.quantity })),
        day,
        event: event ? Number(event) : null,
      })
      setNotice(
        t('Eingetragen für {name}. Offen: {sum}', {
          name: member.name,
          sum: formatEuro(Number(res.balance)),
        }),
      )
      setMember(null)
      setCart({})
      setRecentRound((n) => n + 1)
      onChanged()
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  async function cancel(entry: TabEntry) {
    setProblem('')
    try {
      await tabsApi.cancel(orgId, entry.id)
      setNotice(t('Strich zurückgenommen: {n} × {name}', { n: entry.quantity, name: entry.name }))
      setRecentRound((n) => n + 1)
      onChanged()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  if (items.length === 0) {
    return (
      <p className="muted">
        {t('Lege zuerst unter „Artikel“ an, was es gibt, z. B. Pils, Wasser oder Bratwurst.')}
      </p>
    )
  }

  return (
    <div className="stack">
      {notice && <Alert kind="success">{notice}</Alert>}
      <section className="card stack-sm">
        <h2>{t('Wer?')}</h2>
        {member ? (
          <div className="button-row">
            <strong>{member.name}</strong>
            <span className="muted">
              {t('offen: {sum}', { sum: formatEuro(Number(member.balance)) })}
            </span>
            <button type="button" className="button button-ghost" onClick={() => setMember(null)}>
              {t('Anderes Mitglied')}
            </button>
          </div>
        ) : (
          <>
            <Field
              label={t('Mitglied suchen')}
              type="search"
              autoComplete="off"
              hint={t('Name oder Mitgliedsnummer, ab zwei Zeichen')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query.trim().length >= 2 && found.length > 0 && (
              <ul className="plain-list tabs-found">
                {found.map((m) => (
                  <li key={m.id}>
                    <button type="button" className="button button-ghost" onClick={() => choose(m)}>
                      {m.name}
                      {m.number && <span className="muted small"> · {m.number}</span>}
                      <span className="muted small">
                        {' '}
                        · {t('offen: {sum}', { sum: formatEuro(Number(m.balance)) })}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>
      <section className="card stack-sm">
        <h2>{t('Was?')}</h2>
        <div className="tabs-items">
          {items.map((i) => (
            <div key={i.id} className="tabs-item">
              <button
                type="button"
                className="button button-secondary"
                onClick={() => tap(i.id, 1)}
              >
                <span>{i.name}</span>
                <span className="small">{formatEuro(Number(i.price))}</span>
              </button>
              {(cart[i.id] ?? 0) > 0 && (
                <span className="tabs-count">
                  <strong>{cart[i.id]} ×</strong>
                  <button
                    type="button"
                    className="button button-ghost"
                    aria-label={t('Einen weniger: {name}', { name: i.name })}
                    onClick={() => tap(i.id, -1)}
                  >
                    −
                  </button>
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="form-grid">
          <Field
            label={t('Tag')}
            type="date"
            max={isoToday()}
            value={day}
            onChange={(e) => setDay(e.target.value)}
          />
          {data.events.length > 0 && (
            <SelectField
              label={t('Fest oder Termin (optional)')}
              value={event}
              onChange={(e) => setEvent(e.target.value)}
            >
              <option value="">{t('keiner')}</option>
              {data.events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title} ({formatDate(ev.starts_at.slice(0, 10))})
                </option>
              ))}
            </SelectField>
          )}
        </div>
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button
            type="button"
            className="button button-primary"
            disabled={busy || !member || lines.length === 0}
            onClick={() => void submit()}
          >
            {lines.length > 0 ? t('Eintragen ({sum})', { sum: formatEuro(sum) }) : t('Eintragen')}
          </button>
          {lines.length > 0 && (
            <button type="button" className="button button-ghost" onClick={() => setCart({})}>
              {t('Leeren')}
            </button>
          )}
        </div>
        {!member && lines.length > 0 && (
          <p className="muted small">{t('Bitte noch das Mitglied wählen.')}</p>
        )}
      </section>
      {recent.length > 0 && (
        <section className="card stack-sm">
          <h2>{t('Zuletzt eingetragen')}</h2>
          <ul className="plain-list">
            {recent.map((e) => (
              <li key={e.id}>
                {formatDate(e.day)}: {e.member_name}, {e.quantity} × {e.name} (
                {formatEuro(Number(e.total))})
                {e.event_title && <span className="muted small"> · {e.event_title}</span>}{' '}
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => void cancel(e)}
                >
                  {t('Zurücknehmen')}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
