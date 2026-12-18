// Ein Spiel: Anpfiff, Treffpunkt und Ort, eigene Zu- oder Absage (auch für das eigene Kind),
// Antworten des Kaders mit Ampel und für Trainer und Verwaltung Nominierung, Aufstellung und
// Hinweis auf fehlende Spielberechtigung.
import { useState } from 'react'
import type {
  Match,
  MatchAnswer,
  MatchChoices,
  MatchSquadRow,
  SquadInput,
} from '../../api/teams.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { Modal } from '../../components/Modal.tsx'
import { errorMessage, formatDateTime, useLoad } from '../../components/forms.ts'
import { Alert, Field, LoadError, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { MatchForm } from './MatchForm.tsx'
import { MatchResult } from './MatchResult.tsx'
import { MatchVote } from './MatchVote.tsx'
import { choiceLabel, lightClass, lightLabel, type MatchActions } from './matchText.ts'

type SquadDraft = Record<number, Omit<SquadInput[number], 'membership'> & { on: boolean }>

function draftOf(match: Match): SquadDraft {
  const draft: SquadDraft = {}
  for (const row of match.squad) {
    draft[row.membership] = {
      on: true,
      status: row.status,
      starting: row.starting,
      number: row.number,
      position: row.position,
    }
  }
  return draft
}

export function MatchDetail({
  id,
  actions,
  choices,
  canManage,
  ownMembership,
  onClose,
}: {
  id: number
  actions: MatchActions
  choices: MatchChoices
  canManage: boolean
  ownMembership?: number
  onClose: () => void
}) {
  const loaded = useLoad(() => actions.get(id), [actions, id])
  const [match, setMatch] = useState<Match | null>(null)
  const [editing, setEditing] = useState(false)
  const [problem, setProblem] = useState('')
  // Frisch geladen: übernehmen (beim Rendern, nicht in einem Effekt)
  const [seen, setSeen] = useState<Match | null>(null)
  if (loaded.data && seen !== loaded.data) {
    setSeen(loaded.data)
    setMatch(loaded.data)
  }
  const manage = canManage || !!match?.can_manage

  async function run(step: () => Promise<Match>) {
    setProblem('')
    try {
      setMatch(await step())
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  async function remove() {
    if (!match) return
    const yes = await confirmDialog({
      title: t('Spiel löschen?'),
      message: t('„{name}“ wird mit Termin, Zusagen und Aufstellung gelöscht.', {
        name: match.title,
      }),
      confirmLabel: t('Löschen'),
      danger: true,
      final: true,
    })
    if (!yes) return
    try {
      await actions.remove(match.id)
      onClose()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  return (
    <Modal title={match?.title ?? t('Spiel')} onClose={onClose}>
      {loaded.error && <LoadError message={loaded.error} onRetry={loaded.reload} />}
      {!match && !loaded.error && <Loading small />}
      {match && (
        <div className="stack-sm">
          <MatchFacts match={match} choices={choices} />
          <MatchResult
            match={match}
            manage={manage}
            onSave={(data) => run(() => actions.result(match.id, data))}
          />
          <MatchVote
            match={match}
            onVote={
              actions.vote ? (player) => run(() => actions.vote!(match.id, player)) : undefined
            }
          />
          {ownMembership !== undefined && match.my_reply !== undefined && (
            <OwnReply
              match={match}
              onReply={(answer, note) => run(() => actions.reply(match.id, { answer, note }))}
            />
          )}
          <Replies
            match={match}
            choices={choices}
            manage={manage}
            onSet={(membership, answer) =>
              run(() => actions.reply(match.id, { answer, membership }))
            }
          />
          {(manage || match.squad.length > 0) && (
            <Squad
              match={match}
              choices={choices}
              manage={manage}
              onSave={(rows) => run(() => actions.squad(match.id, rows))}
              onPublish={() => run(() => actions.publish(match.id))}
            />
          )}
          {problem && <Alert kind="error">{problem}</Alert>}
          {manage && (
            <div className="button-row">
              <button
                type="button"
                className="button button-ghost"
                onClick={() => setEditing(true)}
              >
                {t('Bearbeiten')}
              </button>
              <button type="button" className="button button-ghost" onClick={() => void remove()}>
                {t('Löschen')}
              </button>
            </div>
          )}
        </div>
      )}
      {editing && match && (
        <MatchForm
          match={match}
          choices={choices}
          onClose={() => setEditing(false)}
          onSave={async (data) => {
            setMatch(await actions.update(match.id, data))
            setEditing(false)
          }}
        />
      )}
    </Modal>
  )
}

function MatchFacts({ match, choices }: { match: Match; choices: MatchChoices }) {
  const facts = [
    choiceLabel(choices.venues, match.venue),
    choiceLabel(choices.kinds, match.kind),
    match.number ? t('Spiel {nr}', { nr: match.number }) : '',
  ].filter(Boolean)
  return (
    <div className="stack-sm">
      <p>
        <strong>{formatDateTime(match.starts_at)}</strong>
        {match.status !== 'scheduled' && (
          <span className="badge">{choiceLabel(choices.statuses, match.status)}</span>
        )}
      </p>
      <p className="muted">{facts.join(' · ')}</p>
      {(match.location || match.address) && (
        <p>{[match.location, match.address].filter(Boolean).join(', ')}</p>
      )}
      {match.meeting_at && (
        <p>
          {t('Treffpunkt {zeit} Uhr', { zeit: match.meeting_at })}
          {match.meeting_point && ` · ${match.meeting_point}`}
        </p>
      )}
      {match.note && <p className="muted">{match.note}</p>}
      {match.booking && (
        <p className={match.booking.state === 'pending' ? 'small' : 'muted small'}>
          {match.booking.state === 'booked'
            ? t('{anlage} ist für das Spiel gebucht.', { anlage: match.booking.item })
            : match.booking.state === 'pending'
              ? t('{anlage}: Buchung noch nicht bestätigt, bitte in der Belegung klären.', {
                  anlage: match.booking.item,
                })
              : t('{anlage}: Buchung storniert.', { anlage: match.booking.item })}
        </p>
      )}
      {match.from_feed && (
        <p className="muted small">
          {t('Aus dem Spielplan des Verbands: Anpfiff, Ort und Absage kommen von dort.')}
        </p>
      )}
      {(match.changes ?? []).length > 0 && (
        <details>
          <summary>{t('Änderungen durch den Verband')}</summary>
          <ul className="plain-list">
            {(match.changes ?? []).map((c, i) => (
              <li key={i}>
                {formatDateTime(c.at)}: {c.label}
                {(c.before || c.after) && ` (${[c.before, c.after].filter(Boolean).join(' → ')})`}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}

function OwnReply({
  match,
  onReply,
}: {
  match: Match
  onReply: (answer: MatchAnswer | '', note: string) => Promise<void>
}) {
  const [note, setNote] = useState(match.my_reply?.note ?? '')
  const [busy, setBusy] = useState(false)
  const current = match.my_reply?.answer ?? ''
  if (!match.open) {
    return current ? null : (
      <p className="muted">{t('Für dieses Spiel gibt es keine Antwort mehr.')}</p>
    )
  }
  const send = async (answer: MatchAnswer | '') => {
    setBusy(true)
    try {
      await onReply(answer, note.trim())
    } finally {
      setBusy(false)
    }
  }
  const options: { value: MatchAnswer; label: string }[] = [
    { value: 'yes', label: t('Zusage') },
    { value: 'maybe', label: t('Vielleicht') },
    { value: 'no', label: t('Absage') },
  ]
  return (
    <div className="stack-sm">
      <h3>{t('Zu- oder Absage')}</h3>
      <Field
        label={t('Bemerkung (freiwillig)')}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={200}
        placeholder={t('z. B. komme später')}
      />
      <div className="button-row" role="group" aria-label={t('Zu- oder Absage')}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className={current === o.value ? 'button button-primary' : 'button button-ghost'}
            aria-pressed={current === o.value}
            disabled={busy}
            onClick={() => void send(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Replies({
  match,
  choices,
  manage,
  onSet,
}: {
  match: Match
  choices: MatchChoices
  manage: boolean
  onSet: (membership: number, answer: MatchAnswer | '') => Promise<void>
}) {
  const s = match.summary
  return (
    <div className="stack-sm">
      <h3>{t('Zu- und Absagen')}</h3>
      <p>
        {t('{yes} zugesagt, {maybe} vielleicht, {no} abgesagt, {open} offen', {
          yes: s.yes,
          maybe: s.maybe,
          no: s.no,
          open: s.open,
        })}
        {s.light && (
          <span className={lightClass(s.light)}>
            {lightLabel(s.light)}
            {s.min_players !== null && ` (${t('mindestens {n}', { n: s.min_players })})`}
          </span>
        )}
      </p>
      <ul className="plain-list">
        {match.replies.map((r) => (
          <li key={r.membership}>
            {r.name}
            {' · '}
            {manage && match.open ? (
              <select
                aria-label={t('Antwort von {name}', { name: r.name })}
                value={r.answer}
                onChange={(e) => void onSet(r.membership, e.target.value as MatchAnswer | '')}
              >
                <option value="">{t('offen')}</option>
                {choices.answers.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            ) : (
              <span className={r.answer ? '' : 'muted'}>
                {r.answer ? choiceLabel(choices.answers, r.answer) : t('offen')}
              </span>
            )}
            {r.note && <span className="muted small"> · {r.note}</span>}
            {r.by === 'guardian' && (
              <span className="muted small"> · {t('von Erziehungsberechtigten')}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Squad({
  match,
  choices,
  manage,
  onSave,
  onPublish,
}: {
  match: Match
  choices: MatchChoices
  manage: boolean
  onSave: (rows: SquadInput) => Promise<void>
  onPublish: () => Promise<void>
}) {
  const [draft, setDraft] = useState<SquadDraft>(() => draftOf(match))
  const [seen, setSeen] = useState(match)
  if (seen !== match) {
    setSeen(match)
    setDraft(draftOf(match))
  }
  const missing = new Set(match.pass_missing ?? [])
  const players = match.replies.filter((r) => r.role === 'player')

  if (!manage) {
    return (
      <div className="stack-sm">
        <h3>{t('Aufstellung')}</h3>
        <SquadList rows={match.squad} choices={choices} />
      </div>
    )
  }

  const set = (membership: number, patch: Partial<SquadDraft[number]>) =>
    setDraft((d) => ({
      ...d,
      [membership]: {
        ...(d[membership] ?? {
          on: false,
          status: 'nominated',
          starting: false,
          number: '',
          position: '',
        }),
        ...patch,
      },
    }))

  const rows: SquadInput = Object.entries(draft)
    .filter(([, v]) => v.on)
    .map(([membership, v]) => ({
      membership: Number(membership),
      status: v.status,
      starting: v.status === 'nominated' && v.starting,
      number: v.number,
      position: v.position,
    }))

  return (
    <div className="stack-sm">
      <h3>{t('Nominierung und Aufstellung')}</h3>
      {match.squad_sent_at && (
        <p className="muted small">
          {t('Bekanntgegeben am {datum}', { datum: formatDateTime(match.squad_sent_at) })}
        </p>
      )}
      <ul className="plain-list">
        {players.map((p) => {
          const row = draft[p.membership]
          return (
            <li key={p.membership} className="stack-xs">
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={!!row?.on}
                  onChange={(e) => set(p.membership, { on: e.target.checked })}
                />
                <span>
                  {p.name}
                  {p.answer && (
                    <span className="muted small">
                      {' · '}
                      {choiceLabel(choices.answers, p.answer)}
                    </span>
                  )}
                  {missing.has(p.membership) && (
                    <span className="badge badge-warn">{t('ohne Spielberechtigung')}</span>
                  )}
                </span>
              </label>
              {row?.on && (
                <span className="button-row">
                  <select
                    aria-label={t('Nominierung von {name}', { name: p.name })}
                    value={row.status}
                    onChange={(e) =>
                      set(p.membership, { status: e.target.value as MatchSquadRow['status'] })
                    }
                  >
                    {choices.squad_statuses.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  {row.status === 'nominated' && (
                    <label className="checkbox">
                      <input
                        type="checkbox"
                        checked={row.starting}
                        onChange={(e) => set(p.membership, { starting: e.target.checked })}
                      />
                      <span>{t('Startaufstellung')}</span>
                    </label>
                  )}
                  <input
                    aria-label={t('Rückennummer von {name}', { name: p.name })}
                    value={row.number}
                    maxLength={3}
                    size={3}
                    inputMode="numeric"
                    placeholder={t('Nr.')}
                    onChange={(e) => set(p.membership, { number: e.target.value })}
                  />
                  <input
                    aria-label={t('Position von {name}', { name: p.name })}
                    value={row.position}
                    maxLength={40}
                    placeholder={t('Position')}
                    onChange={(e) => set(p.membership, { position: e.target.value })}
                  />
                </span>
              )}
            </li>
          )
        })}
      </ul>
      <div className="button-row">
        <button type="button" className="button button-primary" onClick={() => void onSave(rows)}>
          {t('Aufstellung übernehmen')}
        </button>
        {match.squad.length > 0 && (
          <button type="button" className="button button-ghost" onClick={() => void onPublish()}>
            {t('Aufstellung bekanntgeben')}
          </button>
        )}
      </div>
    </div>
  )
}

function SquadList({ rows, choices }: { rows: MatchSquadRow[]; choices: MatchChoices }) {
  if (rows.length === 0) return <p className="muted">{t('Noch nicht bekanntgegeben.')}</p>
  return (
    <ul className="plain-list">
      {rows.map((r) => (
        <li key={r.membership}>
          {r.number && <span className="muted">{r.number} </span>}
          {r.name}
          <span className="muted small">
            {' · '}
            {choiceLabel(choices.squad_statuses, r.status)}
            {r.starting && ` · ${t('Startaufstellung')}`}
            {r.position && ` · ${r.position}`}
          </span>
        </li>
      ))}
    </ul>
  )
}
