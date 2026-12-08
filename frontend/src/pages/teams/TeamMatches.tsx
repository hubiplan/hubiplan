// Spiele einer Mannschaft: kommende und gespielte Spiele mit Ampel der Zusagen, neues Spiel,
// Spiele aus einer Tabelle (CSV). Gemeinsam für die Verwaltung und den Mitgliederbereich; die
// Aufrufe an den Server kommen von außen. Ein Klick öffnet das Spiel (MatchDetail).
import { useState, type FormEvent } from 'react'
import type { FeedResult, MatchChoices, TeamFeed } from '../../api/teams.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { Modal } from '../../components/Modal.tsx'
import { Segmented } from '../../components/PageHeader.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDateTime, useLoad } from '../../components/forms.ts'
import { Alert, LoadError, Loading } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { MatchDetail } from './MatchDetail.tsx'
import { MatchForm } from './MatchForm.tsx'
import { TeamStats } from './TeamStats.tsx'
import { choiceLabel, lightClass, lightLabel, type MatchActions } from './matchText.ts'

export function TeamMatches({
  actions,
  canManage,
  ownMembership,
  feed,
  onFeedSynced,
  reloadKey = 0,
}: {
  actions: MatchActions
  canManage: boolean
  /** Kalenderlink des Verbands (Stand des Abrufs) */
  feed?: TeamFeed
  onFeedSynced?: () => void
  /** Mitgliederbereich: eigene Mitgliedschaft (für die eigene Zu- oder Absage) */
  ownMembership?: number
  reloadKey?: number
}) {
  const [past, setPast] = useState(false)
  const [creating, setCreating] = useState(false)
  const [importing, setImporting] = useState(false)
  const [openId, setOpenId] = useState<number | null>(null)
  const [synced, setSynced] = useState<FeedResult | null>(null)
  const [syncing, setSyncing] = useState(false)
  const [syncProblem, setSyncProblem] = useState('')
  const list = useLoad(() => actions.list(past), [actions, past, reloadKey])
  const rows = list.data?.matches ?? []
  const search = useRowSearch(
    rows,
    (m) => `${m.title} ${m.opponent} ${m.location} ${m.number}`,
    t('Spiele'),
  )
  const sorting = useRowSort(search.shown, {
    date: (m) => m.starts_at,
    match: (m) => m.title,
    yes: (m) => m.summary.yes,
  })
  if (list.error) return <LoadError message={list.error} onRetry={list.reload} />
  if (!list.data) return <Loading small />
  const choices: MatchChoices = list.data

  async function syncFeed() {
    setSyncing(true)
    setSyncProblem('')
    setSynced(null)
    try {
      setSynced(await actions.syncFeed())
      await list.reload()
      onFeedSynced?.()
    } catch (err) {
      setSyncProblem(errorMessage(err))
    } finally {
      setSyncing(false)
    }
  }

  return (
    <div className="stack-sm">
      {feed?.set && (
        <div className="stack-sm">
          <p className="muted small">
            {feed.synced_at
              ? t('Spielplan vom Verband, zuletzt abgerufen am {datum}.', {
                  datum: formatDateTime(feed.synced_at),
                })
              : t('Spielplan vom Verband, noch nicht abgerufen.')}
          </p>
          {feed.error && !synced && <Alert kind="error">{feed.error}</Alert>}
          {syncProblem && <Alert kind="error">{syncProblem}</Alert>}
          {synced && (
            <Alert kind="success">
              {t('{neu} neu, {geaendert} geändert, {weg} nicht mehr im Spielplan.', {
                neu: synced.created,
                geaendert: synced.changed,
                weg: synced.gone,
              })}
            </Alert>
          )}
        </div>
      )}
      <Segmented
        label={t('Spiele')}
        options={[
          { value: 'next', label: t('Kommende Spiele') },
          { value: 'past', label: t('Gespielte Spiele') },
        ]}
        value={past ? 'past' : 'next'}
        onChange={(v) => setPast(v === 'past')}
      />
      {rows.length === 0 ? (
        <EmptyList
          title={past ? t('Noch keine gespielten Spiele.') : t('Keine kommenden Spiele.')}
          canAdd={false}
        />
      ) : (
        <>
          {rows.length > 8 && search.field}
          <table className="table">
            <thead>
              <tr>
                {sorting.head('date', t('Anpfiff'))}
                {sorting.head('match', t('Spiel'))}
                <th>{t('Ort')}</th>
                {sorting.head('yes', t('Zusagen'), { className: 'num' })}
              </tr>
            </thead>
            <tbody>
              {sorting.rows.map((m) => (
                <tr key={m.id}>
                  <td>{formatDateTime(m.starts_at)}</td>
                  <td>
                    <button
                      type="button"
                      className="button button-ghost"
                      onClick={() => setOpenId(m.id)}
                    >
                      {m.title}
                    </button>
                    {m.result && <strong> {m.result.text}</strong>}
                    {m.status !== 'scheduled' && (
                      <span className="badge">{choiceLabel(choices.statuses, m.status)}</span>
                    )}
                    {m.my_reply && (
                      <span className="muted small">
                        {' · '}
                        {choiceLabel(choices.answers, m.my_reply.answer)}
                      </span>
                    )}
                  </td>
                  <td>{m.location}</td>
                  <td className="num">
                    {m.summary.yes}/{m.summary.players}
                    {m.summary.light && (
                      <span className={lightClass(m.summary.light)}>
                        {lightLabel(m.summary.light)}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {past && rows.some((m) => m.result) && (
        <details>
          <summary>{t('Saisonstatistik')}</summary>
          <TeamStats load={actions.stats} />
        </details>
      )}
      {canManage && (
        <div className="button-row">
          <button type="button" className="button button-primary" onClick={() => setCreating(true)}>
            {t('Neues Spiel')}
          </button>
          <button type="button" className="button button-ghost" onClick={() => setImporting(true)}>
            {t('Spiele aus Tabelle')}
          </button>
          {feed?.set && (
            <button
              type="button"
              className="button button-ghost"
              disabled={syncing}
              onClick={() => void syncFeed()}
            >
              {t('Spielplan abrufen')}
            </button>
          )}
        </div>
      )}
      {creating && (
        <MatchForm
          choices={choices}
          onClose={() => setCreating(false)}
          onSave={async (data) => {
            await actions.create(data)
            setCreating(false)
            await list.reload()
          }}
        />
      )}
      {importing && (
        <ImportDialog
          onClose={() => setImporting(false)}
          onImport={async (text) => {
            const out = await actions.importText(text)
            await list.reload()
            return out.created
          }}
        />
      )}
      {openId !== null && (
        <MatchDetail
          id={openId}
          actions={actions}
          choices={choices}
          canManage={canManage}
          ownMembership={ownMembership}
          onClose={() => {
            setOpenId(null)
            void list.reload()
          }}
        />
      )}
    </div>
  )
}

function ImportDialog({
  onClose,
  onImport,
}: {
  onClose: () => void
  onImport: (text: string) => Promise<number>
}) {
  const [text, setText] = useState('')
  const [problem, setProblem] = useState('')
  const [done, setDone] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setProblem('')
    try {
      setDone(await onImport(text))
    } catch (err) {
      setProblem(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal title={t('Spiele aus Tabelle')} onClose={onClose}>
      <form onSubmit={submit} className="stack-sm">
        <p className="muted">
          {t(
            'Eine Tabelle mit Kopfzeile, getrennt durch Semikolon oder Komma: Datum; Uhrzeit; Gegner; Heim/Auswärts (H oder A); Ort; Anschrift; Art; Spielnummer. Nötig sind Datum und Gegner.',
          )}
        </p>
        <label className="field">
          <span>{t('Datei')}</span>
          <input
            type="file"
            accept=".csv,text/csv,text/plain"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) void file.text().then(setText)
            }}
          />
        </label>
        <label className="field">
          <span>{t('Oder Tabelle einfügen')}</span>
          <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        {problem && <Alert kind="error">{problem}</Alert>}
        {done !== null && <Alert kind="success">{t('{n} Spiele übernommen.', { n: done })}</Alert>}
        <div className="button-row">
          <button type="submit" className="button button-primary" disabled={busy || !text.trim()}>
            {t('Übernehmen')}
          </button>
          <button type="button" className="button button-ghost" onClick={onClose}>
            {t('Schließen')}
          </button>
        </div>
      </form>
    </Modal>
  )
}
