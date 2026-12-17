// Mannschaften in der Verwaltung: Mannschaften einer Saison mit Kader und Trainingszeiten,
// anlegen, ändern, Saisonwechsel (Konzept Mannschaften und Spielbetrieb, Stufe 1).
import { useMemo, useState } from 'react'
import { PERM } from '../../api/orgs.ts'
import { teamsApi } from '../../api/teams.ts'
import type { Team, TeamOverview } from '../../api/teams.ts'
import { confirmDialog } from '../../components/dialog.ts'
import { EmptyList } from '../../components/EmptyList.tsx'
import { PageHeader } from '../../components/PageHeader.tsx'
import { useRowSearch } from '../../components/RowSearch.tsx'
import { useRowSort } from '../../components/RowSort.tsx'
import { errorMessage, formatDate, useLoad } from '../../components/forms.ts'
import { Alert, LoadError, Loading, SelectField } from '../../components/ui.tsx'
import { t } from '../../i18n/index.ts'
import { useOrg } from '../../org/OrgContext.tsx'
import { NoAccessPage } from '../NoticePages.tsx'
import { NextSeasonDialog } from './NextSeasonDialog.tsx'
import { TeamForm } from './TeamForm.tsx'
import { TeamMatches } from './TeamMatches.tsx'
import { TeamPolls, type PollActions } from './TeamPolls.tsx'
import type { MatchActions } from './matchText.ts'
import { TeamRoster } from './TeamRoster.tsx'
import { trainingText } from './teamText.ts'

export function TeamsPage() {
  const { active } = useOrg()
  const permissions = active?.permissions ?? []
  if (
    !active ||
    !active.modules.includes('teams') ||
    !(permissions.includes(PERM.teamsView) || permissions.includes(PERM.teamsEdit))
  ) {
    return <NoAccessPage reason="right" />
  }
  return <Teams key={active.id} orgId={active.id} />
}

const seasonLabel = (s: { start: string; end: string }) =>
  `${formatDate(s.start)} – ${formatDate(s.end)}`

function Teams({ orgId }: { orgId: number }) {
  const [season, setSeason] = useState('')
  const { data, error, reload } = useLoad(() => teamsApi.overview(orgId, season), [orgId, season])
  const [openId, setOpenId] = useState<number | null>(null)
  const [form, setForm] = useState<Team | 'new' | null>(null)
  const [nextSeason, setNextSeason] = useState(false)
  // Nach dem Bearbeiten lädt die geöffnete Mannschaft neu
  const [revision, setRevision] = useState(0)
  // Überschrift auch beim Laden und im Fehlerfall (UI-/UX-Audit 17.12. W-07)
  const header = (
    <PageHeader
      subtitle={t(
        'Mannschaften je Saison mit Kader, Trainern und Trainingszeiten. Trainer pflegen den Kader ihrer Mannschaft auch im Mitgliederbereich.',
      )}
    />
  )
  if (error)
    return (
      <div className="stack">
        {header}
        <LoadError message={error} onRetry={reload} />
      </div>
    )
  if (!data)
    return (
      <div className="stack">
        {header}
        <Loading />
      </div>
    )
  const shown = season || data.season?.start || ''
  return (
    <div className="stack">
      {header}
      {data.seasons.length > 1 && (
        <SelectField
          label={t('Saison')}
          value={shown}
          onChange={(e) => {
            setSeason(e.target.value)
            setOpenId(null)
          }}
        >
          {data.seasons.map((s) => (
            <option key={s.start + s.end} value={s.start}>
              {seasonLabel(s)}
            </option>
          ))}
        </SelectField>
      )}
      <TeamList data={data} openId={openId} onOpen={setOpenId} />
      {data.can_edit && (
        <div className="button-row">
          <button type="button" className="button" onClick={() => setForm('new')}>
            {t('Neue Mannschaft')}
          </button>
          {data.teams.length > 0 && (
            <button
              type="button"
              className="button button-ghost"
              onClick={() => setNextSeason(true)}
            >
              {t('Nächste Saison vorbereiten')}
            </button>
          )}
        </div>
      )}
      {openId !== null && (
        <TeamDetail
          key={`${openId}-${revision}`}
          orgId={orgId}
          teamId={openId}
          data={data}
          onEdit={(team) => setForm(team)}
          onChanged={() => void reload()}
          onDeleted={() => {
            setOpenId(null)
            void reload()
          }}
        />
      )}
      {form && (
        <TeamForm
          orgId={orgId}
          team={form === 'new' ? null : form}
          data={data}
          onClose={() => setForm(null)}
          onSaved={(team) => {
            setForm(null)
            setSeason(team.season_start)
            setOpenId(team.id)
            setRevision((r) => r + 1)
            void reload()
          }}
        />
      )}
      {nextSeason && (
        <NextSeasonDialog
          orgId={orgId}
          teams={data.teams}
          onClose={() => setNextSeason(false)}
          onDone={(start) => {
            setNextSeason(false)
            setOpenId(null)
            setSeason(start)
          }}
        />
      )}
    </div>
  )
}

function TeamList({
  data,
  openId,
  onOpen,
}: {
  data: TeamOverview
  openId: number | null
  onOpen: (id: number | null) => void
}) {
  const search = useRowSearch(
    data.teams,
    (team) => `${team.name} ${team.short_name} ${team.league} ${team.coaches.join(' ')}`,
    t('Mannschaften'),
  )
  const sorting = useRowSort(search.shown, {
    name: (team) => team.name,
    league: (team) => team.league,
    players: (team) => team.players_count,
  })
  return (
    <section className="card stack-sm">
      <h2>
        {data.season
          ? t('Mannschaften {season}', { season: seasonLabel(data.season) })
          : t('Mannschaften')}
      </h2>
      {data.teams.length === 0 ? (
        <EmptyList title={t('Noch keine Mannschaften.')} canAdd={data.can_edit} />
      ) : (
        <>
          {data.teams.length > 8 && search.field}
          <table className="table">
            <thead>
              <tr>
                {sorting.head('name', t('Mannschaft'))}
                {sorting.head('league', t('Liga'))}
                <th>{t('Trainer')}</th>
                {sorting.head('players', t('Spieler'), { className: 'num' })}
              </tr>
            </thead>
            <tbody>
              {sorting.rows.map((team) => (
                <tr key={team.id}>
                  <td>
                    <button
                      type="button"
                      className="button button-ghost"
                      aria-expanded={openId === team.id}
                      onClick={() => onOpen(openId === team.id ? null : team.id)}
                    >
                      {team.name}
                    </button>
                    {team.age_group && <span className="muted small"> · {team.age_group}</span>}
                  </td>
                  <td>{team.league}</td>
                  <td>{team.coaches.join(', ')}</td>
                  <td className="num">{team.players_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  )
}

function TeamDetail({
  orgId,
  teamId,
  data,
  onEdit,
  onChanged,
  onDeleted,
}: {
  orgId: number
  teamId: number
  data: TeamOverview
  onEdit: (team: Team) => void
  onChanged: () => void
  onDeleted: () => void
}) {
  const team = useLoad(() => teamsApi.get(orgId, teamId), [orgId, teamId])
  const [problem, setProblem] = useState('')
  const [matchesKey, setMatchesKey] = useState(0)
  const actions = useMemo(
    () => ({
      search: (q: string) => teamsApi.candidates(orgId, teamId, q),
      add: (input: Parameters<typeof teamsApi.addMember>[2]) =>
        teamsApi.addMember(orgId, teamId, input),
      update: (member: number, input: Parameters<typeof teamsApi.addMember>[2]) =>
        teamsApi.updateMember(orgId, teamId, member, input),
      remove: (member: number) => teamsApi.removeMember(orgId, teamId, member),
    }),
    [orgId, teamId],
  )
  const matchActions = useMemo<MatchActions>(
    () => ({
      list: (past) => teamsApi.matches(orgId, teamId, past),
      create: (input) => teamsApi.createMatch(orgId, teamId, input),
      importText: (text) => teamsApi.importMatches(orgId, teamId, text),
      get: (id) => teamsApi.match(orgId, id),
      update: (id, input) => teamsApi.updateMatch(orgId, id, input),
      remove: (id) => teamsApi.removeMatch(orgId, id),
      reply: (id, input) => teamsApi.reply(orgId, id, input),
      squad: (id, rows) => teamsApi.setSquad(orgId, id, rows),
      publish: (id) => teamsApi.publishSquad(orgId, id),
      syncFeed: () => teamsApi.syncFeed(orgId, teamId),
      result: (id, input) => teamsApi.setResult(orgId, id, input),
      stats: () => teamsApi.stats(orgId, teamId),
    }),
    [orgId, teamId],
  )
  const pollActions = useMemo<PollActions>(
    () => ({
      list: (all) => teamsApi.polls(orgId, teamId, all),
      create: (input) => teamsApi.createPoll(orgId, teamId, input),
      update: (id, input) => teamsApi.updatePoll(orgId, id, input),
      remove: (id) => teamsApi.removePoll(orgId, id),
      answer: (id, input) => teamsApi.answerPoll(orgId, id, input),
      remind: (id) => teamsApi.remindPoll(orgId, id),
      match: (id, input) => teamsApi.matchFromPoll(orgId, id, input),
    }),
    [orgId, teamId],
  )
  if (team.error) return <LoadError message={team.error} onRetry={team.reload} />
  if (!team.data) return <Loading />
  const current = team.data

  async function remove() {
    const yes = await confirmDialog({
      title: t('Mannschaft löschen?'),
      message: t('„{name}“ wird mit ihrem Kader gelöscht. Trainingsgruppen bleiben.', {
        name: current.name,
      }),
      confirmLabel: t('Löschen'),
      danger: true,
      final: true,
    })
    if (!yes) return
    setProblem('')
    try {
      await teamsApi.remove(orgId, current.id)
      onDeleted()
    } catch (err) {
      setProblem(errorMessage(err))
    }
  }

  const facts = [
    current.sport,
    current.age_group,
    current.gender_label,
    current.league,
    current.birth_year_from || current.birth_year_to
      ? t('Jahrgänge {from}–{to}', {
          from: current.birth_year_from ?? '',
          to: current.birth_year_to ?? '',
        })
      : '',
  ].filter(Boolean)

  return (
    <section className="card stack-sm">
      <h2>{current.name}</h2>
      {facts.length > 0 && <p className="muted">{facts.join(' · ')}</p>}
      {(current.trainings ?? []).length > 0 && (
        <div>
          <h3>{t('Training')}</h3>
          <ul className="plain-list">
            {(current.trainings ?? []).map((g) => (
              <li key={g.id}>{trainingText(g)}</li>
            ))}
          </ul>
        </div>
      )}
      <h3>{t('Kader')}</h3>
      <TeamRoster
        members={current.members ?? []}
        roles={data.roles}
        canManage={data.can_edit}
        actions={actions}
        onChanged={async () => {
          await team.reload()
          onChanged()
        }}
      />
      <h3>{t('Spiele')}</h3>
      <h3>{t('Verfügbarkeit')}</h3>
      <TeamPolls
        actions={pollActions}
        canManage={data.can_edit}
        answering={false}
        onMatchCreated={() => setMatchesKey((k) => k + 1)}
      />
      <TeamMatches
        actions={matchActions}
        reloadKey={matchesKey}
        canManage={data.can_edit}
        feed={current.feed}
        onFeedSynced={() => void team.reload()}
      />
      {problem && <Alert kind="error">{problem}</Alert>}
      {data.can_edit && (
        <div className="button-row">
          <button type="button" className="button button-ghost" onClick={() => onEdit(current)}>
            {t('Bearbeiten')}
          </button>
          <button type="button" className="button button-ghost" onClick={() => void remove()}>
            {t('Löschen')}
          </button>
        </div>
      )}
    </section>
  )
}
