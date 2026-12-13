// Verfügbarkeitsabfragen einer Mannschaft: Trainer fragen mehrere Termine ab, der Kader antwortet
// je Termin mit „kann“, „vielleicht“ oder „kann nicht“. Aus einem Termin wird ein Spiel; die
// Antworten werden dabei zu Zu- und Absagen. Gemeinsam für Verwaltung und Mitgliederbereich.
import { useState, type FormEvent } from 'react'
import type {
  Choice,
  Match,
  MatchAnswer,
  MatchChoices,
  MatchInput,
  Poll,
  PollAnswersInput,
  PollInput,
  PollList,
} from '../../api/teams.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { Modal } from '../../components/Modal.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDateTime, useLoad } from '../../components/forms.ts'
import { Alert, Field, LoadError, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { MatchForm } from './MatchForm.tsx'
import { choiceLabel } from './matchText.ts'

export interface PollActions {
  list: (all: boolean) => Promise<PollList>
  create: (data: PollInput) => Promise<Poll>
  update: (id: number, data: PollInput) => Promise<Poll>
  remove: (id: number) => Promise<unknown>
  answer: (id: number, data: PollAnswersInput) => Promise<Poll>
  remind: (id: number) => Promise<Poll>
  match: (id: number, data: MatchInput & { option: number }) => Promise<Match>
}

const ANSWERS: MatchAnswer[] = ['yes', 'maybe', 'no']

function optionText(o: Poll['options'][number]): string {
  return o.label ? `${formatDateTime(o.starts_at)} · ${o.label}` : formatDateTime(o.starts_at)
}

export function TeamPolls({
  actions,
  canManage,
  matchChoices,
  answering,
  onMatchCreated,
  reloadKey = 0,
}: {
  actions: PollActions
  /** Verwaltung mit Bearbeitungsrecht oder Trainer der Mannschaft */
  canManage: boolean
  /** Auswahllisten für „Spiel anlegen“ */
  matchChoices?: MatchChoices
  /** Mitgliederbereich: selbst (oder für das Kind) antworten */
  answering: boolean
  onMatchCreated?: () => void
  reloadKey?: number
}) {
  const [all, setAll] = useState(false)
  const [creating, setCreating] = useState(false)
  const list = useLoad(() => actions.list(all), [actions, all, reloadKey])
  if (list.error) return <LoadError message={list.error} onRetry={list.reload} />
  if (!list.data) return <Loading small />
  const polls = list.data.polls
  const answers = list.data.availability_answers

  return (
    <div className="stack-sm">
      {polls.length === 0 ? (
        <EmptyList title={t('Keine laufende Verfügbarkeitsabfrage.')} canAdd={false} />
      ) : (
        polls.map((p) => (
          <PollCard
            key={p.id}
            poll={p}
            choices={answers}
            actions={actions}
            canManage={canManage || !!p.can_manage}
            answering={answering}
            matchChoices={matchChoices ?? list.data ?? undefined}
            onChanged={() => void list.reload()}
            onMatchCreated={onMatchCreated}
          />
        ))
      )}
      {canManage && (
        <div className="button-row">
          <button type="button" className="button button-primary" onClick={() => setCreating(true)}>
            {t('Verfügbarkeit abfragen')}
          </button>
          <button type="button" className="button button-ghost" onClick={() => setAll((a) => !a)}>
            {all ? t('Nur laufende Abfragen') : t('Auch abgeschlossene Abfragen')}
          </button>
        </div>
      )}
      {creating && (
        <PollForm
          onClose={() => setCreating(false)}
          onSave={async (data) => {
            await actions.create(data)
            setCreating(false)
            await list.reload()
          }}
        />
      )}
    </div>
  )
}

function PollCard({
  poll,
  choices,
  actions,
  canManage,
  answering,
  matchChoices,
  onChanged,
  onMatchCreated,
}: {
  poll: Poll
  choices: Choice[]
  actions: PollActions
  canManage: boolean
  answering: boolean
  matchChoices?: MatchChoices
  onChanged: () => void
  onMatchCreated?: () => void
}) {
  const [current, setCurrent] = useState(poll)
  const [problem, setProblem] = useState('')
  const [editing, setEditing] = useState(false)
  const [matchFor, setMatchFor] = useState<Poll['options'][number] | null>(null)
  const [done, setDone] = useState('')

  async function run(step: () => Promise<Poll>, message = '') {
    setProblem('')
    setDone('')
    try {
      setCurrent(await step())
      setDone(message)
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  async function remove() {
    const yes = await confirmDialog({
      title: t('Abfrage löschen?'),
      message: t('„{name}“ wird mit allen Antworten gelöscht.', { name: current.title }),
      confirmLabel: t('Löschen'),
      danger: true,
      final: true,
    })
    if (!yes) return
    try {
      await actions.remove(current.id)
      onChanged()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  const mine = current.my_answers ?? {}
  return (
    <article className="card stack-sm">
      <h4>{current.title}</h4>
      {current.note && <p>{current.note}</p>}
      <p className="muted small">
        {[
          current.deadline
            ? t('Antworten bis {datum}', { datum: formatDateTime(current.deadline) })
            : '',
          current.closed ? t('abgeschlossen') : '',
          canManage
            ? t('{n} von {gesamt} Spielern ohne Antwort', {
                n: current.unanswered,
                gesamt: current.players,
              })
            : '',
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
      <ul className="plain-list stack-sm">
        {current.options.map((o) => (
          <li key={o.id} className="stack-xs">
            <div>
              <strong>{optionText(o)}</strong>{' '}
              <span className="muted small">
                {t('{ja} können, {vielleicht} vielleicht, {nein} können nicht', {
                  ja: o.yes,
                  vielleicht: o.maybe,
                  nein: o.no,
                })}
              </span>
            </div>
            {answering && current.open && (
              <div className="segmented" role="group" aria-label={optionText(o)}>
                {ANSWERS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    className="button button-ghost"
                    aria-pressed={mine[String(o.id)] === a}
                    onClick={() =>
                      void run(() =>
                        actions.answer(current.id, {
                          answers: { [String(o.id)]: mine[String(o.id)] === a ? '' : a },
                        }),
                      )
                    }
                  >
                    {choiceLabel(choices, a)}
                  </button>
                ))}
              </div>
            )}
            {canManage && !current.match && matchChoices && (
              <div>
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => setMatchFor(o)}
                >
                  {t('Spiel zu diesem Termin anlegen')}
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
      {current.match && <p className="muted small">{t('Zu dieser Abfrage gibt es ein Spiel.')}</p>}
      {canManage && current.members && (
        <details>
          <summary>{t('Antworten im Einzelnen')}</summary>
          <AnswerTable
            poll={current}
            choices={choices}
            onSet={(membership, option, answer) =>
              void run(() =>
                actions.answer(current.id, { membership, answers: { [option]: answer } }),
              )
            }
          />
        </details>
      )}
      {problem && <Alert kind="error">{problem}</Alert>}
      {done && <Alert kind="success">{done}</Alert>}
      {canManage && (
        <div className="button-row">
          {current.can_remind && (
            <button
              type="button"
              className="button button-ghost"
              onClick={() =>
                void run(() => actions.remind(current.id), t('Erinnerung ist unterwegs.'))
              }
            >
              {t('Erinnern')}
            </button>
          )}
          <button type="button" className="button button-ghost" onClick={() => setEditing(true)}>
            {t('Bearbeiten')}
          </button>
          <button
            type="button"
            className="button button-ghost"
            onClick={() =>
              void run(() =>
                actions.update(current.id, { closed: !current.closed, version: current.version }),
              )
            }
          >
            {current.closed ? t('Wieder öffnen') : t('Abschließen')}
          </button>
          <button type="button" className="button button-ghost" onClick={() => void remove()}>
            {t('Löschen')}
          </button>
        </div>
      )}
      {editing && (
        <PollForm
          poll={current}
          onClose={() => setEditing(false)}
          onSave={async (data) => {
            setCurrent(await actions.update(current.id, { ...data, version: current.version }))
            setEditing(false)
          }}
        />
      )}
      {matchFor && matchChoices && (
        <MatchForm
          choices={matchChoices}
          fixedStart={matchFor.starts_at}
          onClose={() => setMatchFor(null)}
          onSave={async (data) => {
            await actions.match(current.id, { ...data, option: matchFor.id })
            setMatchFor(null)
            onChanged()
            onMatchCreated?.()
          }}
        />
      )}
    </article>
  )
}

function AnswerTable({
  poll,
  choices,
  onSet,
}: {
  poll: Poll
  choices: Choice[]
  onSet: (membership: number, option: string, answer: '' | MatchAnswer) => void
}) {
  const search = useRowSearch(poll.members ?? [], (m) => `${m.name} ${m.role}`, t('Antworten'))
  const sorting = useRowSort(search.shown, {
    name: (m) => m.name,
    yes: (m) => Object.values(m.answers).filter((a) => a.answer === 'yes').length,
  })
  return (
    <div className="table-scroll">
      {search.field}
      <table className="table">
        <thead>
          <tr>
            {sorting.head('name', t('Name'))}
            {poll.options.map((o) => (
              <th key={o.id} scope="col">
                {optionText(o)}
              </th>
            ))}
            {sorting.head('yes', t('Kann'), { className: 'num' })}
          </tr>
        </thead>
        <tbody>
          {sorting.rows.map((m) => (
            <tr key={m.membership}>
              <td>{m.name}</td>
              {poll.options.map((o) => {
                const value = m.answers[String(o.id)]?.answer ?? ''
                return (
                  <td key={o.id}>
                    {poll.open ? (
                      <select
                        aria-label={`${m.name}: ${optionText(o)}`}
                        value={value}
                        onChange={(e) =>
                          onSet(m.membership, String(o.id), e.target.value as '' | MatchAnswer)
                        }
                      >
                        <option value="">{t('offen')}</option>
                        {choices.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      choiceLabel(choices, value) || t('offen')
                    )}
                  </td>
                )
              })}
              <td className="num">
                {Object.values(m.answers).filter((a) => a.answer === 'yes').length}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface OptionDraft {
  id?: number
  starts_at: string
  label: string
}

function PollForm({
  poll,
  onClose,
  onSave,
}: {
  poll?: Poll
  onClose: () => void
  onSave: (data: PollInput) => Promise<void>
}) {
  const [title, setTitle] = useState(poll?.title ?? '')
  const [note, setNote] = useState(poll?.note ?? '')
  const [deadline, setDeadline] = useState(poll?.deadline ? poll.deadline.slice(0, 16) : '')
  const [options, setOptions] = useState<OptionDraft[]>(
    poll
      ? poll.options.map((o) => ({ id: o.id, starts_at: o.starts_at.slice(0, 16), label: o.label }))
      : [
          { starts_at: '', label: '' },
          { starts_at: '', label: '' },
        ],
  )
  const [problem, setProblem] = useState('')
  const [busy, setBusy] = useState(false)

  function setOption(index: number, change: Partial<OptionDraft>) {
    setOptions((rows) => rows.map((r, i) => (i === index ? { ...r, ...change } : r)))
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    try {
      await onSave({
        title,
        note,
        deadline: deadline || null,
        options: options
          .filter((o) => o.starts_at)
          .map((o) => ({ ...(o.id ? { id: o.id } : {}), starts_at: o.starts_at, label: o.label })),
      })
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={poll ? poll.title : t('Verfügbarkeit abfragen')} onClose={onClose}>
      <form onSubmit={submit} className="stack-sm">
        {!poll && (
          <p className="muted">
            {t(
              'Der Kader bekommt die Abfrage per App oder Mail und antwortet je Termin. Aus einem Termin legst du danach das Spiel an.',
            )}
          </p>
        )}
        <Field
          label={t('Titel')}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          placeholder={t('z. B. Hallenturnier im Januar')}
          required
        />
        <Field
          label={t('Hinweis')}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={500}
        />
        <Field
          label={t('Antworten bis')}
          type="datetime-local"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <fieldset className="stack-sm">
          <legend>{t('Termine')}</legend>
          <ul className="plain-list stack-sm">
            {options.map((o, i) => (
              <li key={o.id ?? `neu-${i}`} className="grid-2">
                <Field
                  label={t('Termin {n}', { n: i + 1 })}
                  type="datetime-local"
                  value={o.starts_at}
                  onChange={(e) => setOption(i, { starts_at: e.target.value })}
                />
                <Field
                  label={t('Hinweis zum Termin')}
                  value={o.label}
                  onChange={(e) => setOption(i, { label: e.target.value })}
                  maxLength={60}
                  placeholder={t('z. B. Samstag')}
                />
              </li>
            ))}
          </ul>
          <div className="button-row">
            {options.length < 10 && (
              <button
                type="button"
                className="button button-ghost"
                onClick={() => setOptions((rows) => [...rows, { starts_at: '', label: '' }])}
              >
                {t('Termin hinzufügen')}
              </button>
            )}
            {options.length > 1 && (
              <button
                type="button"
                className="button button-ghost"
                onClick={() => setOptions((rows) => rows.slice(0, -1))}
              >
                {t('Letzten Termin entfernen')}
              </button>
            )}
          </div>
        </fieldset>
        {problem && <Alert kind="error">{problem}</Alert>}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={busy}>
            {poll ? t('Termine übernehmen') : t('Abfrage senden')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Abbrechen')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
